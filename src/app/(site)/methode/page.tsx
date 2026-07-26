import type { Metadata } from "next";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { METHOD } from "@/lib/content";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/site/CtaBand";

export const metadata: Metadata = {
  title: "Notre méthode : audit, chiffrage, solutions IA, installation, suivi",
  description:
    "La méthode Veyz pour automatiser votre PME en 5 étapes : audit et interview découverte, chiffrage de ce que votre fonctionnement vous coûte, recommandation de solutions IA, installation et maintenance. Audit gratuit — consultant IA dans le Gard et en Occitanie.",
  alternates: { canonical: "https://veyz.fr/methode" },
  openGraph: {
    title: "La méthode Veyz — un accompagnement IA en 5 étapes",
    description:
      "Audit → Chiffrage des pertes → Solutions IA → Installation → Maintenance. Un accompagnement complet pour les PME.",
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
            <span className="text-accent">pas un logiciel de plus.</span>
          </>
        }
        subtitle="On ne vous vend pas un outil dans lequel vous débrouiller seul. Cinq étapes, de l'audit de vos tâches au chiffrage de ce qu'elles vous coûtent, jusqu'à l'installation, la prise en main par votre équipe et le suivi dans la durée."
      />

      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-shell px-4 sm:px-6">
          <div className="flex flex-col gap-6">
            {METHOD.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.04}>
                <article className="grid grid-cols-1 gap-8 rounded-3xl border border-line bg-white p-7 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.25)] sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line bg-mist">
                        <step.icon
                          weight="fill"
                          className="h-7 w-7 text-accent"
                          aria-hidden
                        />
                      </span>
                      <span className="font-mono text-2xl text-text-faint">
                        {step.n}
                      </span>
                    </div>
                    <h2 className="mt-6 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                      {step.title}
                    </h2>
                    <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-text-muted">
                      {step.short}
                    </p>
                  </div>

                  <ul className="flex flex-col justify-center gap-4">
                    {step.details.map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/25 bg-accent/[0.08]">
                          <Check
                            weight="bold"
                            className="h-3.5 w-3.5 text-accent"
                            aria-hidden
                          />
                        </span>
                        <span className="text-[15px] leading-relaxed text-text-muted">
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
            <p className="mx-auto mt-14 max-w-[64ch] text-center text-[15px] leading-relaxed text-text-muted">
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
