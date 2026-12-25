import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CareersBanner from "@/components/careers/careers-banner";
import JobDetail from "@/components/careers/job-detail";
import NewsNotice from "@/components/news/news-notice";
import { getJob } from "@/lib/jobs-api";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await getJob((await params).slug);
  if (result.kind === "introuvable") return { title: "Offre introuvable" };
  if (result.kind === "echec") return { title: "Offre d’emploi" };
  const { job } = result;
  const title = `${job.title} — Offre d’emploi`;
  const description =
    job.missions?.[0] ?? `Offre d’emploi « ${job.title} » (${job.category}) chez Fune Info Africa.`;
  return {
    title,
    description,
  };
}

export default async function Page({ params }: Props) {
  const result = await getJob((await params).slug);
  if (result.kind === "introuvable") notFound();
  if (result.kind === "echec") {
    return (
      <>
        <CareersBanner />
        <div className="container-narrow py-fi-40">
          <NewsNotice failure={result.failure} subject="Offres" />
        </div>
      </>
    );
  }
  const { job } = result;

  // Pas de datePosted : l'API ne la publie pas (ne pas en inventer).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.missions?.length ? job.missions.join(" ; ") : job.title,
    occupationalCategory: job.category,
    validThrough: `${job.deadline}T23:59:59+00:00`,
    hiringOrganization: { "@type": "Organization", name: "Fune Info Africa" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <CareersBanner />
      <div className="container-narrow pb-fi-64 pt-8 md:pt-[2.9rem]">
        <JobDetail job={job} />
      </div>
    </>
  );
}
