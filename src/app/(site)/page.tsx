import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import ProblemBrief from "@/components/home/ProblemBrief";
import MethodPreview from "@/components/home/MethodPreview";
import ExamplesPreview from "@/components/home/ExamplesPreview";
import Reassurance from "@/components/site/Reassurance";
import CtaBand from "@/components/site/CtaBand";

export const metadata: Metadata = {
  title: "Automatisation pour agence immobilière — Alès, Gard | Veyz",
  description:
    "Veyz conçoit des automatisations sur-mesure pour les agences immobilières : emails, relances, annonces, standard téléphonique. Audit, création, hébergement, formation. Audit gratuit à Alès et dans le Gard.",
  alternates: { canonical: "https://veyz.fr" },
  openGraph: {
    title: "Veyz — Automatisation sur-mesure pour agences immobilières",
    description:
      "On enlève à votre agence les tâches récurrentes et chronophages. Audit gratuit — Alès, Gard, Occitanie.",
    url: "https://veyz.fr",
  },
};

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
