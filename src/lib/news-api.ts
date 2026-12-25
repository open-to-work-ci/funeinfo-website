/**
 * Lecture de l'API des actualités, côté serveur uniquement. Rien n'est mis en cache entre deux
 * visites : publication et dépublication sont visibles immédiatement. `cache` de React évite
 * seulement les appels en double au cours d'un même rendu.
 */
import { headers } from "next/headers";
import { connection } from "next/server";
import { cache } from "react";
import type { NewsArticle, NewsSummary } from "./news";
import { visitorHeaders } from "./visitor-ip";

const TIMEOUT_MS = 5000;
const SLUG = /^[a-z0-9-]{1,120}$/;

export type Failure = "indisponible" | "limite";

export type ListResult =
  | { ok: true; items: NewsSummary[]; total: number; totalPages: number }
  | { ok: false; failure: Failure };

export type ArticleResult =
  | { kind: "article"; article: NewsArticle }
  | { kind: "redirection"; slug: string }
  | { kind: "introuvable" }
  | { kind: "echec"; failure: Failure };

/** `API_URL` inclut le préfixe `/api` (ex. `http://127.0.0.1:3001/api`). Lue à l'exécution. */
export function publicApiUrl(path: string): string {
  const base = process.env.API_URL?.replace(/\/+$/, "");
  if (!base) throw new Error("API_URL n’est pas définie");
  return `${base}/public/site/actualites${path}`;
}

async function get(path: string): Promise<{ status: number; body: unknown }> {
  const forwarded = visitorHeaders(await headers());
  try {
    const res = await fetch(publicApiUrl(path), {
      cache: "no-store",
      headers: forwarded,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      if (res.status !== 404) console.error(`[actualites] API ${res.status} sur "${path}"`);
      return { status: res.status, body: null };
    }
    return { status: res.status, body: await res.json() };
  } catch (error) {
    console.error(`[actualites] API injoignable sur "${path}" :`, error instanceof Error ? error.message : error);
    return { status: 0, body: null };
  }
}

const failureOf = (status: number): Failure => (status === 429 ? "limite" : "indisponible");

export const listNews = cache(async (page: number, limit: number): Promise<ListResult> => {
  // Dynamique avant tout : le build ne dépend pas de l'API.
  await connection();
  const { status, body } = await get(`?page=${page}&limit=${limit}`);
  const payload = body as { data?: NewsSummary[]; meta?: { total: number; totalPages: number } } | null;
  if (!payload?.data || !payload.meta) return { ok: false, failure: failureOf(status) };
  return { ok: true, items: payload.data, total: payload.meta.total, totalPages: payload.meta.totalPages };
});

export const getArticle = cache(async (slug: string): Promise<ArticleResult> => {
  await connection();
  if (!SLUG.test(slug)) return { kind: "introuvable" };
  const { status, body } = await get(`/${slug}`);
  if (status === 404) return { kind: "introuvable" };
  const payload = body as (Partial<NewsArticle> & { redirigerVers?: string }) | null;
  if (payload?.redirigerVers && SLUG.test(payload.redirigerVers)) {
    return { kind: "redirection", slug: payload.redirigerVers };
  }
  if (payload?.couverture && typeof payload.texte === "string") {
    return { kind: "article", article: payload as NewsArticle };
  }
  return { kind: "echec", failure: failureOf(status) };
});
