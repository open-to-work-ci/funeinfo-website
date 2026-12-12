import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/news/article-card";
import Button from "@/components/ui/button";
import Kicker from "@/components/ui/kicker";
import Reveal from "@/components/ui/reveal";
import { formatNewsDate, getNews, news } from "@/content/news";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getNews((await params).slug);
  if (!item) return { title: "Article introuvable" };
  const title = item.title.replace(/\n/g, " ");
  return {
    title,
    description: item.excerpt,
    alternates: { canonical: `/actualites/${item.slug}` },
    openGraph: { title, description: item.excerpt, type: "article", images: [{ url: item.image.src, alt: item.image.alt }] },
  };
}

/** Page article (mise en page adaptée du site de référence : grande photo, titre, date, texte, articles liés). */
export default async function Page({ params }: Props) {
  const item = getNews((await params).slug);
  if (!item) notFound();
  const title = item.title.replace(/\n/g, " ");
  const blocks = item.body?.length ? item.body : [{ p: item.excerpt }];
  const gallery = item.gallery ?? [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: title,
    description: item.excerpt,
    image: [`${SITE_URL}${item.image.src}`],
    // Pas de datePublished si la date n'est pas connue (ne rien inventer).
    ...(item.date ? { datePublished: item.date } : {}),
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: `${SITE_URL}/actualites/${item.slug}`,
  };
  const related = news.filter((n) => n.slug !== item.slug).slice(0, 3);

  return (
    <article className="bg-surface pb-fi-64">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="container-narrow pt-fi-40 md:pt-fi-64">
        <Reveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-card">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              priority
              sizes="(min-width: 1170px) 1170px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal className="mt-8 md:mt-12">
          <Kicker>{item.tag}</Kicker>
          <h1 className="mt-3 font-sans text-section font-bold uppercase leading-[1.1] text-navy md:text-page">{title}</h1>
          {item.date && <p className="mt-3 text-small text-ink-secondary">{formatNewsDate(item.date)}</p>}
          <div className="mt-6 flex flex-col gap-4 text-body leading-[1.7] text-ink">
            {blocks.map((b, i) => {
              if ("h2" in b)
                return (
                  <h2 key={i} className="mt-4 max-w-[70ch] font-sans text-news-title font-bold text-navy">
                    {b.h2}
                  </h2>
                );
              if ("p" in b)
                return (
                  <p key={i} className="max-w-[70ch]">
                    {b.p}
                  </p>
                );
              if ("signature" in b)
                return (
                  <p key={i} className="max-w-[70ch] font-bold text-brand">
                    {b.signature}
                  </p>
                );
              return (
                <ul key={i} className="my-4 columns-1 gap-4 sm:columns-2 [&>li]:mb-4 [&>li]:break-inside-avoid">
                  {gallery.map((g) => (
                    <li key={g.src} className="overflow-hidden rounded-md bg-card">
                      <Image
                        src={g.src}
                        alt={g.alt}
                        width={g.width}
                        height={g.height}
                        sizes="(min-width: 1170px) 570px, (min-width: 640px) 45vw, 100vw"
                        className="h-auto w-full"
                      />
                    </li>
                  ))}
                </ul>
              );
            })}
          </div>
          <div className="mt-8">
            <Button href="/actualites">Toutes les actualités</Button>
          </div>
        </Reveal>
      </div>
      {related.length > 0 && (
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
      )}
    </article>
  );
}
