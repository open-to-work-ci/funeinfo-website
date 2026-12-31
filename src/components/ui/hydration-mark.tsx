"use client";

import { useEffect } from "react";

/** Signale que le JavaScript a démarré : le filet de sécurité des apparitions (globals.css) se retire. */
export default function HydrationMark() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = "";
  }, []);
  return null;
}
