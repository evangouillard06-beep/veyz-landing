import Link from "next/link";
import { ArrowRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { ASSISTANT_EMAIL } from "@/lib/content";
import Reveal from "@/components/Reveal";

// Accueil : UN SEUL exemple mis en avant (l'assistant email), présenté
// explicitement comme une illustration parmi une infinité d'automatisations
// possibles. Pas de grille de plusieurs cas — le sur-mesure reste la promesse.
export default function ExamplesPreview() {
  const ex = ASSISTANT_EMAIL;

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
            Un exemple concret
          </span>
          <h2 className="mt-4 max-w-[26ch] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Voici l&apos;un des outils qu&apos;on crée pour une agence.
          </h2>
          <p className="mt-5 max-w-[62ch] text-lg text-slate-400">
            Pour rendre les choses concrètes, prenons un cas parlant :
            l&apos;assistant email. Il vous est présenté en détail, avec son
            tableau de bord à explorer. Ce n&apos;est qu&apos;un exemple — votre
            outil, lui, serait pensé pour vos tâches à vous.
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-ink-900/50">
            <div className="grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
              <div>
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-ink-800">
                  <ex.icon
                    weight="fill"
                    className="h-7 w-7 text-accent-soft"
                    aria-hidden
                  />
                </span>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white">
                  {ex.title}
                </h3>
                <p className="mt-2 text-[15px] font-medium text-accent-soft">
                  {ex.benefit}
                </p>
                <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-slate-400">
                  {ex.body}
                </p>

                <Link
                  href={`/exemples/${ex.slug}`}
                  className="group mt-7 inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-[15px] font-semibold text-ink-950 transition-[filter] hover:brightness-110"
                >
                  Découvrir l&apos;assistant email
                  <ArrowRight
                    weight="bold"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              {/* Rappel de cadrage : un exemple, pas la limite de l'offre */}
              <div className="rounded-2xl border border-accent/20 bg-accent/[0.05] p-6 sm:p-7">
                <p className="text-lg font-medium leading-snug text-white">
                  L&apos;assistant email n&apos;est qu&apos;un exemple.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                  Chaque agence a ses propres tâches chronophages — relances,
                  annonces, appels, saisie… On conçoit l&apos;outil sur-mesure
                  qui répond au besoin réel, identifié pendant l&apos;audit. La
                  liste des possibles reste ouverte.
                </p>
                <p className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400">
                  <ShieldCheck
                    weight="fill"
                    className="h-4 w-4 shrink-0 text-accent-soft"
                  />
                  Un seul exemple présenté, une infinité d&apos;outils possibles.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
