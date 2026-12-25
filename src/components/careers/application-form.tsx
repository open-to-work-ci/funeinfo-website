"use client";

import { startTransition, useActionState, type FormEvent, type InputHTMLAttributes } from "react";
import Link from "next/link";
import { sendApplication } from "@/app/actions/application";
import Button from "@/components/ui/button";
import { HR_EMAIL, SPONTANEOUS_PATH } from "@/content/jobs";
import { checkApplication } from "@/lib/application-check";
import {
  APPLICATION_INITIAL_STATE,
  APPLICATION_LIMITS,
  APPLICATION_MESSAGES,
  type ApplicationField,
  type ApplicationState,
} from "@/lib/application-types";

/** Vérifie dans le navigateur (évite d'envoyer un fichier refusé), puis Server Action. */
async function submit(prev: ApplicationState, formData: FormData): Promise<ApplicationState> {
  const errors = checkApplication(formData);
  if (Object.keys(errors).length > 0) return { status: "error", message: "", errors };
  try {
    return await sendApplication(prev, formData);
  } catch {
    return { status: "error", message: APPLICATION_MESSAGES.unavailable, errors: {} };
  }
}

const control =
  "mt-1 w-full rounded-md border border-line-strong bg-surface px-4 py-3 font-inter text-body text-ink " +
  "focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 aria-invalid:border-brand";

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-1 text-small text-brand">
      {error}
    </p>
  );
}

/** Candidature avec CV. `offer` : slug de l'offre visée ; absent : candidature spontanée. */
export default function ApplicationForm({ offer }: { offer?: string }) {
  const [state, action, pending] = useActionState(submit, APPLICATION_INITIAL_STATE);
  const { errors } = state;

  // Envoi manuel : le formulaire n'est pas réinitialisé, la saisie et le fichier choisi restent après un échec.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  }

  if (state.status === "success") {
    return (
      <p role="status" className="rounded-md bg-card p-fi-24 text-body text-navy">
        {state.message}
      </p>
    );
  }

  const field = (name: ApplicationField, label: string, props: InputHTMLAttributes<HTMLInputElement>) => {
    const id = `application-${name}`;
    return (
      <div>
        <label htmlFor={id} className="text-small font-bold text-navy">
          {label}
        </label>
        <input
          id={id}
          name={name}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${id}-error` : undefined}
          className={control}
          {...props}
        />
        <ErrorText id={id} error={errors[name]} />
      </div>
    );
  };

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="flex max-w-[44rem] flex-col gap-4">
      {offer && <input type="hidden" name="offer" value={offer} />}
      {field("name", "Nom et prénoms", { type: "text", autoComplete: "name", required: true, maxLength: APPLICATION_LIMITS.name })}
      <div className="grid gap-4 md:grid-cols-2">
        {field("email", "E-mail", { type: "email", autoComplete: "email", required: true })}
        {field("phone", "Téléphone", { type: "tel", autoComplete: "tel", required: true, maxLength: 25 })}
      </div>
      <div>
        <label htmlFor="application-message" className="text-small font-bold text-navy">
          Message (facultatif)
        </label>
        <textarea
          id="application-message"
          name="message"
          rows={5}
          maxLength={APPLICATION_LIMITS.message}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "application-message-error" : undefined}
          className={`${control} resize-y`}
        />
        <ErrorText id="application-message" error={errors.message} />
      </div>
      {field("cv", "CV (PDF, 4 Mo au plus)", { type: "file", accept: "application/pdf,.pdf", required: true })}
      {/* Champ piège anti-spam : masqué, hors tabulation, ignoré des lecteurs d'écran. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="application-website">Ne pas remplir</label>
        <input id="application-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label className="flex items-start gap-3 text-small leading-[1.5] text-ink">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "application-consent-error" : undefined}
            className="mt-0.5 size-5 shrink-0 accent-[var(--color-brand)]"
          />
          <span>
            J’accepte que mes données et mon CV soient utilisés pour étudier ma candidature, conformément à la{" "}
            <Link href="/politique-de-confidentialite" className="font-semibold text-brand underline underline-offset-2">
              politique de confidentialité
            </Link>
            .
          </span>
        </label>
        <ErrorText id="application-consent" error={errors.consent} />
      </div>
      <Button type="submit" disabled={pending} aria-busy={pending} className="self-start">
        {pending ? "Envoi en cours…" : "Envoyer ma candidature"}
      </Button>
      <div aria-live="polite" className="text-small text-brand">
        {state.message && <p>{state.message}</p>}
        {state.closed ? (
          <Link href={SPONTANEOUS_PATH} className="font-bold underline">
            Envoyer une candidature spontanée
          </Link>
        ) : (
          state.status === "error" &&
          state.message && (
            <p>
              Vous pouvez aussi écrire à <a href={`mailto:${HR_EMAIL}`} className="font-bold underline">{HR_EMAIL}</a>.
            </p>
          )
        )}
      </div>
    </form>
  );
}
