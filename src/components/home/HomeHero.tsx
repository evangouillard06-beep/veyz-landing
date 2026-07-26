import { ShieldCheck, MapPin } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";
import AuroraBackground from "@/components/AuroraBackground";
import CtaButton from "@/components/CtaButton";
import FounderPhoto from "@/components/FounderPhoto";

// Hero d'accueil : en 10 secondes, on doit comprendre QUI, QUOI, POUR QUOI et
// COMMENT contacter. Titre + sous-titre + un seul CTA. Photo du fondateur
// (placeholder) + nom à droite. Server Component, aucun JS au-dessus de la
// ligne de flottaison (LCP rapide, pas de layout shift).
export default function HomeHero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[90dvh] items-center overflow-hidden pb-16 pt-28 md:pt-24"
    >
      <AuroraBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-shell grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-mist px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-accent">
            <MapPin weight="fill" className="h-3.5 w-3.5" />
            Consultant IA pour PME · {siteConfig.area.department},{" "}
            {siteConfig.area.region}
          </span>

          <h1 className="mt-6 text-balance text-[clamp(2.2rem,7vw,3.9rem)] font-semibold leading-[1.04] tracking-tight text-text">
            L&apos;IA qui vous fait gagner{" "}
            <span className="text-accent">du temps et de l&apos;argent.</span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-text-muted">
            Veyz automatise les tâches qui font perdre du temps et de l&apos;argent
            à votre PME. On audite votre fonctionnement, on chiffre ce qu&apos;il
            vous coûte, puis on installe les solutions IA adaptées — assistant
            email, devis automatiques, workflows. Vous gagnez du temps, de
            l&apos;argent et de l&apos;énergie.
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
            <CtaButton size="lg" className="w-full sm:w-auto" />
            <span className="inline-flex items-center justify-center gap-2 text-sm text-text-muted sm:justify-start">
              <ShieldCheck
                weight="fill"
                className="h-4 w-4 shrink-0 text-accent"
              />
              Gratuit, sans engagement.
            </span>
          </div>
        </div>

        {/* Fondateur : cadre photo (placeholder) + signature */}
        <div className="mx-auto w-full max-w-[300px] lg:max-w-none">
          <FounderPhoto />
          <div className="mt-4 flex items-baseline justify-between gap-3">
            <div>
              <p className="text-base font-semibold text-text">
                {siteConfig.founder.name}
              </p>
              <p className="text-sm text-text-muted">
                Fondateur · {siteConfig.founder.role}
              </p>
            </div>
            <span className="text-lg font-semibold tracking-tight text-accent">
              Veyz
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
