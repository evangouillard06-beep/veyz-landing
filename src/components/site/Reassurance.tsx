import {
  HandCoins,
  Handshake,
  ShieldCheck,
  Path,
} from "@phosphor-icons/react/dist/ssr";
import Reveal from "@/components/Reveal";

// Les 4 promesses de l'accompagnement Veyz. Aucune donnée inventée :
// ce sont des engagements de méthode, pas des statistiques.
const POINTS = [
  {
    icon: Handshake,
    title: "Audit gratuit, sans engagement",
    body: "On commence par être utile. L'audit ne coûte rien et ne vous engage à rien : vous repartez avec un plan clair, que vous avanciez avec nous ou non.",
  },
  {
    icon: HandCoins,
    title: "Du sur-mesure, adapté à vos moyens",
    body: "Pas de forfait imposé. On conçoit ce dont vous avez réellement besoin et on fixe le tarif ensemble, après l'audit, en fonction de vos moyens.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurisé et conforme RGPD",
    body: "Vos données et celles de vos clients sont traitées de façon sécurisée et conforme au RGPD, hébergées et surveillées par nos soins.",
  },
  {
    icon: Path,
    title: "Accompagnement de A à Z",
    body: "De l'audit à la maintenance : on conçoit, on installe, on forme votre équipe et on reste joignable. Un seul interlocuteur, qui connaît votre dossier.",
  },
];

export default function Reassurance() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Pourquoi Veyz
          </span>
          <h2 className="mt-4 max-w-[24ch] text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
            Automatiser, sans perdre le contrôle.
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="flex h-full gap-5 rounded-2xl border border-line bg-white p-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-mist">
                  <p.icon
                    weight="fill"
                    className="h-6 w-6 text-accent"
                    aria-hidden
                  />
                </span>
                <div>
                  <h3 className="text-lg font-medium text-text">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-text-muted">
                    {p.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
