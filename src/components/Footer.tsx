import Link from "next/link";
import { siteConfig } from "@/lib/config";
import Logo from "./Logo";

const EXEMPLE = [
  { label: "L'assistant email", href: "/exemples/assistant-email" },
  { label: "Démo interactive", href: "/exemples/assistant-email#demo" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="mx-auto max-w-shell px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              {siteConfig.baseline} On conçoit, on installe et on maintient les
              automatisations qui vous rendent du temps.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              Studio indépendant basé à {siteConfig.area.city} —{" "}
              {siteConfig.area.department}, {siteConfig.area.region}.
            </p>
          </div>

          <nav className="flex flex-col gap-3 text-sm">
            <span className="text-xs uppercase tracking-wider text-slate-600">
              Navigation
            </span>
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-slate-400 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="flex flex-col gap-3 text-sm">
            <span className="text-xs uppercase tracking-wider text-slate-600">
              Exemple
            </span>
            {EXEMPLE.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-slate-400 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 text-sm">
            <span className="text-xs uppercase tracking-wider text-slate-600">
              Contact
            </span>
            <Link
              href={siteConfig.ctaHref}
              className="text-slate-300 transition-colors hover:text-accent-soft"
            >
              {siteConfig.ctaLabel}
            </Link>
            <span className="text-slate-500">
              Zone : {siteConfig.area.served.join(", ")}
            </span>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/5 pt-6 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <Link
              href="/contact"
              className="transition-colors hover:text-slate-300"
            >
              Contact
            </Link>
            <Link
              href="/a-propos"
              className="transition-colors hover:text-slate-300"
            >
              À propos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
