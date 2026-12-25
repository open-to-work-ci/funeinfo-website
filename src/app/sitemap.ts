import type { MetadataRoute } from "next";
import { jobs } from "@/content/jobs";
import { newsHref, type NewsSummary } from "@/lib/news";
import { listNews } from "@/lib/news-api";
import { IS_INDEXABLE, SITE_URL } from "@/lib/site";

// Calculé à chaque demande : les actualités viennent de l'API.
export const dynamic = "force-dynamic";

/** Taille de page maximale de l'API. */
const BATCH = 100;

/** Toutes les actualités publiées ; API en panne : le plan garde les autres pages. */
async function allNews(): Promise<NewsSummary[]> {
  const items: NewsSummary[] = [];
  for (let page = 1, totalPages = 1; page <= totalPages; page++) {
    const result = await listNews(page, BATCH);
    if (!result.ok) break;
    items.push(...result.items);
    totalPages = result.totalPages;
  }
  return items;
}

/** Pages statiques, actualités publiées et offres d'emploi (`src/content/jobs.ts`). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!IS_INDEXABLE) return [];
  const lastModified = new Date();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/groupe", priority: 0.8 },
    { path: "/expertises", priority: 0.8 },
    { path: "/carrieres", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
    { path: "/actualites", priority: 0.6 },
  ];
  return [
    ...pages.map(({ path, priority }) => ({
      url: `${SITE_URL}${path}`,
      lastModified,
      priority,
    })),
    ...(await allNews()).map((n) => ({
      url: `${SITE_URL}${newsHref(n.slug)}`,
      lastModified: n.date,
      priority: 0.4,
    })),
    ...jobs.map((job) => ({
      url: `${SITE_URL}/carrieres/${job.slug}`,
      lastModified,
      priority: 0.4,
    })),
  ];
}
