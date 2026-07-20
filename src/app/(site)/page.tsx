import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import ProblemBrief from "@/components/home/ProblemBrief";
import MethodPreview from "@/components/home/MethodPreview";
import ExamplesPreview from "@/components/home/ExamplesPreview";
import Reassurance from "@/components/site/Reassurance";
import CtaBand from "@/components/site/CtaBand";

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

// Accueil = enchaînement de sections marketing (hero + problème + méthode +
// exemple + réassurance + CTA). Le châssis partagé (Header/Footer) est fourni
// par le layout du groupe (site).
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ProblemBrief />
      <MethodPreview />
      <ExamplesPreview />
      <Reassurance />
      <CtaBand />
    </>
  );
}
