import type { Metadata } from "next";
import { Info } from "@phosphor-icons/react/dist/ssr";
import PageHero from "@/components/site/PageHero";
import ExamplesGrid from "@/components/site/ExamplesGrid";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/site/CtaBand";

export const metadata: Metadata = {
  title: "Exemples d'automatisations pour agences immobilières",
  description:
    "Des exemples concrets d'automatisations pour agences immobilières : assistant email, standard téléphonique à voix humaine, relances et suivi, contenu et annonces. Liste non exhaustive, tout est fait sur-mesure.",
  alternates: { canonical: "https://veyz.fr/exemples" },
  openGraph: {
    title: "Exemples d'automatisations — Veyz pour l'immobilier",
    description:
      "Assistant email, standard téléphonique, relances, annonces… des points de départ, adaptés à votre agence.",
    url: "https://veyz.fr/exemples",
  },
};

export default function ExemplesPage() {
  return (
    <>
      <PageHero
        eyebrow="Exemples"
        title={
          <>
            Ce qu&apos;on peut{" "}
            <span className="text-accent-soft">automatiser pour vous.</span>
          </>
        }
        subtitle="Voici quelques automatisations parmi les plus utiles pour une agence immobilière. Ce ne sont pas des produits sur étagère : chacune est conçue et ajustée pour votre façon de travailler."
      />

      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-shell px-4 sm:px-6">
          <ExamplesGrid />

          <Reveal>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-ink-900/50 p-5">
              <Info
                weight="fill"
                className="mt-0.5 h-5 w-5 shrink-0 text-accent-soft"
                aria-hidden
              />
              <p className="text-[15px] leading-relaxed text-slate-400">
                Cette liste n&apos;est pas exhaustive. Si une tâche vous prend du
                temps chaque semaine, il y a de bonnes chances qu&apos;on puisse
                l&apos;automatiser — on en parle pendant l&apos;audit.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
