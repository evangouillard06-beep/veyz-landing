import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Reveal from "@/components/Reveal";
import ExamplesGrid from "@/components/site/ExamplesGrid";

export default function ExamplesPreview() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
            Quelques exemples
          </span>
          <h2 className="mt-4 max-w-[26ch] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ce qu&apos;on peut automatiser pour vous.
          </h2>
          <p className="mt-5 max-w-[62ch] text-lg text-slate-400">
            Chaque agence est différente : ces exemples ne sont pas une liste de
            produits, mais des points de départ. On part toujours de vos besoins
            réels, identifiés pendant l&apos;audit.
          </p>
        </Reveal>

        <div className="mt-14">
          <ExamplesGrid />
        </div>

        <Reveal>
          <div className="mt-8">
            <Link
              href="/exemples"
              className="group inline-flex items-center gap-2 text-sm font-medium text-accent-soft transition-colors hover:text-white"
            >
              Voir tous les exemples
              <ArrowRight
                weight="bold"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
