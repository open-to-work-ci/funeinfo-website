/**
 * Taille maximale du CV. L'API accepte 5 Mo, mais un hébergement serverless (Vercel) refuse les
 * requêtes au-delà de 4,5 Mo : 4 Mo laisse la place aux autres champs.
 */
export const CV_MAX_BYTES = 4 * 1024 * 1024;

export type ApplicationField = "name" | "email" | "phone" | "message" | "cv" | "consent";

export type ApplicationState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: Partial<Record<ApplicationField, string>>;
  /** L'offre visée n'accepte plus de candidature. */
  closed?: boolean;
};

export const APPLICATION_INITIAL_STATE: ApplicationState = { status: "idle", message: "", errors: {} };

export const APPLICATION_LIMITS = { name: 120, message: 4000 } as const;

const PHONE = /^[0-9 +().-]{8,25}$/;
export const isValidPhone = (value: string) => PHONE.test(value);

export const APPLICATION_MESSAGES = {
  name: "Veuillez indiquer votre nom.",
  email: "Veuillez saisir une adresse e-mail valide.",
  phone: "Veuillez saisir un numéro de téléphone (8 à 25 caractères).",
  message: "Votre message ne doit pas dépasser 4000 caractères.",
  cvMissing: "Veuillez joindre votre CV au format PDF.",
  cvType: "Le CV doit être un fichier PDF.",
  cvSize: "Le CV ne doit pas dépasser 4 Mo.",
  cvRefused: "Ce fichier n’a pas été reconnu comme un PDF valide.",
  consent: "Veuillez accepter la politique de confidentialité pour envoyer votre candidature.",
  success: "Merci ! Votre candidature a bien été reçue.",
  closed: "Cette offre n’accepte plus de candidature. Vous pouvez nous envoyer une candidature spontanée.",
  invalid: "Certains champs ont été refusés. Vérifiez votre saisie.",
  unavailable: "L’envoi est momentanément indisponible : votre candidature n’a pas été transmise.",
  rateLimited: "Trop de tentatives. Veuillez réessayer dans quelques minutes.",
} as const;
