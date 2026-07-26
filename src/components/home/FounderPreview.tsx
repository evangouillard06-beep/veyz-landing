import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";
import Reveal from "@/components/Reveal";
import FounderPhoto from "@/components/FounderPhoto";

// « Qui je suis » — Evan Gouillard. Texte honnête : il lance son activité,
// sa mission est de rendre l'IA simple et utile aux PME. Aucun chiffre inventé.
export default function FounderPreview() {
  return (
    <section id="fondateur" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-shell grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div className="mx-auto w-full max-w-[300px] lg:max-w-none">
            <FounderPhoto />
            <p className="mt-4 text-center text-sm text-text-muted lg:text-left">
              <span className="font-semibold text-text">
                {siteConfig.founder.name}
              </span>{" "}
              — {siteConfig.founder.role}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
              Qui je suis
            </span>
            <h2 className="mt-4 max-w-[20ch] text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
              Rendre l&apos;IA simple et utile aux PME.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-text-muted">
              <p>
                Je m&apos;appelle {siteConfig.founder.name}, et je lance Veyz. Ma
                conviction : aujourd&apos;hui, beaucoup de tâches qui grignotent
                les journées d&apos;une PME peuvent être prises en charge par des
                outils IA bien conçus. Encore faut-il choisir les bons, et les
                installer sans complexité.
              </p>
              <p>
                Mon rôle n&apos;est pas de vous vendre un logiciel de plus. C&apos;est
                de comprendre où part votre temps, de chiffrer ce qu&apos;il vous
                coûte, puis de mettre en place les automatisations qui vous en
                rendent — et de rester là ensuite.
              </p>
            </div>
            <Link
              href="/a-propos"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-deep"
            >
              En savoir plus sur Veyz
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
