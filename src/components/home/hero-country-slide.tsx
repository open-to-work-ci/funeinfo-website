import clsx from "clsx";
import Image from "next/image";

/**
 * Fond d'une slide pays : photo assombrie sur toute la surface du hero. La slide qui devient active balaie le volet à la verticale (entre par
 * le bas, ou par le haut au retour) par-dessus l'ancienne, qui reste dessous le temps du
 * balayage puis disparaît.
 * Photo fournie par le client (`heroCountries[].background`), assombrie par un voile
 * (55 %) pour garder le texte lisible.
 */
export default function HeroCountrySlide({
  background,
  active,
  enter,
  load,
}: {
  background: { src: string };
  active: boolean;
  /** Sens d'entrée : « up » (suivant, par le bas) ou « down » (précédent, par le haut). */
  enter: "up" | "down";
  /** Charger la photo (diapositive affichée ou voisine). */
  load: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        "absolute inset-0 overflow-hidden bg-navy",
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
        {load && (
          <Image
            fetchPriority="low"
          src={background.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
          )}
      </div>
      <div className="absolute inset-0 bg-linear-to-r from-black/65 via-black/50 to-black/30" />
    </div>
  );
}
