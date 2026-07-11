import { ShieldCheck, MapPin } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";
import AuroraBackground from "@/components/AuroraBackground";
import CtaButton from "@/components/CtaButton";

// Hero d'accueil : positionnement "studio d'automatisation pour l'immobilier".
// Server Component, aucun JS d'animation au-dessus de la ligne de flottaison
// (LCP rapide). On vend le bénéfice (temps, mandats), pas la technique.
export default function HomeHero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92dvh] items-center overflow-hidden pb-16 pt-28 md:pt-24"
    >
      <AuroraBackground />

      <div className="relative z-10 mx-auto w-full max-w-shell px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
            <MapPin weight="fill" className="h-3.5 w-3.5" />
            Automatisation sur-mesure · Agences immobilières · {siteConfig.area.city}, {siteConfig.area.department}
          </span>

          <h1 className="mt-6 text-balance text-[clamp(2.1rem,7vw,3.9rem)] font-semibold leading-[1.05] tracking-tight text-white">
            Rendez à vos agents le temps que{" "}
            <span className="text-accent-soft">l&apos;administratif leur vole.</span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-slate-400">
            Veyz conçoit, pour votre agence, des outils qui prennent en charge
            vos tâches répétitives : répondre aux demandes, relancer les
            prospects, préparer vos annonces. On les crée sur-mesure, on les
            installe, on les maintient et on forme votre équipe.
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
            <CtaButton size="lg" className="w-full sm:w-auto" />
            <CtaButton
              variant="ghost"
              size="lg"
              href="/methode"
              label="Voir la méthode"
              className="w-full sm:w-auto"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck weight="fill" className="h-4 w-4 shrink-0 text-accent-soft" />
              Vous gardez le contrôle de bout en bout.
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck weight="fill" className="h-4 w-4 shrink-0 text-accent-soft" />
              Sécurisé et conforme RGPD.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
