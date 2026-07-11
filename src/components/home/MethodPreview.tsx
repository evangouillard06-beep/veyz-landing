import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { METHOD } from "@/lib/content";
import Reveal from "@/components/Reveal";

// Aperçu compact des 4 étapes. Le détail vit sur /methode.
export default function MethodPreview() {
  return (
    <section className="relative border-y border-white/10 bg-ink-950/60 py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent-soft">
                Un accompagnement, pas un logiciel
              </span>
              <h2 className="mt-4 max-w-[22ch] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Quatre étapes, du premier échange au quotidien.
              </h2>
            </div>
            <Link
              href="/methode"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent-soft transition-colors hover:text-white"
            >
              Voir la méthode en détail
              <ArrowRight
                weight="bold"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METHOD.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08}>
              <li className="h-full rounded-2xl border border-white/10 bg-ink-900/50 p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-ink-800">
                    <step.icon
                      weight="fill"
                      className="h-5 w-5 text-accent-soft"
                      aria-hidden
                    />
                  </span>
                  <span className="font-mono text-sm text-slate-600">
                    {step.n}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-medium text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-400">
                  {step.short}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
