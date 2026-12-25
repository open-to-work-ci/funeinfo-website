import { Suspense } from "react";
import { listNews } from "@/lib/news-api";
import NewsNotice from "../news/news-notice";
import { HomeNewsSkeleton } from "../news/skeletons";
import { Stagger, StaggerItem } from "../ui/motion";
import Button from "../ui/button";
import Reveal from "../ui/reveal";
import NewsCard from "./news-card";

/** Nombre de cartes sur l'accueil (les autres sont sur la page Actualités). */
const HOME_COUNT = 3;

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-news pb-fi-40 pt-fi-40 md:pb-14" aria-labelledby="actualites">
      <div className="container-narrow">
        <Reveal>
          <h2 id="actualites" className="font-sans text-section font-bold text-navy md:text-page">
            Actualités
          </h2>
        </Reveal>
        <div className="mt-fi-24 md:mt-fi-40">{children}</div>
      </div>
    </section>
  );
}

async function LatestNews() {
  const result = await listNews(1, HOME_COUNT);
  if (!result.ok) {
    return (
      <Frame>
        <NewsNotice failure={result.failure} />
      </Frame>
    );
  }
  // Rien à montrer : la section disparaît, sans titre orphelin ni bloc vide.
  if (result.items.length === 0) return null;
  return (
    <Frame>
      <Stagger as="ul" className="grid gap-fi-24 md:grid-cols-2 lg:grid-cols-3">
        {result.items.map((item) => (
          <StaggerItem as="li" key={item.slug}>
            <NewsCard item={item} />
          </StaggerItem>
        ))}
      </Stagger>
      <Reveal className="mt-fi-24 flex justify-center md:mt-fi-40">
        <Button href="/actualites">Toutes les actualités</Button>
      </Reveal>
    </Frame>
  );
}

/** Actualités : 3 cartes (3 → 2 → 1 colonne) en cascade sur fond rose très pâle. */
export default function NewsSection() {
  return (
    <Suspense
      fallback={
        <Frame>
          <HomeNewsSkeleton />
        </Frame>
      }
    >
      <LatestNews />
    </Suspense>
  );
}
