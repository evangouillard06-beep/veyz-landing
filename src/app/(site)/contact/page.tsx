import type { Metadata } from "next";
import {
  MagnifyingGlass,
  ChatCircleText,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";
import CallbackForm from "@/components/CallbackForm";
import BookingCard from "@/components/site/BookingCard";

export const metadata: Metadata = {
  title: "Contact — réservez votre audit automatisation gratuit",
  description:
    "Contactez Veyz pour un audit gratuit de vos tâches chronophages. Studio d'automatisation pour agences immobilières à Alès, dans le Gard et en Occitanie. Sans engagement.",
  alternates: { canonical: "https://veyz.fr/contact" },
  openGraph: {
    title: "Contact — Veyz, audit automatisation gratuit",
    description:
      "Réservez votre audit gratuit. Agences immobilières — Alès, Gard, Occitanie.",
    url: "https://veyz.fr/contact",
  },
};

const STEPS = [
  {
    icon: ChatCircleText,
    title: "On échange",
    body: "Un premier contact pour comprendre votre agence et vos tâches les plus lourdes.",
  },
  {
    icon: MagnifyingGlass,
    title: "On audite",
    body: "On repère ce qui peut être automatisé et ce que ça vous ferait gagner — sans engagement.",
  },
  {
    icon: ShieldCheck,
    title: "Vous décidez",
    body: "Vous repartez avec un plan clair. Vous avancez avec nous seulement si ça a du sens pour vous.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]"
        />
        <div className="relative mx-auto max-w-shell px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
              Audit gratuit
            </span>
            <h1 className="mt-6 max-w-[18ch] text-balance text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.06] tracking-tight text-white">
              Parlons de votre agence.
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-slate-400">
              Dites-nous simplement qui vous êtes et ce qui vous prend du temps.
              On revient vers vous rapidement pour convenir d&apos;un créneau
              d&apos;audit — gratuit et sans engagement.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            {/* Colonne gauche : déroulé + réservation */}
            <div className="flex flex-col gap-8">
              <ol className="flex flex-col gap-6">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-800">
                      <s.icon
                        weight="fill"
                        className="h-5 w-5 text-accent-soft"
                        aria-hidden
                      />
                    </span>
                    <div>
                      <h3 className="text-base font-medium text-white">
                        {i + 1}. {s.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-slate-400">
                        {s.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <BookingCard />

              <p className="text-sm leading-relaxed text-slate-500">
                Studio indépendant basé à {siteConfig.area.city},{" "}
                {siteConfig.area.department} — {siteConfig.area.region}. On
                accompagne les agences immobilières de la région.
              </p>
            </div>

            {/* Colonne droite : formulaire */}
            <div>
              <CallbackForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
