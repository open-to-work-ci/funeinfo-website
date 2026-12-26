"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Country } from "@/content/countries";

const Countries = createContext<Country[]>([]);

/** Met à disposition des composants clients les pays lus par le serveur (voir `lib/site-content.ts`). */
export default function CountriesProvider({ value, children }: { value: Country[]; children: ReactNode }) {
  return <Countries value={value}>{children}</Countries>;
}

export const useCountries = () => useContext(Countries);
