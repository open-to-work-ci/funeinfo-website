/** Actualités : formes publiques de l'API et aides partagées (serveur et navigateur). */

export const NEWS_PATH = "/actualites";

/** Actualités par page : une « À la une » puis une grille de 9. */
export const PAGE_SIZE = 10;

export type NewsCover = { id: string; largeur: number; hauteur: number; alt: string | null };

export type NewsSummary = { slug: string; titre: string; resume: string; date: string; couverture: NewsCover };

/** `texte` : HTML assaini par l'API (liste blanche), seul champ injecté tel quel. */
export type NewsArticle = NewsSummary & { texte: string };

export const newsHref = (slug: string) => `${NEWS_PATH}/${slug}`;

/** Les images sont relayées par le site : l'API n'a pas à être joignable par le navigateur. */
export const newsImageSrc = (id: string) => `/media/actualites/${id}`;

/** « 2025-09-29 » → « 29/09/2025 ». */
export function formatNewsDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
