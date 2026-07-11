import type { ReactNode } from "react";
import CtaButton from "@/components/CtaButton";

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  cta?: boolean;
  children?: ReactNode;
};

// En-tête sobre des pages intérieures. Grille fine décorative très discrète,
// aucun halo coloré — cohérent avec la charte "SaaS retenu".
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  cta = true,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-8 pt-32 sm:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]"
      />
      <div className="relative mx-auto max-w-shell px-4 sm:px-6">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-6 max-w-[20ch] text-balance text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.06] tracking-tight text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-slate-400">
            {subtitle}
          </p>
        )}
        {cta && (
          <div className="mt-9">
            <CtaButton size="lg" />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
