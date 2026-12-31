"use client";

import { useActionState } from "react";
import Button from "@/components/ui/button";
import { FOOTER } from "@/content/footer";
import { subscribeToNewsletter } from "@/lib/forms/newsletter";
import { NEWSLETTER_INITIAL_STATE, NEWSLETTER_MESSAGES } from "@/lib/newsletter-types";

export default function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribeToNewsletter, NEWSLETTER_INITIAL_STATE);
  const { newsletter } = FOOTER;
  const failed = state.status === "error";
  // Une panne du service ne rend pas l'adresse saisie invalide.
  const invalid = failed && state.message === NEWSLETTER_MESSAGES.invalid;

  return (
    <form action={action} noValidate className="relative flex flex-col items-start gap-[0.5rem]">
      <label htmlFor="newsletter-email" className="sr-only">
        {newsletter.emailLabel}
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        autoComplete="email"
        required
        maxLength={254}
        defaultValue={state.email}
        aria-invalid={invalid}
        aria-describedby="newsletter-status"
        className="h-[1.6rem] w-full max-w-[13.5rem] rounded-sm border border-brand bg-surface px-2 text-small text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
      />
      {/* Champ piège anti-spam : masqué, hors tabulation, ignoré des lecteurs d'écran. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="newsletter-website">Ne pas remplir</label>
        <input id="newsletter-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Button
        type="submit"
        variant="white"
        disabled={pending}
        aria-busy={pending}
        size="sm"
        className="focus-visible:ring-offset-navy"
      >
        {pending ? newsletter.submitting : newsletter.submit}
      </Button>
      <p
        id="newsletter-status"
        aria-live="polite"
        className={`min-h-4 text-kicker lg:absolute lg:left-0 lg:top-full lg:mt-1 lg:w-max lg:max-w-[16rem] ${failed ? "text-danger-soft" : "text-surface"}`}
      >
        {state.message}
      </p>
    </form>
  );
}
