import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowLeft,
  ArrowUpRight,
} from "@phosphor-icons/react/dist/ssr";
import AuroraBackground from "@/components/AuroraBackground";
import HeroPreview from "@/components/HeroPreview";
import CtaButton from "@/components/CtaButton";
import Problem from "@/components/Problem";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import DemoSection from "@/components/DemoSection";
import Faq from "@/components/Faq";
import CtaBand from "@/components/site/CtaBand";

export const metadata: Metadata = {
  title: "Assistant email pour agence immobilière — exemple Veyz",
  description:
    "Exemple d'automatisation sur-mesure Veyz : un assistant email pour agence immobilière qui trie vos leads, prépare vos réponses et relance vos prospects. Vous validez, vous envoyez. Tableau de bord à explorer. Sécurisé et conforme RGPD. Audit gratuit à Alès et dans le Gard.",
  alternates: { canonical: "https://veyz.fr/exemples/assistant-email" },
  openGraph: {
    title: "Assistant email pour agence immobilière — exemple Veyz",
    description:
      "Trie, prépare vos réponses et relance vos prospects. Vous gardez la main : rien ne part sans vous.",
    url: "https://veyz.fr/exemples/assistant-email",
  },
};

export default function AssistantEmailPage() {
  return (
    <>
      {/* Hero dédié à l'exemple, avec aperçu produit réel. */}
      <section className="relative flex min-h-[88dvh] items-center overflow-hidden pb-16 pt-28 md:pt-24">
        <AuroraBackground />
        <div className="relative z-10 mx-auto grid w-full max-w-shell grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              <ArrowLeft
                weight="bold"
                className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
              />
              Accueil
            </Link>

            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
              Un exemple d&apos;automatisation sur-mesure
            </span>

            <h1 className="mt-5 text-balance text-[clamp(2.1rem,7vw,3.6rem)] font-semibold leading-[1.05] tracking-tight text-white">
              Répondez à vos leads{" "}
              <span className="text-accent-soft">avant vos concurrents.</span>
            </h1>

            <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-slate-400">
              Le premier qui répond décroche le mandat. Cet assistant lit vos
              emails (SeLoger, Leboncoin, contacts directs), repère les vendeurs
              et acheteurs sérieux et prépare votre réponse. Vous validez, vous
              envoyez.
            </p>

            <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <CtaButton size="lg" className="w-full sm:w-auto" />
              <span className="inline-flex items-center justify-center gap-2 text-sm text-slate-500 sm:justify-start">
                <ShieldCheck
                  weight="fill"
                  className="h-4 w-4 shrink-0 text-accent-soft"
                />
                Rien n&apos;est envoyé sans votre validation.
              </span>
            </div>
          </div>

          <HeroPreview />
        </div>
      </section>

      {/* Cadrage HAUT : ceci n'est qu'UN exemple, on conçoit le vôtre sur-mesure. */}
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-accent/20 bg-accent/[0.05] p-5 sm:flex-row sm:items-center">
          <p className="text-[15px] leading-relaxed text-slate-300">
            <span className="font-medium text-white">
              Un exemple concret de ce que nous créons pour une agence.
            </span>{" "}
            L&apos;assistant email ci-dessous n&apos;est qu&apos;une
            illustration : votre outil, lui, serait conçu pour vos tâches, vos
            portails et votre façon d&apos;écrire.
          </p>
          <Link
            href="/methode"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent-soft transition-colors hover:text-white"
          >
            Comment on procède
            <ArrowUpRight
              weight="bold"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      <Problem />
      <Stats />
      <Features />
      <HowItWorks />
      <DemoSection />
      <Faq />
      <CtaBand
        title="Votre agence a d'autres tâches chronophages ?"
        body="L'assistant email n'est qu'un exemple. Relances, annonces, appels, saisie… dites-nous ce qui vous prend du temps et on imagine l'automatisation adaptée. L'audit gratuit sert exactement à ça."
      />
    </>
  );
}
