import type { Metadata } from "next";
import VideoHero from "@/components/home/VideoHero";

export const metadata: Metadata = {
  title: "Agence IA sur-mesure pour agence immobilière — Alès, Gard | Veyz",
  description:
    "Veyz est une agence IA sur-mesure pour les agences immobilières : on automatise vos tâches répétitives (emails, relances, annonces, rendez-vous). Audit, création, hébergement, formation. Audit gratuit à Alès et dans le Gard.",
  alternates: { canonical: "https://veyz.fr" },
  openGraph: {
    title: "Veyz — Agence IA sur-mesure pour agences immobilières",
    description:
      "Une agence IA sur-mesure, taillée pour la vôtre. Audit gratuit — Alès, Gard, Occitanie.",
    url: "https://veyz.fr",
  },
};

// Accueil = splash plein écran unique (voir VideoHero). Les sections marketing
// détaillées vivent sur les pages dédiées (méthode, exemples, à propos, contact).
export default function HomePage() {
  return <VideoHero />;
}
