import Link from "next/link";
import { ArrowRight, Buildings } from "@phosphor-icons/react/dist/ssr";
import { ASSISTANT_EMAIL } from "@/lib/content";
import Reveal from "@/components/Reveal";

// SECTEUR PHARE en vitrine : l'immobilier, via l'assistant email. Présenté
// explicitement comme UN exemple parmi d'autres solutions possibles (devis
// automatiques, workflows…). Le sur-mesure reste la promesse.
export default function ExamplesPreview() {
  const ex = ASSISTANT_EMAIL;

  return (
    <section id="exemple" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Un exemple concret
          </span>
          <h2 className="mt-4 max-w-[26ch] text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl lg:text-5xl">
            Notre exemple phare : l&apos;assistant email immobilier.
          </h2>
          <p className="mt-5 max-w-[64ch] text-lg text-text-muted">
            Pour rendre les choses concrètes, prenons un cas parlant dans notre
            secteur vitrine, l&apos;immobilier. C&apos;est un exemple parmi
            d&apos;autres solutions possibles — devis automatiques, workflows,
            relances… La même méthode s&apos;applique à votre métier.
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-white">
            <div className="grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
              <div>
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line bg-mist">
                  <ex.icon
                    weight="fill"
                    className="h-7 w-7 text-accent"
                    aria-hidden
                  />
                </span>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-text">
                  {ex.title}
                </h3>
                <p className="mt-2 text-[15px] font-medium text-accent">
                  {ex.benefit}
                </p>
                <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-text-muted">
                  {ex.body}
                </p>

                <Link
                  href="#demo"
                  className="group mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-accent-deep"
                >
                  Explorer la démo interactive
                  <ArrowRight
                    weight="bold"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              {/* Cadrage : un exemple, pas la limite de l'offre */}
              <div className="rounded-2xl border border-line bg-mist p-6 sm:p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white">
                  <Buildings
                    weight="duotone"
                    className="h-5 w-5 text-accent"
                    aria-hidden
                  />
                </span>
                <p className="mt-5 text-lg font-medium leading-snug text-text">
                  Un exemple, pas une limite.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-text-muted">
                  Chaque PME a ses propres tâches chronophages. On conçoit
                  l&apos;outil sur-mesure qui répond au besoin réel, identifié
                  pendant l&apos;audit — quel que soit votre secteur. La liste
                  des possibles reste ouverte.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
