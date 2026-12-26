"use client";

import { useEffect, useRef } from "react";

/** Styles de chaque balise permise par l'API : h2, h3, p, br, strong, em, u, ul, ol, li, a, img. */
const styles = [
  "mt-6 max-w-[70ch] wrap-anywhere text-body leading-[1.7] text-ink",
  "[&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:text-news-title [&_h2]:font-bold [&_h2]:leading-[1.3] [&_h2]:text-navy",
  "[&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-bold [&_h3]:text-navy",
  // Un paragraphe vide est une ligne blanche voulue par la rédaction.
  "[&_p]:my-4 [&_p:empty]:h-[1lh]",
  "[&_strong]:font-bold [&_em]:italic [&_u]:underline",
  "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6",
  "[&_li]:my-1 [&_li_p]:my-0",
  "[&_a[href]]:text-brand [&_a[href]]:underline [&_a[href]]:underline-offset-2 [&_a[href]:hover]:text-brand-deep",
  "[&_img]:my-4 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-md",
  "[&>:first-child]:mt-0",
].join(" ");

/** L'API ne fournit que l'identifiant de chaque image : on ajoute son adresse. */
const withImageSources = (html: string) =>
  html.replace(
    /<img ([^>]*?)data-image-id="([0-9a-f-]{36})"/g,
    '<img src="/media/actualites/$2" loading="lazy" $1data-image-id="$2"',
  );

function replaceBroken(img: HTMLImageElement) {
  const placeholder = document.createElement("span");
  placeholder.className = "my-4 block rounded-md bg-card p-6 text-center text-small text-ink-secondary";
  placeholder.textContent = img.alt ? `Image indisponible : ${img.alt}` : "Image indisponible";
  img.replaceWith(placeholder);
}

/** Corps d'un article. `html` est assaini côté serveur par l'API (contrat #505). */
export default function ArticleBody({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.querySelectorAll("img").forEach((img) => {
      // En échec avant l'hydratation, ou plus tard (chargement différé).
      if (img.complete && img.naturalWidth === 0) img.decode().catch(() => replaceBroken(img));
      else img.addEventListener("error", () => replaceBroken(img), { once: true });
    });
  }, [html]);

  return <div ref={ref} className={styles} dangerouslySetInnerHTML={{ __html: withImageSources(html) }} />;
}
