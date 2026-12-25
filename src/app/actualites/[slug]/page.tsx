import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import ArticleBody from "@/components/news/article-body";
import ArticleCard from "@/components/news/article-card";
import NewsImage from "@/components/news/news-image";
import NewsNotice from "@/components/news/news-notice";
import { ArticleSkeleton, RelatedSkeleton } from "@/components/news/skeletons";
import Button from "@/components/ui/button";
import Reveal from "@/components/ui/reveal";
import { formatNewsDate, newsHref, newsImageSrc } from "@/lib/news";
import { getArticle, listNews } from "@/lib/news-api";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await getArticle((await params).slug);
  if (result.kind !== "article") {
    return {
      title: result.kind === "echec" ? "Actualités" : "Article introuvable",
      robots: { index: false, follow: false },
    };
  }
  const { slug, titre, resume, date, couverture } = result.article;
  const images = [
    {
      url: newsImageSrc(couverture.id),
      width: couverture.largeur,
      height: couverture.hauteur,
      alt: couverture.alt ?? titre,
    },
  ];
  return {
    title: titre,
    description: resume,
    alternates: { canonical: newsHref(slug) },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "fr_FR",
      url: newsHref(slug),
      title: titre,
      description: resume,
      publishedTime: date,
      images,
    },
    twitter: { card: "summary_large_image", title: titre, description: resume, images },
  };
}

/** « À lire aussi » : en échec ou vide, le bloc est simplement omis. */
async function Related({ slug }: { slug: string }) {
  const result = await listNews(1, 4);
  const related = result.ok ? result.items.filter((n) => n.slug !== slug).slice(0, 3) : [];
  if (related.length === 0) return null;
  return (
    <section className="container-wide mt-fi-64 border-t border-line pt-fi-40" aria-labelledby="a-lire-aussi">
      <h2 id="a-lire-aussi" className="font-sans text-section font-bold uppercase text-navy">
        À lire aussi
      </h2>
      <ul className="mt-fi-24 grid gap-x-8 gap-y-fi-40 md:grid-cols-2 lg:grid-cols-3">
        {related.map((n) => (
          <li key={n.slug}>
            <ArticleCard item={n} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Page article (mise en page adaptée du site de référence : grande photo, titre, date, texte, articles liés). */
async function Article({ slug }: { slug: string }) {
  const result = await getArticle(slug);
  if (result.kind === "introuvable") notFound();
  if (result.kind === "redirection") permanentRedirect(newsHref(result.slug));
  if (result.kind === "echec") {
    return (
      <div className="container-narrow py-fi-64">
        <NewsNotice failure={result.failure} />
      </div>
    );
  }
  const { titre, resume, date, couverture, texte } = result.article;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: titre,
    description: resume,
    image: [`${SITE_URL}${newsImageSrc(couverture.id)}`],
    datePublished: date,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: `${SITE_URL}${newsHref(result.article.slug)}`,
  };

  return (
    <article className="bg-surface pb-fi-64">
      <script
        type="application/ld+json"
        // `<` échappé : un titre ne peut pas fermer la balise <script>.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="container-narrow pt-fi-40 md:pt-fi-64">
        <Reveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-card">
            <NewsImage
              id={couverture.id}
              alt={couverture.alt ?? ""}
              priority
              sizes="(min-width: 1170px) 1170px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        {/* Sans `Reveal` : un long article n'atteindrait jamais le seuil d'apparition (20 % visibles). */}
        <div className="mt-8 md:mt-12">
          <h1 className="wrap-anywhere font-sans text-section font-bold uppercase leading-[1.1] text-navy md:text-page">
            {titre}
          </h1>
          <p className="mt-3 text-small text-ink-secondary">{formatNewsDate(date)}</p>
          <ArticleBody html={texte} />
          <div className="mt-8">
            <Button href="/actualites">Toutes les actualités</Button>
          </div>
        </div>
      </div>
      <Suspense fallback={<RelatedSkeleton />}>
        <Related slug={result.article.slug} />
      </Suspense>
    </article>
  );
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  // Chargement direct : on attend l'article pour répondre un vrai 404 ou 308. Navigation dans le
  // site (requête de données) : squelette immédiat, le routeur gère 404 et redirection.
  if ((await headers()).get("sec-fetch-dest") === "empty") {
    return (
      <Suspense key={slug} fallback={<ArticleSkeleton />}>
        <Article slug={slug} />
      </Suspense>
    );
  }
  return <Article slug={slug} />;
}
