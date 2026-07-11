import type { Metadata } from "next";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { METHOD } from "@/lib/content";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/site/CtaBand";

export const metadata: Metadata = {
  title: "Notre méthode : audit, création, hébergement, formation",
  description:
    "La méthode Veyz pour automatiser votre agence immobilière : audit de vos tâches chronophages, création sur-mesure, hébergement et maintenance, formation de votre équipe. Audit gratuit à Alès et dans le Gard.",
  alternates: { canonical: "https://veyz.fr/methode" },
  openGraph: {
    title: "La méthode Veyz — un accompagnement en 4 étapes",
    description:
      "Audit → Création sur-mesure → Hébergement → Formation. Un accompagnement complet pour les agences immobilières.",
    url: "https://veyz.fr/methode",
  },
};

export default function MethodePage() {
  return (
    <>
      <PageHero
        eyebrow="La méthode"
        title={
          <>
            Un accompagnement complet,{" "}
            <span className="text-accent-soft">pas un logiciel de plus.</span>
          </>
        }
        subtitle="On ne vous vend pas un outil dans lequel vous débrouiller seul. On vous accompagne de l'analyse de vos tâches jusqu'à la prise en main par votre équipe — et on reste là ensuite."
      />

      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-shell px-4 sm:px-6">
          <div className="flex flex-col gap-6">
            {METHOD.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.04}>
                <article className="grid grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-ink-900/50 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-ink-800">
                        <step.icon
                          weight="fill"
                          className="h-7 w-7 text-accent-soft"
                          aria-hidden
                        />
                      </span>
                      <span className="font-mono text-2xl text-slate-700">
                        {step.n}
                      </span>
                    </div>
                    <h2 className="mt-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {step.title}
                    </h2>
                    <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-slate-400">
                      {step.short}
                    </p>
                  </div>

                  <ul className="flex flex-col justify-center gap-4">
                    {step.details.map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/25 bg-accent/[0.08]">
                          <Check
                            weight="bold"
                            className="h-3.5 w-3.5 text-accent-soft"
                            aria-hidden
                          />
                        </span>
                        <span className="text-[15px] leading-relaxed text-slate-300">
                          {d}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mx-auto mt-14 max-w-[64ch] text-center text-[15px] leading-relaxed text-slate-500">
              Le tarif ? Il dépend de ce qu&apos;on automatise et de vos moyens.
              On le fixe ensemble, après l&apos;audit, une fois qu&apos;on sait
              précisément ce qui vous fera gagner du temps. Pas de forfait
              imposé, pas de surprise.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="La première étape est gratuite."
        body="L'audit ne vous engage à rien. On regarde vos tâches, on vous dit ce qui peut être automatisé, et vous décidez ensuite."
      />
    </>
  );
}
