import type { MetadataRoute } from "next";
import type { JobSummary } from "@/content/types";
import { listJobs } from "@/lib/jobs-api";
import { newsHref, type NewsSummary } from "@/lib/news";
import { listNews } from "@/lib/news-api";
import { IS_INDEXABLE, SITE_URL } from "@/lib/site";

// Calculé à chaque demande : actualités et offres viennent de l'API.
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

/** Offres en ligne ; API en panne : le plan garde les autres pages. */
async function allJobs(): Promise<JobSummary[]> {
  const result = await listJobs();
  return result.ok ? result.jobs : [];
}

/** Pages statiques, actualités publiées et offres d'emploi en ligne. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!IS_INDEXABLE) return [];
  const lastModified = new Date();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/groupe", priority: 0.8 },
    { path: "/expertises", priority: 0.8 },
    { path: "/carrieres", priority: 0.6 },
    { path: "/carrieres/candidature-spontanee", priority: 0.4 },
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
    ...(await allJobs()).map((job) => ({
      url: `${SITE_URL}/carrieres/${job.slug}`,
      lastModified,
      priority: 0.4,
    })),
  ];
}
