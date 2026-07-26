import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { siteConfig } from "@/lib/config";
import "./globals.css";

// Typographie : Inter (next/font, self-hosted, sans layout shift).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Veyz — Consultant IA pour PME | Automatisation, Gard & Occitanie",
    template: "%s · Veyz",
  },
  description: siteConfig.description,
  keywords: [
    "consultant IA Gard",
    "automatisation PME Gard",
    "audit IA entreprise Gard",
    "consultant intelligence artificielle Occitanie",
    "automatisation entreprise Alès Nîmes",
    "assistant email",
    "devis automatiques IA",
    "workflows n8n PME",
    "gagner du temps entreprise IA",
  ],
  authors: [{ name: siteConfig.founder.name }],
  creator: siteConfig.founder.name,
  publisher: siteConfig.name,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Veyz — Consultant IA pour PME | Automatisation, Gard & Occitanie",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Veyz — Consultant IA pour PME",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

// JSON-LD : service professionnel local (ProfessionalService, sous-type de
// LocalBusiness) + fondateur. Aucune donnée inventée — uniquement la zone
// desservie réelle, le nom, l'URL et le fondateur. Pas d'adresse ni de
// téléphone tant qu'ils ne sont pas réels.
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
  founder: {
    "@type": "Person",
    name: siteConfig.founder.name,
    jobTitle: siteConfig.founder.role,
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: siteConfig.area.department },
    { "@type": "AdministrativeArea", name: siteConfig.area.region },
  ],
  address: {
    "@type": "PostalAddress",
    addressRegion: siteConfig.area.region,
    addressCountry: "FR",
  },
  serviceType: "Conseil et automatisation par l'intelligence artificielle pour PME",
  makesOffer: {
    "@type": "Offer",
    name: "Audit IA gratuit",
    price: "0",
    priceCurrency: "EUR",
    description:
      "Audit gratuit et sans engagement des tâches chronophages d'une PME, avec chiffrage de ce qu'elles coûtent.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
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
