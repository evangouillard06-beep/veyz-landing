import {
  EnvelopeOpen,
  PhoneSlash,
  ArrowsClockwise,
  Files,
} from "@phosphor-icons/react/dist/ssr";
import Reveal from "@/components/Reveal";

const PAINS = [
  {
    icon: EnvelopeOpen,
    title: "Répondre aux mêmes demandes",
    body: "Estimations, disponibilités, renseignements : les mêmes emails, tous les jours, à traiter un par un.",
  },
  {
    icon: PhoneSlash,
    title: "Rappeler sans jamais oublier",
    body: "Entre deux visites, un appel manqué, c'est un mandat qui part chez le confrère.",
  },
  {
    icon: ArrowsClockwise,
    title: "Relancer chaque prospect",
    body: "Les relances passent toujours après le reste — et les contacts se refroidissent en silence.",
  },
  {
    icon: Files,
    title: "Rédiger et republier",
    body: "Annonces, descriptions, messages types : du temps sur du texte, pas sur le terrain.",
  },
];

export default function ProblemBrief() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
            Le vrai problème
          </span>
          <h2 className="mt-4 max-w-[24ch] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Votre métier, c&apos;est le terrain. Pas la répétition.
          </h2>
          <p className="mt-5 max-w-[62ch] text-lg text-slate-400">
            Un agent immobilier passe une grande partie de sa semaine sur des
            tâches sans valeur ajoutée. Chaque heure passée à répondre, relancer
            ou ressaisir est une heure de moins sur un mandat, une estimation,
            une visite.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {PAINS.map((pain, i) => (
            <Reveal key={pain.title} delay={i * 0.06}>
              <div className="h-full bg-ink-950 p-7">
                <pain.icon
                  weight="duotone"
                  className="h-8 w-8 text-accent-soft"
                  aria-hidden
                />
                <h3 className="mt-5 text-lg font-medium text-white">
                  {pain.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-400">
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
