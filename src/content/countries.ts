export type CountryImage = {
  src: string;
  /** Texte alternatif descriptif, ex. « Agence de Conakry — salle d’accueil ». */
  alt: string;
};

/** Mosaïque de photos de l'agence (visuel assemblé fourni par le client, webp 2200 px). */
export type CountryMosaic = { src: string; alt: string; width: number; height: number };

export type Country = {
  /** Identifiant utilisé dans l’URL : `?pays=congo`. */
  id: string;
  label: string;
  address: string;
  email: string;
  /** Numéros affichés tels quels ; le lien `tel:` est dérivé (format international). */
  phones: string[];
  /** Photo de la carte du hero (1re image). */
  images: CountryImage[];
  /** Mosaïque de la page Groupe. */
  mosaic: CountryMosaic;
};

export const DEFAULT_COUNTRY_ID = "cote-d-ivoire";

// TODO(client) : relecture des coordonnées avant mise en ligne.
// Photos fournies par le client : 1re image de chaque pays pour la carte du hero (webp 1600 px) et
// mosaïque assemblée pour la page Groupe (webp 2200 px, marges blanches recadrées).
export const countries: Country[] = [
  {
    id: "cote-d-ivoire",
    label: "Côte d’Ivoire",
    address: "Abidjan, Bvd FHB carrefour Camp Commando",
    email: "abidjan@fune.info",
    phones: ["+225 07 00 64 75 61", "+225 07 06 06 06 77"],
    images: [
      { src: "/reseau/cote-d-ivoire-facade.webp", alt: "Agence d’Abidjan — façade Pompes Funèbres de France" },
    ],
    mosaic: { src: "/reseau/cote-d-ivoire-mosaique.webp", alt: "Mosaïque de photos de l’agence d’Abidjan : façade, salons, couloir et espace d’accueil", width: 2200, height: 2948 },
  },
  {
    id: "congo",
    label: "Congo",
    address: "N° 08, rue Orsy, Poto-Poto, la gare.",
    email: "brazzaville@fune.info",
    phones: ["+242 06 542 16 33", "+242 06 752 06 06"],
    images: [
      { src: "/reseau/congo-facade.webp", alt: "Agence de Brazzaville — façade Pompes Funèbres de France et panneau de services" },
    ],
    mosaic: { src: "/reseau/congo-mosaique.webp", alt: "Mosaïque de photos de l’agence de Brazzaville : bureaux, salon d’attente, façade et espace d’accueil", width: 2200, height: 2556 },
  },
  {
    id: "france",
    label: "France",
    address: "38 avenue de Verdun 94200 Ivry-sur-Seine",
    email: "ivry@fune.info",
    phones: ["+33 9 62 41 92 78", "+33 6 89 13 57 38"],
    images: [{ src: "/reseau/france-facade.webp", alt: "Agence d’Ivry-sur-Seine — façade avec vitrines Obsèques et Marbrerie" }],
    mosaic: { src: "/reseau/france-mosaique.webp", alt: "Mosaïque de photos de l’agence d’Ivry-sur-Seine : façade, salons d’accueil et boutique", width: 2200, height: 2446 },
  },
  {
    id: "guinee",
    label: "Guinée",
    address: "Conakry, Minière, en face du supermarché Coccinelle.",
    email: "conakry@fune.info",
    phones: ["+224 610 64 21 23", "+224 614 61 61 94"],
    images: [{ src: "/reseau/guinee-accueil.webp", alt: "Agence de Conakry — salle d’accueil" }],
    mosaic: { src: "/reseau/guinee-mosaique.webp", alt: "Mosaïque de photos de l’agence de Conakry : salon d’accueil, immeuble de l’agence, bureau et salle d’attente", width: 2200, height: 2549 },
  },
];
