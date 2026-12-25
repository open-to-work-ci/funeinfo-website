/**
 * Offres d'emploi lues depuis l'API, côté serveur uniquement. Rien n'est mis en cache entre deux
 * visites : une offre publiée, retirée ou expirée l'est aussitôt sur le site (l'API calcule
 * l'expiration). `cache` de React évite seulement les appels en double d'un même rendu.
 */
import { headers } from "next/headers";
import { connection } from "next/server";
import { cache } from "react";
import type { Job, JobSummary } from "@/content/types";
import type { Failure } from "./news-api";
import { siteApiUrl } from "./site-api";
import { visitorHeaders } from "./visitor-ip";

const TIMEOUT_MS = 5000;
const SLUG = /^[a-z0-9-]{1,200}$/;
/** Taille de page demandée, et garde-fou sur le nombre de pages lues. */
const BATCH = 100;
const MAX_PAGES = 10;

type ApiSummary = { slug: string; intitule: string; categorie: string; dateLimite: string };
type ApiJob = ApiSummary & {
  missions: string[];
  diplome: string | null;
  dureeLieu: string | null;
  profil: string | null;
};

export type JobListResult = { ok: true; jobs: JobSummary[] } | { ok: false; failure: Failure };

export type JobResult =
  | { kind: "offre"; job: Job }
  | { kind: "introuvable" }
  | { kind: "echec"; failure: Failure };

async function get(path: string): Promise<{ status: number; body: unknown }> {
  const forwarded = visitorHeaders(await headers());
  try {
    const res = await fetch(siteApiUrl(`/offres${path}`), {
      cache: "no-store",
      redirect: "error",
      headers: forwarded,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      if (res.status !== 404) console.error(`[offres] API ${res.status} sur "${path}"`);
      return { status: res.status, body: null };
    }
    return { status: res.status, body: await res.json() };
  } catch (error) {
    console.error(`[offres] API injoignable sur "${path}" :`, error instanceof Error ? error.message : error);
    return { status: 0, body: null };
  }
}

const failureOf = (status: number): Failure => (status === 429 ? "limite" : "indisponible");

const isSummary = (o: Partial<ApiSummary> | null | undefined): o is ApiSummary =>
  typeof o?.slug === "string" &&
  SLUG.test(o.slug) &&
  typeof o.intitule === "string" &&
  typeof o.categorie === "string" &&
  typeof o.dateLimite === "string";

const summaryOf = (o: ApiSummary): JobSummary => ({
  slug: o.slug,
  title: o.intitule,
  category: o.categorie,
  deadline: o.dateLimite,
});

export const listJobs = cache(async (): Promise<JobListResult> => {
  // Dynamique avant tout : le build ne dépend pas de l'API.
  await connection();
  const jobs: JobSummary[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const { status, body } = await get(`?page=${page}&limit=${BATCH}`);
    const data = (body as { data?: ApiSummary[] } | null)?.data;
    if (!Array.isArray(data)) return { ok: false, failure: failureOf(status) };
    jobs.push(...data.filter(isSummary).map(summaryOf));
    if (data.length < BATCH) break;
  }
  return { ok: true, jobs };
});

export const getJob = cache(async (slug: string): Promise<JobResult> => {
  await connection();
  if (!SLUG.test(slug)) return { kind: "introuvable" };
  const { status, body } = await get(`/${slug}`);
  if (status === 404) return { kind: "introuvable" };
  const o = body as ApiJob | null;
  if (!isSummary(o)) return { kind: "echec", failure: failureOf(status) };
  return {
    kind: "offre",
    job: {
      ...summaryOf(o),
      missions: Array.isArray(o.missions) ? o.missions : [],
      diploma: o.diplome ?? undefined,
      durationAndLocation: o.dureeLieu ?? undefined,
      profile: o.profil ?? undefined,
    },
  };
});
