"use client";

import { useState, type ComponentType } from "react";
import {
  SquaresFour,
  Users,
  NotePencil,
  House,
  Gear,
  Sparkle,
  type Icon,
} from "@phosphor-icons/react";
import { agence } from "@/lib/dashboard-data";
import OverviewPanel from "@/components/dashboard/panels/OverviewPanel";
import ContactsPanel from "@/components/dashboard/panels/ContactsPanel";
import BrouillonsPanel from "@/components/dashboard/panels/BrouillonsPanel";
import BiensPanel from "@/components/dashboard/panels/BiensPanel";
import ReglagesPanel from "@/components/dashboard/panels/ReglagesPanel";

// Tableau de bord de DÉMONSTRATION intégré à la page exemple.
// Reprend le contenu de la route /dashboard (mêmes panneaux, mêmes données
// fictives) mais pilote les onglets par un état local : le visiteur explore
// sur place, sans quitter la page. Données fictives, aucune persistance.

type TabKey = "overview" | "contacts" | "brouillons" | "biens" | "reglages";

const TABS: {
  key: TabKey;
  label: string;
  icon: Icon;
  Panel: ComponentType;
}[] = [
  { key: "overview", label: "Vue d'ensemble", icon: SquaresFour, Panel: OverviewPanel },
  { key: "contacts", label: "Contacts", icon: Users, Panel: ContactsPanel },
  { key: "brouillons", label: "Brouillons", icon: NotePencil, Panel: BrouillonsPanel },
  { key: "biens", label: "Biens", icon: House, Panel: BiensPanel },
  { key: "reglages", label: "Réglages", icon: Gear, Panel: ReglagesPanel },
];

export default function ExampleDashboard() {
  const [active, setActive] = useState<TabKey>("overview");
  const ActivePanel = TABS.find((t) => t.key === active)!.Panel;

  return (
    <div className="panel overflow-hidden rounded-2xl">
      {/* Chrome de fenêtre d'application */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <span className="hidden items-center gap-1.5 text-xs font-medium text-slate-400 sm:flex">
            <Sparkle weight="fill" className="h-3.5 w-3.5 text-accent-soft" />
            Veyz · Tableau de bord
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300 md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-accent2" aria-hidden />
            {agence.nom}
          </span>
        </div>
        <span className="shrink-0 rounded-full border border-accent/25 bg-accent/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-accent-soft">
          Démo interactive — données fictives
        </span>
      </div>

      {/* Onglets horizontaux (mobile / tablette) */}
      <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-white/10 px-3 pt-2 lg:hidden">
        {TABS.map((t) => {
          const on = t.key === active;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setActive(t.key)}
              aria-current={on ? "page" : undefined}
              className={`relative flex shrink-0 items-center gap-1.5 rounded-t-lg px-3 py-2.5 text-sm transition-colors ${
                on ? "text-white" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <t.icon weight={on ? "fill" : "regular"} className="h-4 w-4" />
              <span className="whitespace-nowrap">{t.label}</span>
              {on && (
                <span className="absolute inset-x-1 -bottom-px h-0.5 rounded-full bg-accent" />
              )}
            </button>
          );
        })}
      </div>

      {/* Corps : sidebar (desktop) + contenu */}
      <div className="flex">
        {/* Barre latérale desktop */}
        <aside className="hidden w-52 shrink-0 flex-col border-r border-white/[0.06] bg-ink-900/40 p-3 lg:flex">
          <nav className="flex-1 space-y-1">
            {TABS.map((t) => {
              const on = t.key === active;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActive(t.key)}
                  aria-current={on ? "page" : undefined}
                  className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    on
                      ? "bg-accent/10 text-white"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-lg border transition-colors ${
                      on
                        ? "border-accent/40 bg-accent/15 text-accent-soft"
                        : "border-white/10 bg-white/[0.02] text-slate-400 group-hover:text-white"
                    }`}
                  >
                    <t.icon weight={on ? "fill" : "regular"} className="h-4 w-4" />
                  </span>
                  {t.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <p className="text-xs font-medium text-white">Un exemple parmi d&apos;autres</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              Le vôtre serait conçu pour votre agence.
            </p>
          </div>
        </aside>

        {/* Contenu de l'onglet actif (défile à l'intérieur) */}
        <div className="max-h-[66vh] min-h-[420px] flex-1 overflow-y-auto p-4 sm:p-6 lg:max-h-[660px]">
          <ActivePanel />
        </div>
      </div>
    </div>
  );
}
