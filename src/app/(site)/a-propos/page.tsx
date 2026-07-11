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
import CtaBand from "@/components/site/CtaBand";

export const metadata: Metadata = {
  title: "À propos — le studio d'automatisation Veyz",
  description:
    "Veyz est un studio indépendant basé à Alès, dans le Gard, qui aide les agences immobilières à récupérer le temps que l'administratif leur vole. Notre mission, notre approche, en toute honnêteté.",
  alternates: { canonical: "https://veyz.fr/a-propos" },
  openGraph: {
    title: "À propos de Veyz — studio d'automatisation pour l'immobilier",
    description:
      "Un studio indépendant à Alès, dans le Gard. Notre mission : rendre du temps aux professionnels de l'immobilier.",
    url: "https://veyz.fr/a-propos",
  },
};

const VALUES = [
  {
    icon: Clock,
    title: "Rendre du temps",
    body: "L'objectif n'est jamais la technique pour la technique. C'est de vous rendre des heures — pour le terrain, les mandats, vos clients.",
  },
  {
    icon: Handshake,
    title: "Honnêteté d'abord",
    body: "On débute, et on le dit. Pas de faux témoignages, pas de chiffres gonflés, pas de fausse équipe. Ce que vous lisez ici est vrai.",
  },
  {
    icon: MapPin,
    title: "Ancré localement",
    body: `Basé à ${siteConfig.area.city}, dans le ${siteConfig.area.department}. Un interlocuteur proche, qui répond et connaît votre dossier.`,
  },
  {
    icon: Compass,
    title: "Sur-mesure, pas en série",
    body: "Chaque agence travaille à sa façon. On conçoit des outils qui s'adaptent à vous, pas l'inverse.",
  },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={
          <>
            Un studio qui rend aux pros{" "}
            <span className="text-accent-soft">le temps qu&apos;on leur vole.</span>
          </>
        }
        subtitle="Veyz est un studio indépendant, né d'un constat simple : les agents immobiliers passent trop de temps sur des tâches répétitives, et pas assez sur ce qui fait leur métier."
      />

      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <div className="space-y-6 text-lg leading-relaxed text-slate-300">
              <p>
                Veyz est jeune, et c&apos;est assumé. Le projet part d&apos;une
                conviction : aujourd&apos;hui, une grande partie des tâches qui
                grignotent les journées d&apos;un agent immobilier peuvent être
                prises en charge par des outils bien conçus. Répondre aux mêmes
                demandes, relancer, ressaisir, rédiger des annonces — autant
                d&apos;heures qui ne servent ni à décrocher un mandat, ni à
                accompagner un client.
              </p>
              <p>
                L&apos;idée n&apos;est pas de vendre un logiciel de plus, encore
                un abonnement à gérer et une interface à apprendre. C&apos;est
                d&apos;accompagner chaque agence de bout en bout : comprendre où
                part le temps, concevoir l&apos;outil qui l&apos;économise,
                l&apos;installer, le maintenir, et former les personnes qui vont
                s&apos;en servir.
              </p>
              <p>
                Il n&apos;y a pas de faux clients ni de témoignages inventés sur
                ce site — pour l&apos;instant, il y a une méthode, des exemples
                concrets de ce qu&apos;on sait construire, et l&apos;envie
                d&apos;aider les premières agences à récupérer leur temps.
                L&apos;audit est gratuit précisément pour ça : commencer par
                être utile, sans rien vous demander.
              </p>
              <p className="text-slate-400">
                Ancré à {siteConfig.area.city} et dans le{" "}
                {siteConfig.area.department}, Veyz s&apos;adresse en priorité aux
                agences d&apos;Occitanie qui veulent alléger leur quotidien sans
                y perdre le contrôle.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative border-t border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-shell px-4 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Ce qui guide le travail
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="flex gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-800">
                    <v.icon
                      weight="fill"
                      className="h-6 w-6 text-accent-soft"
                      aria-hidden
                    />
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-white">{v.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate-400">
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
        body="Le plus simple pour commencer : un audit gratuit. On échange sur votre agence, on repère ce qui vous fait perdre du temps, et on voit si on peut vous aider."
      />
    </>
  );
}
