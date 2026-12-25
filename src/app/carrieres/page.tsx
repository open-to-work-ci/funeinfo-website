import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import CareersBanner from "@/components/careers/careers-banner";
import JobGrid from "@/components/careers/job-grid";
import JoinUsBanner from "@/components/careers/join-us-banner";
import OfferHeading from "@/components/careers/offer-heading";
import NewsNotice from "@/components/news/news-notice";
import Reveal from "@/components/ui/reveal";
import { HR_EMAIL, SPONTANEOUS_PATH } from "@/content/jobs";
import { listJobs } from "@/lib/jobs-api";

export const metadata: Metadata = {
  title: "Carrières",
  description:
    "Découvrez les offres d’emploi de Fune Info Africa (informatique, ressources humaines, logistique, commercial, électricité) et rejoignez nos équipes.",
};

async function JobList() {
  const result = await listJobs();
  if (!result.ok) return <NewsNotice failure={result.failure} subject="Offres" />;
  if (result.jobs.length === 0) {
    return (
      // TODO: message d'état vide non maquetté, à valider.
      <p className="max-w-[75ch] rounded-md bg-card p-fi-24">
        Aucune offre n’est disponible pour le moment. Vous pouvez nous envoyer une candidature{" "}
        <Link href={SPONTANEOUS_PATH} className="font-bold text-brand underline">
          spontanée
        </Link>{" "}
        ou nous écrire à {HR_EMAIL}.
      </p>
    );
  }
  return <JobGrid jobs={result.jobs} />;
}

export default function Page() {
  return (
    <>
      <CareersBanner asHeading />
      <div className="container-narrow pb-[4.4rem] pt-8 md:pt-[2.9rem]">
        <Reveal>
          <OfferHeading>
            Rejoignez <span className="text-brand">Fune Info Africa</span>&nbsp;…
          </OfferHeading>
        </Reveal>
        <div className="mt-8 md:mt-[2.7rem]">
          <Suspense fallback={<p role="status" className="text-small text-ink">Chargement des offres…</p>}>
            <JobList />
          </Suspense>
          {/* TODO: lien non maquetté, à valider. */}
          <p className="mt-fi-24 text-small">
            <Link href={SPONTANEOUS_PATH} className="font-bold text-brand hover:underline">
              Envoyer une candidature spontanée →
            </Link>
          </p>
        </div>
      </div>
      <div className="pb-[2.3rem]">
        <JoinUsBanner />
      </div>
    </>
  );
}
