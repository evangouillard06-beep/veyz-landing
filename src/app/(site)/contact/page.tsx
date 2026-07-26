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
  title: "Contact — réservez votre audit IA gratuit",
  description:
    "Contactez Veyz pour un audit gratuit de vos tâches chronophages. Consultant IA pour PME dans le Gard et en Occitanie. Sans engagement.",
  alternates: { canonical: "https://veyz.fr/contact" },
  openGraph: {
    title: "Contact — Veyz, audit IA gratuit pour PME",
    description:
      "Réservez votre audit gratuit. PME — Gard, Occitanie.",
    url: "https://veyz.fr/contact",
  },
};

const STEPS = [
  {
    icon: ChatCircleText,
    title: "On échange",
    body: "Un premier contact pour comprendre votre activité et vos tâches les plus lourdes.",
  },
  {
    icon: MagnifyingGlass,
    title: "On audite et on chiffre",
    body: "On repère ce qui peut être automatisé et on chiffre ce que ça vous ferait gagner — sans engagement.",
  },
  {
    icon: ShieldCheck,
    title: "Vous décidez",
    body: "Vous repartez avec un plan clair. Vous avancez avec Veyz seulement si ça a du sens pour vous.",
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
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-mist px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-accent">
              Audit gratuit
            </span>
            <h1 className="mt-6 max-w-[18ch] text-balance text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.06] tracking-tight text-text">
              Parlons de votre PME.
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-text-muted">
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
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-mist">
                      <s.icon
                        weight="fill"
                        className="h-5 w-5 text-accent"
                        aria-hidden
                      />
                    </span>
                    <div>
                      <h3 className="text-base font-medium text-text">
                        {i + 1}. {s.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-text-muted">
                        {s.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <BookingCard />

              <p className="text-sm leading-relaxed text-text-muted">
                {siteConfig.founder.signature}. Basé dans le{" "}
                {siteConfig.area.department} — {siteConfig.area.region}. On
                accompagne les PME de la région.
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
