export type Country = {
  slug: string;
  name: string;
  location: string;
  mail: string;
  contact: string;
};

export type Expertise = { slug: string; title: string; summary: string };

export type Job = {
  slug: string;
  category: string;
  title: string;
  /** Sections optionnelles : une section absente n'est pas affichée. */
  missions?: string[];
  diploma?: string;
  durationAndLocation?: string;
  profile?: string;
};

/** Bloc de contenu d'un article : intertitre, paragraphe, galerie (placée à cet endroit) ou signature en gras. */
export type NewsBlock = { h2: string } | { p: string } | { gallery: true } | { signature: string };

export type NewsImage = { src: string; alt: string; width: number; height: number };

export type NewsItem = {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  image: { src: string; alt: string };
  /** Date de publication (ISO « 2025-09-29 »), affichée si connue : ne jamais en inventer. */
  date?: string;
  /** Contenu de l'article (page détail). Absent : l'extrait sert de texte. */
  body?: NewsBlock[];
  /** Photos de la galerie « Retour en images » (hors couverture). */
  gallery?: NewsImage[];
  /** Page détail : dérivée du slug (`/actualites/<slug>`) par `news.ts`. */
  href?: string;
};
