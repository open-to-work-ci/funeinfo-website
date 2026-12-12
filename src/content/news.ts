import type { NewsItem } from "./types";

export const NEWS_PATH = "/actualites";

// Textes et photos fournis par le client (dossier « PAGE ARTICLE »). Les textes viennent tels quels des
// fichiers .txt (titre, intertitres, paragraphes) ; `{ gallery: true }` place la galerie après le
// paragraphe « Retour en images ». Photos : webp 1800 px (couverture) et 1400 px (galerie).
// TODO(content) : date de « Funeral@Work » non indiquée dans le texte : à confirmer (l'article est
// placé après la Convention PFF dans l'ordre) ; la photo de la Convention PFF est l'ancienne photo
// de la maquette (aucune photo fournie pour cet article).
// Ordre = du plus récent au plus ancien ; `href` dérivé du slug.
const items: NewsItem[] = [
  {
    slug: "guinee-conakry-cocktail-de-presentation",
    tag: "Guinée - Conakry",
    title: "FUNE INFO AFRICA poursuit son développement en Guinée",
    date: "2026-12-04",
    excerpt: "Le vendredi 4 décembre 2026, FUNE INFO AFRICA a organisé à Conakry un cocktail de présentation, marquant une nouvelle étape dans son développement sur le continent africain.",
    image: { src: "/actualites/guinee-conakry-cocktail-de-presentation-1.webp", alt: "Participants attablés lors du cocktail de présentation de Fune Info Africa à Conakry" },
    gallery: [
      { src: "/actualites/guinee-conakry-cocktail-de-presentation-2.webp", alt: "Invités autour d’une table ronde lors du cocktail à Conakry", width: 1400, height: 933 },
      { src: "/actualites/guinee-conakry-cocktail-de-presentation-3.webp", alt: "Invités assis autour des tables dans la salle du cocktail", width: 1400, height: 788 },
      { src: "/actualites/guinee-conakry-cocktail-de-presentation-4.webp", alt: "Deux invités attablés dans la salle de réception", width: 1400, height: 1120 },
      { src: "/actualites/guinee-conakry-cocktail-de-presentation-5.webp", alt: "Invité en tenue blanche écoutant la présentation", width: 1400, height: 1750 },
      { src: "/actualites/guinee-conakry-cocktail-de-presentation-6.webp", alt: "Intervenant au micro devant le drapeau de la Guinée", width: 1400, height: 1750 },
      { src: "/actualites/guinee-conakry-cocktail-de-presentation-7.webp", alt: "Invité en chemise blanche, au premier plan, lors de la présentation", width: 1400, height: 1400 },
    ],
    body: [
      { p: "Le vendredi 4 décembre 2026, FUNE INFO AFRICA a organisé à Conakry un cocktail de présentation, marquant une nouvelle étape dans son développement sur le continent africain." },
      { h2: "Une rencontre autour de notre vision de l’assistance funéraire" },
      { p: "Cet événement a constitué un cadre privilégié de rencontres, d’échanges et de partage, permettant aux invités de découvrir notre expertise, notre vision et nos ambitions en matière d’assistance funéraire." },
      { p: "À travers cette initiative, FUNE INFO AFRICA souhaite faire connaître son approche de l’accompagnement des familles, fondée sur l’écoute, la proximité et le professionnalisme." },
      { h2: "Une volonté de se rapprocher des familles africaines" },
      { p: "Notre développement en Guinée s’inscrit dans une ambition plus large : rendre l’assistance funéraire accessible et proposer des solutions adaptées aux réalités et aux besoins des populations africaines." },
      { p: "Cette démarche traduit notre engagement à accompagner les familles avec dignité et respect dans les moments les plus délicats de leur vie." },
      { p: "FUNE INFO AFRICA remercie l’ensemble des invités qui ont honoré cette rencontre de leur présence." },
      { p: "Retour en images sur les moments forts de ce cocktail de présentation à Conakry." },
      { gallery: true },
      { signature: "FUNE INFO AFRICA – L’après, dès maintenant !" },
    ],
  },
  {
    slug: "lancement-france-conference-de-presse",
    tag: "France - Paris",
    title: "FUNE INFO AFRICA lance officiellement ses activités en France",
    date: "2026-11-23",
    excerpt: "Le lundi 23 novembre 2026 marque une étape majeure dans l’histoire de FUNE INFO AFRICA, avec le lancement officiel de ses activités en France à l’occasion d’une conférence de presse organisée à Paris.",
    image: { src: "/actualites/lancement-france-conference-de-presse-1.webp", alt: "L’équipe et des invités devant le panneau « Un réseau international » lors de la conférence de presse à Paris" },
    gallery: [
      { src: "/actualites/lancement-france-conference-de-presse-2.webp", alt: "Salle de la conférence de presse, présentation projetée à l’écran", width: 1400, height: 933 },
      { src: "/actualites/lancement-france-conference-de-presse-3.webp", alt: "Public assis lors de la conférence de presse", width: 1400, height: 933 },
      { src: "/actualites/lancement-france-conference-de-presse-4.webp", alt: "Rangée d’invités assis, vue de côté", width: 1066, height: 1600 },
    ],
    body: [
      { p: "Le lundi 23 novembre 2026 marque une étape majeure dans l’histoire de FUNE INFO AFRICA, avec le lancement officiel de ses activités en France à l’occasion d’une conférence de presse organisée à Paris." },
      { h2: "Une nouvelle étape dans notre développement international" },
      { p: "Cette conférence de presse a été l’occasion de présenter FUNE INFO AFRICA, son savoir-faire, ses services ainsi que ses ambitions sur le territoire français." },
      { p: "Cette implantation en France s’inscrit dans notre stratégie de développement international et traduit notre volonté de nous rapprocher davantage des familles, notamment celles issues de la diaspora africaine." },
      { h2: "Un accompagnement funéraire au-delà des frontières" },
      { p: "À travers cette nouvelle implantation, FUNE INFO AFRICA entend faciliter les démarches liées à l’organisation des obsèques et au rapatriement international des défunts, en proposant un accompagnement professionnel, humain et adapté aux besoins des familles." },
      { p: "Notre ambition est de renforcer la proximité avec les familles, quelles que soient les distances géographiques." },
      { h2: "Une ambition internationale qui se concrétise" },
      { p: "Ce lancement constitue une nouvelle étape dans la construction de notre réseau international et témoigne de notre engagement à rendre l’assistance funéraire toujours plus accessible." },
      { p: "FUNE INFO AFRICA adresse ses sincères remerciements à l’ensemble des personnes qui ont honoré cette conférence de presse de leur présence." },
      { p: "Retour en images sur cet événement marquant de notre développement international." },
      { gallery: true },
      { signature: "FUNE INFO AFRICA – L’après, dès maintenant !" },
    ],
  },
  {
    slug: "convention-pompes-funebres-de-france-2026",
    tag: "Convention PFF - France",
    title: "FUNE INFO AFRICA participe à la Convention Pompes Funèbres de France 2026",
    date: "2026-09-19",
    excerpt: "Le 19 septembre 2026, une délégation de FUNE INFO AFRICA a pris part à la Convention Pompes Funèbres de France, un rendez-vous réunissant les membres du réseau autour de moments d’échanges, de partage d’expériences et de convivialité.",
    image: { src: "/accueil/actualite-ogf.webp", alt: "Quatre personnes posent lors de la rencontre du réseau Pompes Funèbres de France" },
    body: [
      { p: "Le 19 septembre 2026, une délégation de FUNE INFO AFRICA a pris part à la Convention Pompes Funèbres de France, un rendez-vous réunissant les membres du réseau autour de moments d’échanges, de partage d’expériences et de convivialité." },
      { h2: "Un rendez-vous placé sous le signe du partage d’expériences" },
      { p: "Cette rencontre a constitué une belle occasion d’échanger entre professionnels du secteur funéraire, de partager les bonnes pratiques et de renforcer les liens entre les membres du réseau." },
      { p: "La participation de FUNE INFO AFRICA à cette convention s’inscrit dans une démarche d’amélioration continue de son savoir-faire et de la qualité de ses prestations." },
      { h2: "Une vision commune de l’accompagnement des familles" },
      { p: "Au-delà des échanges professionnels, cette convention a permis de réaffirmer une ambition commune : placer l’humain, l’écoute et la qualité de service au cœur de l’accompagnement des familles." },
      { p: "À travers sa participation à ces rencontres professionnelles, FUNE INFO AFRICA réaffirme sa volonté de développer son expertise et de renforcer ses relations avec les acteurs du secteur funéraire à l’international." },
      { p: "Découvrez en images les moments forts de cette convention." },
      { gallery: true },
      { signature: "FUNE INFO AFRICA – L’après, dès maintenant !" },
    ],
  },
  {
    slug: "funeral-at-work-belgique",
    tag: "Funeral@Work - Belgique",
    title: "FUNE INFO AFRICA participe à la 20ᵉ édition du salon Funeral@Work en Belgique",
    excerpt: "Dans le cadre de sa démarche de développement et d’amélioration continue, une délégation de FUNE INFO AFRICA s’est rendue à Louvain, en Belgique, à l’occasion de la 20ᵉ édition du salon professionnel Funeral@Work, rendez-vous incontournable des acteurs du secteur funéraire en Europe.",
    image: { src: "/actualites/funeral-at-work-belgique-1.webp", alt: "Entrée du salon Funeral@Work à Louvain" },
    gallery: [
      { src: "/actualites/funeral-at-work-belgique-2.webp", alt: "Allée d’exposants du salon Funeral@Work", width: 1400, height: 1050 },
      { src: "/actualites/funeral-at-work-belgique-3.webp", alt: "Stand du salon avec échantillons de tissus", width: 1400, height: 1050 },
      { src: "/actualites/funeral-at-work-belgique-4.webp", alt: "Une participante de la délégation devant une décoration florale", width: 1400, height: 1050 },
    ],
    body: [
      { p: "Dans le cadre de sa démarche de développement et d’amélioration continue, une délégation de FUNE INFO AFRICA s’est rendue à Louvain, en Belgique, à l’occasion de la 20ᵉ édition du salon professionnel Funeral@Work, rendez-vous incontournable des acteurs du secteur funéraire en Europe." },
      { h2: "Une immersion au cœur du savoir-faire funéraire européen" },
      { p: "Cette rencontre professionnelle a permis à nos équipes d’échanger avec des acteurs internationaux du secteur, de découvrir les innovations et de s’informer sur les nouvelles pratiques et les standards de la profession." },
      { p: "Cette mission constitue également une opportunité de renforcer les compétences de nos collaborateurs et d’enrichir notre expertise." },
      { h2: "Un engagement permanent en faveur de la qualité" },
      { p: "La participation de FUNE INFO AFRICA à ce salon témoigne de sa volonté d’inscrire son savoir-faire dans une dynamique d’amélioration continue, en s’inspirant des meilleures pratiques internationales." },
      { p: "Notre ambition demeure de proposer aux familles un accompagnement professionnel, humain et adapté à leurs besoins." },
      { p: "Retour en images sur cette expérience professionnelle en Belgique." },
      { gallery: true },
      { signature: "FUNE INFO AFRICA – L’après, dès maintenant !" },
    ],
  },
  {
    slug: "tanexpo-bologne-2026",
    tag: "Tanexpo - Italie",
    title: "FUNE INFO AFRICA à TANEXPO 2026 : à la rencontre des innovations du secteur funéraire",
    date: "2026-05-07",
    excerpt: "Du 7 au 9 mai 2026, une délégation de FUNE INFO AFRICA s’est rendue à Bologne, en Italie, à l’occasion de TANEXPO, le salon international de référence pour les professionnels du secteur funéraire.",
    image: { src: "/actualites/tanexpo-bologne-2026-1.webp", alt: "La délégation de Fune Info Africa devant l’entrée Nord de TANEXPO à Bologne" },
    gallery: [
      { src: "/actualites/tanexpo-bologne-2026-2.webp", alt: "Affiche d’accueil « Benvenuti / Welcome » de TANEXPO 2026", width: 1400, height: 1050 },
      { src: "/actualites/tanexpo-bologne-2026-3.webp", alt: "La délégation sur un stand du salon", width: 1400, height: 1050 },
      { src: "/actualites/tanexpo-bologne-2026-4.webp", alt: "Échanges devant le stand Magnus Poirier, service de rapatriement international", width: 1400, height: 1050 },
      { src: "/actualites/tanexpo-bologne-2026-5.webp", alt: "La délégation sur le stand FIAT-IFTA", width: 1400, height: 1120 },
    ],
    body: [
      { p: "Du 7 au 9 mai 2026, une délégation de FUNE INFO AFRICA s’est rendue à Bologne, en Italie, à l’occasion de TANEXPO, le salon international de référence pour les professionnels du secteur funéraire." },
      { h2: "À la découverte des nouvelles tendances du secteur" },
      { p: "Ce rendez-vous international a offert à nos équipes l’opportunité de rencontrer des professionnels venus de différents horizons, de découvrir de nouvelles solutions et de mieux appréhender les évolutions du secteur funéraire." },
      { p: "Ces moments d’échanges et de découverte s’inscrivent dans une démarche de veille professionnelle et d’enrichissement de notre expertise." },
      { h2: "Une ambition tournée vers l’innovation et l’excellence" },
      { p: "À travers sa participation à TANEXPO 2026, FUNE INFO AFRICA témoigne de sa volonté de rester à l’écoute des évolutions du secteur funéraire à l’échelle internationale." },
      { p: "Cette ouverture sur le monde traduit notre ambition d’améliorer continuellement nos prestations et de proposer aux familles des solutions adaptées à leurs besoins." },
      { p: "Retour en images sur cette immersion au cœur du secteur funéraire international." },
      { gallery: true },
      { signature: "FUNE INFO AFRICA – L’après, dès maintenant !" },
    ],
  },
  {
    slug: "salon-funeraire-paris-2025",
    tag: "Salon Funéraire - France",
    title: "FUNE INFO AFRICA au Salon Funéraire de Paris 2025",
    date: "2025-11-20",
    excerpt: "À l’occasion du Salon Funéraire de Paris 2025, FUNE INFO AFRICA a pris part à plusieurs moments de rencontres et d’échanges avec les professionnels du secteur funéraire.",
    image: { src: "/actualites/salon-funeraire-paris-2025-1.webp", alt: "La délégation devant le fond du Salon Funéraire de Paris 2025" },
    gallery: [
      { src: "/actualites/salon-funeraire-paris-2025-2.webp", alt: "Cocktail sur le stand Pompes Funèbres de France", width: 1400, height: 1050 },
      { src: "/actualites/salon-funeraire-paris-2025-3.webp", alt: "Convives lors du cocktail sur le stand Pompes Funèbres de France", width: 1400, height: 1050 },
      { src: "/actualites/salon-funeraire-paris-2025-4.webp", alt: "Totem du salon Funéraire Paris 2025", width: 1400, height: 1065 },
    ],
    body: [
      { p: "À l’occasion du Salon Funéraire de Paris 2025, FUNE INFO AFRICA a pris part à plusieurs moments de rencontres et d’échanges avec les professionnels du secteur funéraire." },
      { h2: "Des rencontres professionnelles enrichissantes" },
      { p: "Lors de la deuxième journée du salon, le 20 novembre 2025, notre délégation a participé à un cocktail offert par Madame Sandrine Thiéfine, Présidente de Pompes Funèbres de France." },
      { p: "Ce moment de convivialité a favorisé les échanges entre professionnels et le renforcement des relations au sein du réseau." },
      { h2: "Une ouverture permanente sur l’international" },
      { p: "La participation de FUNE INFO AFRICA à ces rencontres professionnelles s’inscrit dans une volonté de renforcer ses relations internationales, de partager les expériences et de faire évoluer continuellement son savoir-faire." },
      { p: "Cette démarche traduit notre engagement à placer la qualité de service et l’excellence professionnelle au cœur de l’accompagnement des familles." },
      { p: "Retour en images sur ces moments de partage et de convivialité au Salon Funéraire de Paris." },
      { gallery: true },
      { signature: "FUNE INFO AFRICA – L’après, dès maintenant !" },
    ],
  },
];

/** Actualités (ordre du tableau) ; `href` dérivé du slug. */
export const news: NewsItem[] = items.map((n) => ({ ...n, href: `${NEWS_PATH}/${n.slug}` }));

export const getNews = (slug: string) => news.find((n) => n.slug === slug);

/** « 2025-09-29 » → « 29/09/2025 » (même format que le site de référence). */
export function formatNewsDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
