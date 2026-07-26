"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

// Lazy-mount : le dashboard (lourd, interactif) n'est monté que lorsque la
// section approche du viewport. Chunk séparé via next/dynamic (ssr: false),
// montage déclenché par IntersectionObserver. Hauteur réservée -> pas de CLS.
const ExampleDashboard = dynamic(() => import("./ExampleDashboard"), {
  ssr: false,
});

export default function DemoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="demo" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-4 sm:px-6">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-mist px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Démo interactive
          </span>
          <h2 className="mt-4 max-w-[22ch] text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl lg:text-5xl">
            Le tableau de bord, à explorer.
          </h2>
          <p className="mt-5 max-w-[58ch] text-lg text-text-muted">
            Voici le tableau de bord de l&apos;assistant email immobilier.
            Cliquez les onglets — Vue d&apos;ensemble, Contacts, Brouillons,
            Biens, Réglages — filtrez, cherchez, réglez le ton des réponses.
            Données fictives, à vous de jouer.
          </p>
        </Reveal>

        <div ref={ref} className="mt-12">
          {mounted ? (
            <ExampleDashboard />
          ) : (
            <div
              aria-hidden
              className="panel min-h-[560px] animate-pulse rounded-2xl"
            />
          )}
        </div>

        <p className="mt-4 text-center text-xs text-text-faint">
          Données de démonstration, fournies à titre illustratif.
        </p>
      </div>
    </section>
  );
}
