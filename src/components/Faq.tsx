"use client";

import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import Reveal from "./Reveal";

const FAQ = [
  {
    q: "L'IA va-t-elle décider ou écrire à ma place ?",
    a: "Non. Les outils qu'on met en place préparent le travail — un brouillon, un devis, une relance. Vous validez avant que ça parte. Vous gardez le contrôle de bout en bout.",
  },
  {
    q: "Est-ce que c'est réservé à un secteur en particulier ?",
    a: "Non. Veyz accompagne les PME de tous secteurs. L'immobilier est notre exemple phare, mais la méthode — audit, chiffrage, solutions IA — s'applique à votre métier.",
  },
  {
    q: "Combien ça coûte ?",
    a: "L'audit est gratuit. Le reste dépend de ce qu'on automatise et de vos moyens : on fixe le tarif ensemble, après l'audit, une fois qu'on sait ce qui vous fera vraiment gagner du temps. Pas de forfait imposé.",
  },
  {
    q: "Mes données sont-elles en sécurité ?",
    a: "Oui, traitées de façon sécurisée et conforme au RGPD, hébergées et surveillées par nos soins. Vous gardez la main.",
  },
  {
    q: "Est-ce compliqué à mettre en place ?",
    a: "Non. On s'occupe de l'installation et on branche l'outil à votre fonctionnement existant. Vous n'avez rien à installer, et on forme votre équipe.",
  },
];

function Item({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={index * 0.05}>
      <div className="border-b border-black/10">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-4 py-6 text-left"
        >
          <span className="text-lg font-medium text-text">{q}</span>
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-black/10 text-accent-soft transition-transform duration-200 motion-reduce:transition-none ${
              open ? "rotate-45" : ""
            }`}
          >
            <Plus className="h-4 w-4" />
          </span>
        </button>
        {/* Grille 0fr -> 1fr : anime la hauteur "auto" en CSS pur. */}
        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <p className="max-w-[68ch] pb-6 text-[15px] leading-relaxed text-slate-500">
              {a}
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                Questions fréquentes
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
                Vos objections, sans détour.
              </h2>
            </div>
          </Reveal>

          <div>
            {FAQ.map((item, i) => (
              <Item key={item.q} q={item.q} a={item.a} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
