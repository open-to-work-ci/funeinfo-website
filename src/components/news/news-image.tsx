"use client";

import { ImageOff } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { newsImageSrc } from "@/lib/news";

/**
 * Image d'une actualité, dans un parent `relative` à proportions fixes. Absente : un fond neutre
 * garde la place. `unoptimized` : l'optimiseur de Next garderait en cache une image dépubliée et
 * appellerait l'API sans l'adresse du visiteur.
 */
export default function NewsImage({ id, alt, ...props }: { id: string } & Omit<ImageProps, "src" | "fill">) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-card text-small text-ink-secondary"
      >
        <ImageOff className="size-8" aria-hidden="true" />
        Image indisponible
      </div>
    );
  }
  return <Image {...props} src={newsImageSrc(id)} alt={alt} fill unoptimized onError={() => setFailed(true)} />;
}
