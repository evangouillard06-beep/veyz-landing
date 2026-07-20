import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { siteConfig } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Veyz — Automatisation sur-mesure pour agences immobilières | Alès, Gard",
    template: "%s · Veyz",
  },
  description: siteConfig.description,
  keywords: [
    "automatisation agence immobilière",
    "automatisation IA immobilier",
    "assistant email agence immobilière",
    "audit automatisation immobilier",
    "automatisation immobilier Alès",
    "automatisation immobilier Gard",
    "gagner du temps agence immobilière",
    "studio automatisation Occitanie",
  ],
  authors: [{ name: "Veyz" }],
  creator: "Veyz",
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "Veyz — Automatisation sur-mesure pour agences immobilières",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Veyz — Automatisation sur-mesure pour agences immobilières",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F6F7FB",
  colorScheme: "light",
};

// JSON-LD : studio/agence de services (ProfessionalService, sous-type de
// LocalBusiness). Aucune donnée inventée — uniquement la zone desservie réelle,
// le nom et l'URL. Pas d'adresse ni de téléphone tant qu'ils ne sont pas réels.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteConfig.url}/#business`,
  name: "Veyz",
  url: siteConfig.url,
  logo: `${siteConfig.url}/apple-icon`,
  image: `${siteConfig.url}/opengraph-image`,
  description: siteConfig.description,
  slogan: siteConfig.baseline,
  priceRange: "Sur devis",
  knowsLanguage: "fr",
  areaServed: [
    { "@type": "City", name: siteConfig.area.city },
    { "@type": "AdministrativeArea", name: siteConfig.area.department },
    { "@type": "AdministrativeArea", name: siteConfig.area.region },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.area.city,
    addressRegion: siteConfig.area.region,
    addressCountry: "FR",
  },
  serviceType: "Automatisation et IA pour agences immobilières",
  audience: {
    "@type": "Audience",
    audienceType: "Agences immobilières",
  },
  makesOffer: {
    "@type": "Offer",
    name: "Audit automatisation gratuit",
    price: "0",
    priceCurrency: "EUR",
    description:
      "Audit gratuit des tâches chronophages d'une agence immobilière, sans engagement.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
