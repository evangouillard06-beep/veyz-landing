"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "@phosphor-icons/react";
import { siteConfig } from "@/lib/config";

// CTA flottant, mobile uniquement. Apparaît après un premier défilement,
// masqué sur la page contact (où le formulaire est déjà présent).
// Basé sur un listener scroll passif, transition en CSS pur.
export default function MobileCta() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();
  const hidden = pathname === "/contact";

  useEffect(() => {
    if (hidden) {
      setShow(false);
      return;
    }
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hidden]);

  if (hidden) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <div
        className={`mx-auto mb-[max(0.75rem,env(safe-area-inset-bottom))] w-[calc(100%-1.5rem)] transition-all duration-300 ease-out ${
          show
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <Link
          href={siteConfig.ctaHref}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(79,70,229,0.7)] transition-colors hover:bg-accent-deep active:scale-[0.98]"
        >
          {siteConfig.ctaLabel}
          <ArrowRight weight="bold" className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
