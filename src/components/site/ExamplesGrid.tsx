import Link from "next/link";
import { ArrowRight, Tag } from "@phosphor-icons/react/dist/ssr";
import { EXAMPLES, type Example } from "@/lib/content";
import Reveal from "@/components/Reveal";

function Card({ ex }: { ex: Example }) {
  const inner = (
    <>
      <div className="flex items-start justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-ink-800">
          <ex.icon weight="duotone" className="h-6 w-6 text-accent-soft" aria-hidden />
        </span>
        {ex.slug ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-accent/25 bg-accent/[0.06] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-accent-soft">
            Page dédiée
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-slate-600">
            <Tag className="h-3 w-3" />
            Exemple
          </span>
        )}
      </div>
      <h3 className="mt-5 text-xl font-medium text-white">{ex.title}</h3>
      <p className="mt-2 text-[15px] font-medium text-accent-soft">{ex.benefit}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-slate-400">{ex.body}</p>
      {ex.slug && (
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors group-hover:text-accent-soft">
          Voir en détail
          <ArrowRight
            weight="bold"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          />
        </span>
      )}
    </>
  );

  const base =
    "group flex h-full flex-col rounded-2xl border border-white/10 bg-ink-900/50 p-7 transition-colors";

  return ex.slug ? (
    <Link href={`/exemples/${ex.slug}`} className={`${base} hover:border-accent/30`}>
      {inner}
    </Link>
  ) : (
    <div className={base}>{inner}</div>
  );
}

export default function ExamplesGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {EXAMPLES.map((ex, i) => (
        <Reveal key={ex.title} delay={i * 0.06} className="h-full">
          <Card ex={ex} />
        </Reveal>
      ))}
    </div>
  );
}
