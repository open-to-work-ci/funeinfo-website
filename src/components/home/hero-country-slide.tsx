import clsx from "clsx";
import Image from "next/image";

/**
 * Fond d'une slide pays : photo assombrie sur les ~2/3 gauche du hero (toute la zone
 * haute sur mobile). La slide qui devient active balaie le volet à la verticale (entre par
 * le bas, ou par le haut au retour) par-dessus l'ancienne, qui reste dessous le temps du
 * balayage puis disparaît.
 * Photo fournie par le client (`heroCountries[].background`), assombrie par un voile
 * (55 %) pour garder le texte lisible.
 */
export default function HeroCountrySlide({
  background,
  active,
  enter,
}: {
  background: { src: string };
  active: boolean;
  /** Sens d'entrée : « up » (suivant, par le bas) ou « down » (précédent, par le haut). */
  enter: "up" | "down";
}) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        "absolute inset-y-0 left-0 w-full overflow-hidden bg-navy lg:w-[65%]",
        active
          ? clsx("z-[2] opacity-100 motion-reduce:animate-none", enter === "up" ? "animate-hero-wipe-up" : "animate-hero-wipe-down")
          : "z-0 opacity-0 transition-opacity delay-[900ms] duration-[1ms] motion-reduce:delay-0",
      )}
    >
      <div
        className={clsx(
          "absolute inset-0 transition-transform duration-[1400ms] ease-hero motion-reduce:transition-none",
          active ? "scale-100" : "scale-110",
        )}
      >
        <Image
          src={background.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 65vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-black/55" />
    </div>
  );
}
