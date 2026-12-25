/**
 * Coordonnées des pays et chiffres clés lus depuis l'API, côté serveur uniquement. Le contenu du
 * dépôt sert de repli : sans `API_URL`, ou si l'API répond mal, le site affiche celui-ci.
 */
import { countries, type Country } from "@/content/countries";
import { stats, type Stat } from "@/content/home";
import { siteApiUrl } from "./site-api";

/** Même valeur que `revalidate` dans `app/layout.tsx` : un changement apparaît sans déploiement. */
const REVALIDATE_SECONDS = 60;
const TIMEOUT_MS = 3000;

async function read(path: string): Promise<unknown> {
  if (!process.env.API_URL) return null;
  try {
    const res = await fetch(siteApiUrl(path), {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      console.error(`[contenu] API ${res.status} sur "${path}"`);
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error(`[contenu] API injoignable sur "${path}" :`, error instanceof Error ? error.message : error);
    return null;
  }
}

const text = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";

type ApiCountry = { code?: unknown; adresse?: unknown; email?: unknown; telephones?: unknown };

/** L'ordre, les noms et les photos restent ceux du dépôt ; seules les coordonnées sont remplacées. */
export async function getCountries(): Promise<Country[]> {
  const body = await read("/pays");
  if (!Array.isArray(body)) return countries;
  return countries.map((country) => {
    const found = (body as (ApiCountry | null)[]).find((c) => c?.code === country.id);
    const phones = Array.isArray(found?.telephones) ? found.telephones.filter(text) : [];
    if (!found || !text(found.adresse) || !text(found.email) || phones.length === 0) return country;
    return { ...country, address: found.adresse, email: found.email, phones };
  });
}

type ApiStat = { valeur?: unknown; libelle?: unknown };

const VALUE = /^(\+?)(\d{1,9})$/;

/** Une seule ligne inexploitable et l'ensemble du dépôt est repris : jamais de série tronquée. */
export async function getStats(): Promise<Stat[]> {
  const body = await read("/chiffres-cles");
  if (!Array.isArray(body) || body.length === 0) return stats;
  const result: Stat[] = [];
  // L'API trie déjà par `ordre`.
  for (const item of body as (ApiStat | null)[]) {
    const match = text(item?.valeur) ? VALUE.exec(item.valeur) : null;
    if (!match || !text(item?.libelle)) return stats;
    const [, prefix, digits] = match;
    result.push({ value: Number(digits), digits: digits.length, label: item.libelle, ...(prefix && { prefix }) });
  }
  return result;
}
