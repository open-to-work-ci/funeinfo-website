import { isValidEmail } from "@/lib/email";
import {
  CONTACT_LIMITS,
  CONTACT_MESSAGES,
  CONTACT_SUBJECTS,
  type ContactState,
} from "@/lib/contact-types";
import { postToSiteApi } from "@/lib/site-api-post";

/** Noms de champs de l'API → noms du formulaire. */
const FIELDS: Record<string, keyof ContactState["errors"]> = {
  nom: "name",
  email: "email",
  sujet: "subject",
  message: "message",
  consentement: "consent",
};

async function refusedFields(res: Response): Promise<ContactState["errors"]> {
  const body = (await res.json().catch(() => null)) as { fieldErrors?: { field?: string }[] } | null;
  const errors: ContactState["errors"] = {};
  for (const { field } of body?.fieldErrors ?? []) {
    const name = field ? FIELDS[field] : undefined;
    if (name) errors[name] = CONTACT_MESSAGES[name];
  }
  return errors;
}

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const values = { name: get("name"), email: get("email"), subject: get("subject"), message: get("message") };

  const errors: ContactState["errors"] = {};
  if (!values.name || values.name.length > CONTACT_LIMITS.name) errors.name = CONTACT_MESSAGES.name;
  if (!isValidEmail(values.email)) errors.email = CONTACT_MESSAGES.email;
  if (!(CONTACT_SUBJECTS as readonly string[]).includes(values.subject)) errors.subject = CONTACT_MESSAGES.subject;
  if (values.message.length < 10 || values.message.length > CONTACT_LIMITS.message) errors.message = CONTACT_MESSAGES.message;
  if (formData.get("consent") !== "on") errors.consent = CONTACT_MESSAGES.consent;
  if (Object.keys(errors).length > 0) return { status: "error", message: "", errors, values };

  // Champ piège transmis tel quel : c'est l'API qui répond au robot sans rien enregistrer.
  const res = await postToSiteApi(
    "/messages",
    JSON.stringify({
      nom: values.name,
      email: values.email,
      sujet: values.subject,
      message: values.message,
      pays: get("pays") || undefined,
      consentement: true,
      website: get("website"),
    }),
    { contentType: "application/json" },
  );
  if (res?.status === 429) return { status: "error", message: CONTACT_MESSAGES.rateLimited, errors: {}, values };
  if (res?.status === 422) return { status: "error", message: CONTACT_MESSAGES.invalid, errors: await refusedFields(res), values };
  // Seul un 201 vaut réception : jamais de faux succès.
  if (res?.status !== 201) return { status: "error", message: CONTACT_MESSAGES.unavailable, errors: {}, values };
  return { status: "success", message: CONTACT_MESSAGES.success, errors: {}, values: { name: "", email: "", subject: "", message: "" } };
}
