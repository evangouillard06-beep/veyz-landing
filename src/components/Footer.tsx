import Link from "next/link";
import { siteConfig } from "@/lib/config";
import Logo from "./Logo";

const EXEMPLE = [
  { label: "L'assistant email", href: "/#exemple" },
  { label: "Démo interactive", href: "/#demo" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto max-w-shell px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              {siteConfig.baseline} On audite, on chiffre, on installe et on
              maintient les automatisations qui rendent du temps aux PME.
            </p>
            <p className="mt-4 text-sm font-medium text-text">
              {siteConfig.founder.signature}
            </p>
            <p className="mt-1 text-sm text-text-muted">
              Basé dans le {siteConfig.area.department}, {siteConfig.area.region}.
            </p>
          </div>

          <nav className="flex flex-col gap-3 text-sm">
            <span className="text-xs uppercase tracking-wider text-text-faint">
              Navigation
            </span>
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="flex flex-col gap-3 text-sm">
            <span className="text-xs uppercase tracking-wider text-text-faint">
              Exemple
            </span>
            {EXEMPLE.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 text-sm">
            <span className="text-xs uppercase tracking-wider text-text-faint">
              Contact
            </span>
            <Link
              href={siteConfig.ctaHref}
              className="text-text-muted transition-colors hover:text-accent"
            >
              {siteConfig.ctaLabel}
            </Link>
            <span className="text-text-muted">
              Zone : {siteConfig.area.served.join(", ")}
            </span>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <Link href="/contact" className="transition-colors hover:text-text-muted">
              Contact
            </Link>
            <Link href="/a-propos" className="transition-colors hover:text-text-muted">
              À propos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
