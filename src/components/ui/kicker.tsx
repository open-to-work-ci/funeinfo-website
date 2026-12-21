import clsx from "clsx";
import type { ReactNode } from "react";

/**
 * Petit libellé uppercase magenta au-dessus d'un titre.
 * Usage : `<Kicker>Notre groupe</Kicker>` ou `<Kicker wide>Offre - disponible</Kicker>`
 * (`wide` = letter-spacing large).
 */
export default function Kicker({
  children,
  wide = false,
  size = "md",
  className,
}: {
  children: ReactNode;
  wide?: boolean;
  /** `lg` : titres de section agrandis (page Notre groupe). */
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <p
      className={clsx(
        "font-poppins font-bold uppercase text-brand",
        size === "lg" ? "text-kicker-lg" : "text-kicker",
        wide ? "tracking-[0.2em]" : "tracking-normal",
        className,
      )}
    >
      {children}
    </p>
  );
}
