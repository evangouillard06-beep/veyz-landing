import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import ProblemBrief from "@/components/home/ProblemBrief";
import MethodPreview from "@/components/home/MethodPreview";
import ExamplesPreview from "@/components/home/ExamplesPreview";
import DemoSection from "@/components/DemoSection";
import FounderPreview from "@/components/home/FounderPreview";
import Reassurance from "@/components/site/Reassurance";
import Faq from "@/components/Faq";
import CtaBand from "@/components/site/CtaBand";

export const metadata: Metadata = {
  title: "Consultant IA pour PME — automatisation | Gard & Occitanie",
  description:
    "Veyz, consultant IA pour PME fondé par Evan Gouillard. On audite votre fonctionnement, on chiffre ce qu'il vous coûte et on installe les solutions IA adaptées : assistant email, devis automatiques, workflows. Gagnez du temps, de l'argent et de l'énergie. Audit gratuit — Gard, Occitanie.",
  alternates: { canonical: "https://veyz.fr" },
  openGraph: {
    title: "Veyz — Consultant IA pour PME | Automatisation, Gard & Occitanie",
    description:
      "On repère ce qui vous coûte du temps et de l'argent, puis on installe les solutions IA adaptées. Audit gratuit, sans engagement — Gard, Occitanie.",
    url: "https://veyz.fr",
  },
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero — QUI / QUOI / POUR QUOI / CONTACT en 10 s + fondateur */}
      <HomeHero />
      {/* 2. Le problème — les PME perdent temps/argent sans le mesurer */}
      <ProblemBrief />
      {/* 3. La méthode — 5 étapes numérotées */}
      <MethodPreview />
      {/* 4. Un exemple concret — assistant email (secteur phare immobilier) */}
      <ExamplesPreview />
      {/* 4b. Démo interactive du dashboard de l'exemple */}
      <DemoSection />
      {/* 5. Qui je suis — Evan Gouillard */}
      <FounderPreview />
      {/* 6. Réassurance — les 4 promesses */}
      <Reassurance />
      {/* FAQ */}
      <Faq />
      {/* 7. CTA final + contact */}
      <CtaBand
        title="Et si on regardait ce que l'IA peut vous faire gagner ?"
        body="L'audit est gratuit et sans engagement. On analyse ensemble vos tâches les plus chronophages, on chiffre ce qu'elles vous coûtent, et on vous dit ce qui peut être automatisé."
      />
    </>
  );
}
