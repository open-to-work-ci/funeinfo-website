import type { Metadata } from "next";
import { Suspense } from "react";
import ArticleCard from "@/components/news/article-card";
import FeaturedArticle from "@/components/news/featured-article";
import NewsNotice from "@/components/news/news-notice";
import Pagination, { pageHref } from "@/components/news/pagination";
import { ListSkeleton } from "@/components/news/skeletons";
import Button from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import PageHero from "@/components/ui/page-hero";
import Reveal from "@/components/ui/reveal";
import { PAGE_SIZE } from "@/lib/news";
import { listNews } from "@/lib/news-api";

type Props = { searchParams: Promise<{ page?: string | string[] }> };

/** Borne de l'API : au-delà, la page n'existe pas de toute façon. */
const PAGE_MAX = 100_000;

async function readPage(searchParams: Props["searchParams"]) {
  const { page } = await searchParams;
  return typeof page === "string" && /^\d+$/.test(page) ? Math.min(Math.max(Number(page), 1), PAGE_MAX) : 1;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = await readPage(searchParams);
  return {
    title: page > 1 ? `Actualités, page ${page}` : "Actualités",
    description:
      "Toute l’actualité de Fune Info Africa : rencontres, salons professionnels et vie de nos équipes en Afrique et à l’international.",
    alternates: { canonical: pageHref(page) },
  };
}

function Empty({ text, back }: { text: string; back?: boolean }) {
  return (
    <div className="py-fi-40 text-center">
      <p className="text-body text-ink">{text}</p>
      <Button href={back ? "/actualites" : "/"} className="mt-fi-24">
        {back ? "Revenir à la première page" : "Retour à l’accueil"}
      </Button>
    </div>
  );
}

// Mise en page adaptée du site de référence (page « Médias » : À la une + Plus d'articles).
async function NewsList({ page }: { page: number }) {
  const result = await listNews(page, PAGE_SIZE);
  if (!result.ok) return <NewsNotice failure={result.failure} />;
  if (result.total === 0) return <Empty text="Aucune actualité n’est publiée pour le moment." />;
  if (result.items.length === 0) return <Empty text="Cette page d’actualités n’existe pas." back />;
  const [featured, ...others] = result.items;
  return (
    <>
      <section aria-labelledby="a-la-une">
        <Reveal>
          <h2 id="a-la-une" className="mb-6 font-sans text-kicker font-bold uppercase tracking-[0.2em] text-brand">
            {page > 1 ? `Page ${page}` : "À la une"}
          </h2>
          <FeaturedArticle item={featured} />
        </Reveal>
      </section>
      {others.length > 0 && (
        <section aria-labelledby="plus-darticles" className="mt-fi-64">
          <Reveal>
            <h2 id="plus-darticles" className="font-sans text-section font-bold uppercase text-navy md:text-page">
              Plus d’articles
            </h2>
            <span className="mt-3 block h-1 w-20 rounded-pill bg-navy" aria-hidden="true" />
          </Reveal>
          <Stagger as="ul" className="mt-fi-24 grid gap-x-8 gap-y-fi-40 md:mt-fi-40 md:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <StaggerItem as="li" key={item.slug}>
                <ArticleCard item={item} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}
      <Pagination page={page} totalPages={result.totalPages} />
    </>
  );
}

export default async function Page({ searchParams }: Props) {
  const page = await readPage(searchParams);
  return (
    <>
      <PageHero kicker="Fune Info Africa" title="Actualités">
        <p className="text-body">
          Rencontres, salons, vie des équipes : retrouvez les temps forts du réseau.
        </p>
      </PageHero>
      <div className="bg-surface pb-fi-64 pt-fi-40 md:pt-fi-64">
        <div className="container-wide">
          <Suspense key={page} fallback={<ListSkeleton />}>
            <NewsList page={page} />
          </Suspense>
        </div>
      </div>
    </>
  );
}
