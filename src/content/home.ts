/** Contenu de la page d'accueil (maquette `page-accueil.png`). */

export type HeroIntro = {
  /** Lignes en gras (titre) puis lignes en graisse légère, chacune sur sa propre ligne. */
  strong: string[];
  light: string[];
  subtitle: string;
};

/** Slide 1 du hero : carte du monde + titre (maquette `page-accueil.png`). */
export const heroIntro: HeroIntro = {
  strong: ["Un réseau", "international"],
  light: ["au service", "des familles …"],
  subtitle: "L'excellence funéraire au service de la dignité humaine.",
};

export type HeroCountrySlide = {
  /** `id` du pays dans `countries.ts` (téléphones, adresse et photo de la carte viennent de là). */
  countryId: string;
  /** Ville affichée avant le pays (« Abidjan , Côte d'Ivoire »). */
  city: string;
  /** Classe Tailwind du panneau de couleur unie (tokens `--color-hero-*` de globals.css). */
  panelClass: string;
  /** Photo de fond du volet gauche (export de la maquette, webp). */
  background: { src: string };
};

// Slides 2 à 5 : les 4 pays, dans l'ordre de la vidéo de la maquette.
// Photos de fond : exports du client (« PAGE D'ACCUEIL.zip »), webp 2560 px de large (skyline
// d'Abidjan, tour Eiffel, pont de Brazzaville, bateaux de Conakry), liserés blancs recadrés.
export const heroCountries: HeroCountrySlide[] = [
  { countryId: "cote-d-ivoire", city: "Abidjan", panelClass: "bg-hero-abidjan", background: { src: "/accueil/hero-abidjan.webp" } },
  { countryId: "france", city: "Paris", panelClass: "bg-hero-paris", background: { src: "/accueil/hero-paris.webp" } },
  { countryId: "congo", city: "Brazzaville", panelClass: "bg-hero-brazzaville", background: { src: "/accueil/hero-brazzaville.webp" } },
  { countryId: "guinee", city: "Conakry", panelClass: "bg-hero-conakry", background: { src: "/accueil/hero-conakry.webp" } },
];

export const intro = {
  title: "FUNE INFO AFRICA",
  titleTail: ", L’après dès maintenant",
  paragraphs: [
    "La qualité de notre travail se définit par la constance, l’intégrité et le respect de chaque famille que nous servons. Nous savons que la confiance est essentielle dans les moments difficiles, c’est pourquoi chaque interaction est menée avec professionnalisme, discrétion et une réelle bienveillance.",
    "Notre approche repose sur des principes clairs plutôt que sur des routines rigides.",
  ],
};

export type Stat = { value: number; prefix?: string; digits?: number; label: string };

// TODO(à valider) : les « 01 » d’agences suivent la maquette mais sont provisoires (layout.tsx annonce
// « plus de 30 agences en Côte d’Ivoire »). « Agence en Guinée » corrigé (la maquette disait « au »). Le « \n » force le retour à la ligne de la maquette.
export const stats: Stat[] = [
  { value: 1, digits: 2, label: "Agence\nen Côte d’Ivoire…" },
  { value: 1, digits: 2, label: "Agence\nen France" },
  { value: 1, digits: 2, label: "Agence\nau Congo-B" },
  { value: 1, digits: 2, label: "Agence\nen Guinée" },
  { value: 600, prefix: "+", label: "Organisations d’obsèques\nde 2020 à aujourd’hui" },
  { value: 100, prefix: "+", label: "Rapatriements de corps\nde 2023 à aujourd’hui" },
  { value: 100, prefix: "+", label: "Articles funéraires dans\nnotre boutique en ligne" },
];

export const tagline = {
  title: "D’ici vers l’ailleurs.\nDe l’ailleurs vers chez vous.",
  text: "Notre couverture internationale n’est pas une promesse : elle repose sur des rapatriements effectivement réalisés et un réseau de partenaires mobilisés selon le pays de départ et de destination.",
};

export const cta = {
  title: "Une question, une urgence, ou besoin d’information ?",
  subtitle: "Parlons-en simplement, à votre rythme.",
  label: "Échanger avec nous",
  href: "/contact",
  image: { src: "/accueil/mains.webp", alt: "Deux mains qui se tiennent" },
};

/**
 * Partenaires (ordre de la maquette). Logos fournis par le client (export Figma « Logo Track »), recadrés
 * sur leur contenu et convertis en webp ; `displayHeight` en em (relatif à la taille de police de la bande,
 * donc fluide) respecte les proportions de la maquette. `logo` absent = le nom est affiché en texte.
 */
export type Partner = {
  name: string;
  logo?: { src: string; width: number; height: number; displayHeight: number };
};

export const partners: Partner[] = [
  {
    name: "POFCI",
    logo: { src: "/logos/partners/pofci.webp", width: 514, height: 211, displayHeight: 3.5 },
  },
  {
    name: "PFGA",
    logo: { src: "/logos/partners/pfga.webp", width: 458, height: 187, displayHeight: 3.1 },
  },
  {
    name: "Global'ys en Afrique",
    logo: { src: "/logos/partners/globalys.webp", width: 467, height: 194, displayHeight: 3.2 },
  },
  {
    name: "PFMP",
    logo: { src: "/logos/partners/pfmp.webp", width: 455, height: 192, displayHeight: 3.15 },
  },
  {
    name: "AfterCare World",
    logo: { src: "/logos/partners/aftercare-world.webp", width: 537, height: 180, displayHeight: 2.95 },
  },
  {
    name: "OGF",
    logo: { src: "/logos/partners/ogf.webp", width: 366, height: 158, displayHeight: 2.6 },
  },
  {
    name: "Pompes Funèbres de France",
    logo: { src: "/logos/partners/pompes-funebres-de-france.webp", width: 528, height: 377, displayHeight: 6.25 },
  },
  {
    name: "Magnus Poirier",
    logo: { src: "/logos/partners/magnus-poirier.webp", width: 365, height: 436, displayHeight: 7.2 },
  },
  {
    name: "CMPF",
    logo: { src: "/logos/partners/cmpf.webp", width: 395, height: 374, displayHeight: 6.2 },
  },
  {
    name: "Anubis",
    logo: { src: "/logos/partners/anubis.webp", width: 299, height: 427, displayHeight: 7.05 },
  },
  {
    name: "CFAM Assistance",
    logo: { src: "/logos/partners/cfam-assistance.webp", width: 350, height: 235, displayHeight: 3.9 },
  },
  {
    name: "NFE",
    logo: { src: "/logos/partners/nfe.webp", width: 447, height: 218, displayHeight: 3.6 },
  },
  {
    name: "Oltre Casa Funeraria",
    logo: { src: "/logos/partners/oltre-casa-funeraria.webp", width: 524, height: 333, displayHeight: 5.5 },
  },
  {
    name: "FuneralPass",
    logo: { src: "/logos/partners/funeralpass.webp", width: 398, height: 176, displayHeight: 2.9 },
  },
  {
    name: "Le Lacydon",
    logo: { src: "/logos/partners/le-lacydon.webp", width: 286, height: 333, displayHeight: 5.5 },
  },
  {
    name: "As-Salam",
    logo: { src: "/logos/partners/as-salam.webp", width: 471, height: 396, displayHeight: 6.55 },
  },
  {
    name: "Ivory P&I",
    logo: { src: "/logos/partners/ivory-pi.webp", width: 1686, height: 159, displayHeight: 1.5 },
  },
  {
    name: "TEI Africa CI",
    logo: { src: "/logos/partners/tei-africa-ci.webp", width: 1667, height: 250, displayHeight: 2.4 },
  },
];
