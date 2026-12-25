"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * Préférence « réduire les animations », sûre à l'hydratation : le premier rendu client vaut
 * `false`, comme celui du serveur, puis la vraie valeur s'applique. Le hook de `motion/react`
 * diverge dès l'hydratation : React garde alors le `style="opacity:0"` du serveur et le bloc reste
 * invisible.
 */
export const useReducedMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
