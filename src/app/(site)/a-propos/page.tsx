import type { Metadata } from "next";
import {
  Clock,
  Handshake,
  MapPin,
  Compass,
} from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/Reveal";
import FounderPhoto from "@/components/FounderPhoto";
import CtaBand from "@/components/site/CtaBand";

export const metadata: Metadata = {
  title: "À propos — Evan Gouillard, consultant IA pour PME",
  description:
    "Veyz est fondé par Evan Gouillard, consultant IA basé dans le Gard. Sa mission : rendre l'IA simple et utile aux PME, en toute honnêteté. Il lance son activité — voici son approche.",
  alternates: { canonical: "https://veyz.fr/a-propos" },
  openGraph: {
    title: "À propos de Veyz — Evan Gouillard, consultant IA pour PME",
    description:
      "Un consultant IA indépendant dans le Gard. Sa mission : rendre l'IA simple et utile aux PME.",
    url: "https://veyz.fr/a-propos",
  },
};

const VALUES = [
  {
    icon: Clock,
    title: "Rendre du temps",
    body: "L'objectif n'est jamais la technique pour la technique. C'est de vous rendre des heures — pour votre métier, vos clients, ce qui compte vraiment.",
  },
  {
    icon: Handshake,
    title: "Honnêteté d'abord",
    body: "Je débute, et je le dis. Pas de faux témoignages, pas de chiffres gonflés, pas de fausse équipe. Ce que vous lisez ici est vrai.",
  },
  {
    icon: MapPin,
    title: "Ancré localement",
    body: `Basé dans le ${siteConfig.area.department}, en ${siteConfig.area.region}. Un interlocuteur proche, qui répond et connaît votre dossier.`,
  },
  {
    icon: Compass,
    title: "Sur-mesure, pas en série",
    body: "Chaque PME travaille à sa façon. Je conçois des outils qui s'adaptent à vous, pas l'inverse.",
  },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={
          <>
            Rendre l&apos;IA simple et utile{" "}
            <span className="text-accent">aux PME.</span>
          </>
        }
        subtitle="Veyz, c'est Evan Gouillard : un consultant IA indépendant, parti d'un constat simple — les PME perdent un temps précieux sur des tâches répétitives, alors que l'IA bien utilisée peut le leur rendre."
        cta={false}
      />

      <section className="relative pb-8 pt-6 sm:pt-10">
        <div className="mx-auto max-w-shell px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <Reveal>
              <div className="mx-auto w-full max-w-[300px] lg:sticky lg:top-28 lg:max-w-none">
                <FounderPhoto />
                <div className="mt-4">
                  <p className="text-base font-semibold text-text">
                    {siteConfig.founder.name}
                  </p>
                  <p className="text-sm text-text-muted">
                    Fondateur de Veyz · {siteConfig.founder.role}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="space-y-6 text-lg leading-relaxed text-text-muted">
                <p>
                  Veyz est jeune, et c&apos;est assumé. Le projet part d&apos;une
                  conviction : aujourd&apos;hui, une grande partie des tâches qui
                  grignotent les journées d&apos;une PME peuvent être prises en
                  charge par des outils IA bien conçus. Répondre aux mêmes
                  demandes, établir des devis, relancer, ressaisir — autant
                  d&apos;heures qui ne servent ni à développer l&apos;activité,
                  ni à s&apos;occuper des clients.
                </p>
                <p>
                  L&apos;idée n&apos;est pas de vous vendre un logiciel de plus,
                  encore un abonnement à gérer et une interface à apprendre.
                  C&apos;est de vous accompagner de bout en bout : comprendre où
                  part votre temps, chiffrer ce qu&apos;il vous coûte, concevoir
                  l&apos;outil qui l&apos;économise, l&apos;installer, le
                  maintenir, et former les personnes qui vont s&apos;en servir.
                </p>
                <p>
                  Je travaille avec les PME de tous secteurs. L&apos;immobilier
                  est mon secteur vitrine — l&apos;assistant email en est un bon
                  exemple — mais la même méthode s&apos;applique au commerce, aux
                  services, à l&apos;artisanat. Il n&apos;y a pas de faux clients
                  ni de témoignages inventés sur ce site : pour l&apos;instant,
                  il y a une méthode, des exemples concrets, et l&apos;envie
                  d&apos;aider les premières PME à récupérer leur temps.
                </p>
                <p className="text-text-faint">
                  Ancré dans le {siteConfig.area.department} et en{" "}
                  {siteConfig.area.region}, je m&apos;adresse en priorité aux PME
                  de la région qui veulent alléger leur quotidien sans y perdre
                  le contrôle. L&apos;audit est gratuit précisément pour ça :
                  commencer par être utile, sans rien vous demander.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative mt-8 border-t border-line bg-mist py-16 sm:py-20">
        <div className="mx-auto max-w-shell px-4 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
              Ce qui guide le travail
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="flex gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-white">
                    <v.icon
                      weight="fill"
                      className="h-6 w-6 text-accent"
                      aria-hidden
                    />
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-text">{v.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-text-muted">
                      {v.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Faisons connaissance."
        body="Le plus simple pour commencer : un audit gratuit. On échange sur votre activité, on repère ce qui vous fait perdre du temps, et on voit si je peux vous aider."
      />
    </>
  );
}
