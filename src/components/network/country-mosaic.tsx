"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { ImageReveal } from "@/components/ui/motion";
import { countries, type CountryMosaic } from "@/content/countries";

/**
 * Mosaïque de photos d'une agence : visuel assemblé fourni par le client (coins arrondis inclus),
 * affiché tel quel à la largeur du conteneur. Reprend les variantes `hidden/show/exit` du panneau
 * parent pour l'apparition au changement d'onglet.
 * Usage : `<CountryMosaicImage mosaic={country.mosaic} priority />`
 */
const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

export default function CountryMosaicImage({
  mosaic,
  priority = false,
}: {
  mosaic: CountryMosaic;
  /** Charge l'image en priorité (candidate LCP : onglet par défaut seulement). */
  priority?: boolean;
}) {
  return (
    <motion.div variants={variants}>
      <ImageReveal>
        <Image
          src={mosaic.src}
          alt={mosaic.alt}
          width={mosaic.width}
          height={mosaic.height}
          priority={priority}
          sizes="(min-width: 1218px) 1170px, (min-width: 768px) calc(100vw - 3rem), calc(100vw - 2rem)"
          className="h-auto w-full"
        />
      </ImageReveal>
    </motion.div>
  );
}

/** Même emprise que la plus haute mosaïque, invisible : réserve la hauteur (pas de saut entre onglets). */
const tallest = countries.reduce((a, c) => (c.mosaic.height / c.mosaic.width > a.height / a.width ? c.mosaic : a), countries[0].mosaic);

export function MosaicGhost() {
  return <div aria-hidden className="invisible w-full" style={{ aspectRatio: `${tallest.width} / ${tallest.height}` }} />;
}
