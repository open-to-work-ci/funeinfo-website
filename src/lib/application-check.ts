import {
  APPLICATION_LIMITS,
  APPLICATION_MESSAGES as M,
  CV_MAX_BYTES,
  isValidPhone,
  type ApplicationState,
} from "./application-types";
import { isValidEmail } from "./email";

/** Contrôles partagés navigateur / serveur. Le contenu du PDF, lui, est vérifié par l'API. */
export function checkApplication(formData: FormData): ApplicationState["errors"] {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const errors: ApplicationState["errors"] = {};
  const name = get("name");
  if (!name || name.length > APPLICATION_LIMITS.name) errors.name = M.name;
  if (!isValidEmail(get("email"))) errors.email = M.email;
  if (!isValidPhone(get("phone"))) errors.phone = M.phone;
  if (get("message").length > APPLICATION_LIMITS.message) errors.message = M.message;
  const cv = formData.get("cv");
  if (!(cv instanceof File) || cv.size === 0) errors.cv = M.cvMissing;
  else if (!cv.name.toLowerCase().endsWith(".pdf")) errors.cv = M.cvType;
  else if (cv.size > CV_MAX_BYTES) errors.cv = M.cvSize;
  if (formData.get("consent") !== "on") errors.consent = M.consent;
  return errors;
}
