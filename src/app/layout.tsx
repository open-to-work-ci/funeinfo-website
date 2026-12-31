import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Footer from "@/components/footer/footer";
import Header from "@/components/header/header";
import JsonLd from "@/components/json-ld";
import HydrationMark from "@/components/ui/hydration-mark";
import CountriesProvider from "@/components/countries-provider";
import { IS_INDEXABLE, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, THEME_COLOR } from "@/lib/site";
import { getCountries } from "@/lib/site-content";
import "./globals.css";

// Coordonnées et chiffres clés relus au plus toutes les 60 s, y compris sur les pages statiques.
export const revalidate = 60;

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // "./" : canonique relative à la page courante (surchargeable par page).
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "fr_FR",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    // L'image vient de `opengraph-image.png` (convention de fichier).
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
  robots: IS_INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const countries = await getCountries();
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} h-full antialiased overflow-x-clip`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-surface focus:p-4 focus:text-brand"
        >
          Aller au contenu
        </a>
        <HydrationMark />
        <JsonLd />
        <Header />
        <main id="main" className="flex-1">
          <CountriesProvider value={countries}>{children}</CountriesProvider>
        </main>
        <Footer />
      </body>
    </html>
  );
}
