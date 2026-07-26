import {
  EnvelopeOpen,
  ClockCountdown,
  ArrowsClockwise,
  Receipt,
} from "@phosphor-icons/react/dist/ssr";
import Reveal from "@/components/Reveal";

// Le problème, côté PME généraliste : on perd du temps et de l'argent sur des
// tâches répétitives, souvent sans même le mesurer.
const PAINS = [
  {
    icon: EnvelopeOpen,
    title: "Les mêmes emails, tous les jours",
    body: "Répondre aux mêmes demandes, trier, transférer : des heures avalées par la boîte de réception.",
  },
  {
    icon: Receipt,
    title: "Devis et documents à la main",
    body: "Ressaisir, mettre en forme, renvoyer. Du temps passé sur de l'administratif, pas sur votre métier.",
  },
  {
    icon: ArrowsClockwise,
    title: "Des relances qui passent après",
    body: "Un client sans nouvelle se refroidit. Les relances manuelles arrivent toujours en dernier.",
  },
  {
    icon: ClockCountdown,
    title: "Un coût que personne ne mesure",
    body: "Ces heures ne sont sur aucune facture — mais elles vous coûtent, chaque semaine, en argent et en énergie.",
  },
];

export default function ProblemBrief() {
  return (
    <section className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Le vrai problème
          </span>
          <h2 className="mt-4 max-w-[24ch] text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl lg:text-5xl">
            Votre PME perd du temps et de l&apos;argent — sans le mesurer.
          </h2>
          <p className="mt-5 max-w-[64ch] text-lg text-text-muted">
            Chaque semaine, une part de vos journées part dans des tâches
            répétitives sans valeur ajoutée : emails, devis, relances, saisie.
            Elles n&apos;apparaissent nulle part dans vos comptes, et pourtant
            elles vous coûtent — du temps, de l&apos;argent, de l&apos;énergie.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PAINS.map((pain, i) => (
            <Reveal key={pain.title} delay={i * 0.06}>
              <div className="h-full bg-white p-7">
                <pain.icon
                  weight="duotone"
                  className="h-8 w-8 text-accent"
                  aria-hidden
                />
                <h3 className="mt-5 text-lg font-medium text-text">
                  {pain.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-text-muted">
                  {pain.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
