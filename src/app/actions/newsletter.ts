"use server";

import { isValidEmail } from "@/lib/email";
import { NEWSLETTER_MESSAGES, type NewsletterState } from "@/lib/newsletter-types";
import { postToSiteApi } from "@/lib/site-api-post";

/** Nom du champ piège (honeypot) : invisible pour les humains, rempli par les robots. */
const HONEYPOT_FIELD = "website";

export async function subscribeToNewsletter(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!isValidEmail(email)) {
    return { status: "error", message: NEWSLETTER_MESSAGES.invalid, email };
  }

  // Champ piège transmis tel quel : c'est l'API qui répond au robot sans rien enregistrer.
  const res = await postToSiteApi(
    "/newsletter/inscriptions",
    JSON.stringify({ email, website: String(formData.get(HONEYPOT_FIELD) ?? "") }),
    { contentType: "application/json" },
  );
  if (res?.status === 429) return { status: "error", message: NEWSLETTER_MESSAGES.rateLimited, email };
  if (res?.status === 422) return { status: "error", message: NEWSLETTER_MESSAGES.invalid, email };
  // Seul un 200 vaut prise en compte : jamais de faux succès.
  if (res?.status !== 200) return { status: "error", message: NEWSLETTER_MESSAGES.unavailable, email };
  return { status: "success", message: NEWSLETTER_MESSAGES.success, email: "" };
}
