/** Les offres elles-mêmes viennent de l’API (`src/lib/jobs-api.ts`). */

// TODO: adresse RH à confirmer (maquette : « rh@fune.africa », ailleurs : domaine « @fune.info »).
export const HR_EMAIL = "rh@fune.africa";

export const SPONTANEOUS_PATH = "/carrieres/candidature-spontanee";

export const mailtoHr = (subject: string) =>
  `mailto:${HR_EMAIL}?subject=${encodeURIComponent(subject)}`;
