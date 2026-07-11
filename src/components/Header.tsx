"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";
import { siteConfig } from "@/lib/config";
import Logo from "./Logo";
import CtaButton from "./CtaButton";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Referme le menu mobile à chaque changement de page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex h-[68px] max-w-shell items-center justify-between px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? "glass mt-2 rounded-full" : "border border-transparent"
        }`}
      >
        <Link href="/" aria-label="Veyz, accueil">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-sm transition-colors hover:text-white ${
                isActive(item.href) ? "text-white" : "text-slate-400"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <CtaButton size="sm" />
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white transition-transform active:scale-95 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <List className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`mx-3 mt-2 origin-top overflow-hidden rounded-2xl border border-white/10 bg-ink-950/95 p-4 backdrop-blur-xl transition-all duration-200 lg:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`border-b border-white/5 py-3 last:border-0 ${
                isActive(item.href) ? "text-white" : "text-slate-300"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4">
            <CtaButton size="md" className="w-full" />
          </div>
        </nav>
      </div>
    </header>
  );
}
