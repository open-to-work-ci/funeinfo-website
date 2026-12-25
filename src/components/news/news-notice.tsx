"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import Button from "@/components/ui/button";
import type { Failure } from "@/lib/news-api";

const MESSAGES: Record<Failure, { title: string; text: string }> = {
  indisponible: {
    title: "Actualités momentanément indisponibles",
    text: "Nous n’avons pas pu les charger. Réessayez dans un instant.",
  },
  limite: {
    title: "Trop de demandes en peu de temps",
    text: "Patientez une minute avant de réessayer.",
  },
};

/** Échec de chargement : message clair et nouvel essai, sans toucher au reste de la page. */
export default function NewsNotice({ failure }: { failure: Failure }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const { title, text } = MESSAGES[failure];
  return (
    <div role="alert" className="rounded-md border border-line bg-surface px-fi-24 py-fi-40 text-center">
      <p className="font-sans text-news-title font-bold text-navy">{title}</p>
      <p className="mt-2 text-small text-ink">{text}</p>
      <Button className="mt-fi-24" disabled={pending} onClick={() => startTransition(() => router.refresh())}>
        {pending ? "Chargement…" : "Réessayer"}
      </Button>
    </div>
  );
}
