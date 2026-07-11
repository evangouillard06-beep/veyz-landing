import {
  HandPalm,
  ShieldCheck,
  MapPin,
} from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";
import Reveal from "@/components/Reveal";

const POINTS = [
  {
    icon: HandPalm,
    title: "Vous gardez la main",
    body: "Rien ne s'exécute dans votre dos. Vous validez, vous décidez, et vous pouvez tout arrêter à tout moment. L'outil vous fait gagner du temps, il ne vous remplace pas.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurisé et conforme RGPD",
    body: "Vos données et celles de vos clients sont traitées de façon sécurisée et conforme au RGPD, hébergées et surveillées par nos soins.",
  },
  {
    icon: MapPin,
    title: "Un interlocuteur local",
    body: `Un studio indépendant, ancré à ${siteConfig.area.city} et dans le ${siteConfig.area.department}. Un seul interlocuteur, joignable, qui connaît votre dossier.`,
  },
];

export default function Reassurance() {
  return (
    <section className="relative border-y border-white/10 bg-ink-950/60 py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <Reveal>
          <h2 className="max-w-[24ch] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Automatiser, sans perdre le contrôle.
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="h-full">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-ink-800">
                  <p.icon weight="fill" className="h-6 w-6 text-accent-soft" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-medium text-white">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-400">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
