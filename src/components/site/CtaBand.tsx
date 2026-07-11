import { SealCheck } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";
import Reveal from "@/components/Reveal";
import CtaButton from "@/components/CtaButton";

type CtaBandProps = {
  title?: string;
  body?: string;
};

// Bande de clôture réutilisée en bas des pages. Pas de formulaire ici :
// le formulaire et la réservation vivent sur /contact (cible du CTA).
export default function CtaBand({
  title = "Commençons par un audit gratuit.",
  body = "On analyse ensemble vos tâches les plus chronophages et on vous dit, sans engagement, ce qui peut être automatisé — et ce que ça vous ferait gagner.",
}: CtaBandProps) {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-accent/20 px-6 py-14 text-center sm:px-10 sm:py-16">
            <div
              aria-hidden
              className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mx-auto mt-5 max-w-[52ch] text-lg text-slate-300">
                {body}
              </p>
              <div className="mt-9 flex flex-col items-center gap-4">
                <CtaButton size="lg" />
                <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                  <SealCheck
                    weight="fill"
                    className="h-4 w-4 shrink-0 text-accent-soft"
                    aria-hidden
                  />
                  {siteConfig.reassurance.control}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
