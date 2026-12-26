import type { Metadata } from "next";
import Link from "next/link";
import ApplicationForm from "@/components/careers/application-form";
import CareersBanner from "@/components/careers/careers-banner";

export const metadata: Metadata = {
  title: "Candidature spontanée",
  description: "Envoyez votre CV à Fune Info Africa : candidature spontanée.",
};

export default function Page() {
  return (
    <>
      <CareersBanner />
      <div className="container-narrow pb-fi-64 pt-8 md:pt-[2.9rem]">
        {/* TODO: page non maquettée, à valider. */}
        <h1 className="font-sans text-offer font-bold">Candidature spontanée</h1>
        <p className="mb-fi-24 mt-fi-16 max-w-[44rem] text-body text-ink">
          Aucune offre ne correspond à votre profil ? Envoyez-nous votre CV.
        </p>
        <ApplicationForm />
        <Link href="/carrieres" className="mt-fi-24 inline-block text-small font-bold text-brand hover:underline">
          ← Toutes les offres
        </Link>
      </div>
    </>
  );
}
