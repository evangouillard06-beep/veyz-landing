import { ShieldCheck, Gift } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";
import AuroraBackground from "./AuroraBackground";
import HeroPreview from "./HeroPreview";
import CtaButton from "./CtaButton";

// Server Component : tout le contenu au-dessus de la ligne de flottaison est
// rendu côté serveur et visible immédiatement (aucune animation d'entrée pilotée
// par JS, donc LCP rapide). Le visuel produit (interactif) est chargé en différé.
export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pb-16 pt-28 md:pt-24"
    >
      <AuroraBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-shell grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
            L&apos;assistant qui ne laisse passer aucun mandat
          </span>

          <h1 className="mt-6 text-balance text-[clamp(2.1rem,8vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Répondez à vos leads immobiliers{" "}
            <span className="text-accent-soft">avant vos concurrents.</span>
          </h1>

          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-slate-400">
            Le premier qui répond décroche le mandat. Veyz lit vos emails (SeLoger,
            Leboncoin, contacts directs), repère les vendeurs et acheteurs sérieux
            et prépare votre réponse. Vous validez, vous envoyez.
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
            <CtaButton size="lg" className="w-full sm:w-auto" />
            <span className="inline-flex items-center justify-center gap-2 text-sm text-slate-500 sm:justify-start">
              <ShieldCheck weight="fill" className="h-4 w-4 shrink-0 text-accent-soft" />
              Rien n&apos;est envoyé sans votre validation.
            </span>
          </div>

          <div className="mt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm font-medium text-accent-soft">
              <Gift weight="fill" className="h-4 w-4" />
              {siteConfig.trial.short}
            </span>
          </div>
        </div>

        <HeroPreview />
      </div>
    </section>
  );
}
