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
          <h2 className="max-w-[22ch] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Le tableau de bord, à explorer.
          </h2>
          <p className="mt-5 max-w-[56ch] text-lg text-slate-400">
            Voici le tableau de bord de l&apos;assistant email. Cliquez les
            onglets — Vue d&apos;ensemble, Contacts, Brouillons, Biens, Réglages
            — filtrez, cherchez, réglez le ton des réponses. C&apos;est une démo,
            à vous de jouer.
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

        <p className="mt-4 text-center text-xs text-slate-600">
          Données de démonstration, fournies à titre illustratif.
        </p>
      </div>
    </section>
  );
}
