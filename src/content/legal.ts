/** Pages légales : liens du pied de page et rubriques à rédiger (contenu provisoire). */

export type LegalLink = { id: string; label: string; href: string };

export const LEGAL_LINKS: LegalLink[] = [
  { id: "mentions-legales", label: "Mentions légales", href: "/mentions-legales" },
  { id: "politique-de-confidentialite", label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
];

export type LegalPage = {
  title: string;
  /** Rubriques attendues, pour guider la rédaction (aucune information juridique n'est inventée). */
  topics: string[];
  /** Textes proposés, à faire valider par le client avant mise en ligne. */
  drafts?: LegalDraft[];
};

export type LegalDraft = { title: string; paragraphs: string[] };

// TODO: texte proposé, à faire valider par le client (adresse de contact comprise).
const RIGHTS =
  "Vous pouvez à tout moment demander l’accès à vos données, leur correction ou leur suppression, et retirer votre consentement, en écrivant à : [adresse à fournir par le client].";

const APPLICATION_DRAFT: LegalDraft = {
  title: "Candidatures",
  paragraphs: [
    "Lorsque vous postulez à une offre ou envoyez une candidature spontanée, nous recueillons votre nom, votre adresse e-mail, votre numéro de téléphone, votre CV et, si vous le souhaitez, un message.",
    "Ces informations servent uniquement à étudier votre candidature et à vous recontacter. Le traitement repose sur votre consentement.",
    "Seules les personnes chargées du recrutement au sein du groupe y ont accès. Un accusé de réception vous est envoyé par e-mail, au moyen d’un prestataire d’envoi (Resend) établi hors de Côte d’Ivoire.",
    "Vos informations et votre CV sont supprimés automatiquement 12 mois après leur dépôt.",
    RIGHTS,
  ],
};

const CONTACT_DRAFT: LegalDraft = {
  title: "Messages de contact",
  paragraphs: [
    "Lorsque vous nous écrivez avec le formulaire de contact, nous recueillons votre nom, votre adresse e-mail, le sujet, votre message et le pays affiché sur la page.",
    "Ces informations servent uniquement à répondre à votre demande. Le traitement repose sur votre consentement.",
    "Seules les personnes chargées de répondre au sein du groupe y ont accès.",
    "Vos messages sont supprimés automatiquement 12 mois après leur envoi.",
    RIGHTS,
  ],
};

const NEWSLETTER_DRAFT: LegalDraft = {
  title: "Newsletter",
  paragraphs: [
    "Lorsque vous vous abonnez à notre newsletter, nous recueillons votre adresse e-mail. Votre inscription n’est effective qu’après avoir cliqué sur le lien de confirmation reçu par e-mail.",
    "Elle sert uniquement à vous envoyer la newsletter. Le traitement repose sur votre consentement.",
    "Nous mesurons les ouvertures des messages et les clics sur leurs liens.",
    "Chaque envoi contient un lien de désinscription.",
    RIGHTS,
  ],
};

export const LEGAL_PLACEHOLDER = {
  heading: "Contenu à rédiger",
  intro:
    "Cette page est provisoire. Le texte juridique doit être fourni et validé par le client ; les rubriques ci-dessous indiquent les informations attendues.",
  topicsLabel: "Rubriques attendues",
} as const;

export const LEGAL_PAGES = {
  mentions: {
    title: "Mentions légales",
    topics: [
      "Éditeur du site (dénomination, forme juridique, siège, immatriculation)",
      "Directeur de la publication",
      "Hébergeur du site (nom, adresse, contact)",
      "Contact (adresse postale, e-mail, téléphone)",
      "Propriété intellectuelle (textes, logos, images)",
      "Crédits (conception, photographies)",
      "Responsabilité et liens externes",
    ],
  },
  privacy: {
    title: "Politique de confidentialité",
    drafts: [
      APPLICATION_DRAFT,
      CONTACT_DRAFT,
      NEWSLETTER_DRAFT,
    ],
    topics: [
      "Responsable du traitement et contact",
      "Données collectées (newsletter, candidatures, contact)",
      "Finalités et bases légales des traitements",
      "Durée de conservation",
      "Destinataires et sous-traitants",
      "Transferts de données hors de leur pays de collecte",
      "Droits des personnes (accès, rectification, suppression, opposition) et exercice",
      "Cookies et traceurs",
      "Mises à jour de la politique",
    ],
  },
} satisfies Record<string, LegalPage>;
