import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";

type CtaButtonProps = {
  variant?: "primary" | "ghost";
  size?: "sm" | "md" | "lg";
  label?: string;
  href?: string;
  className?: string;
};

// CTA du site : par défaut « Audit gratuit » vers la page contact.
// Server Component, next/link pour la navigation entre pages (prefetch + SPA).
// Le dégradé de marque n'apparaît QUE sur la variante `primary` (accent rare).
export default function CtaButton({
  variant = "primary",
  size = "md",
  label = siteConfig.ctaLabel,
  href = siteConfig.ctaHref,
  className = "",
}: CtaButtonProps) {
  const sizes = {
    sm: "text-sm px-4 py-2 gap-1.5",
    md: "text-[15px] px-5 py-3 gap-2",
    lg: "text-base md:text-lg px-7 py-4 gap-2.5",
  };

  const variants = {
    primary:
      "bg-accent-gradient text-[#14204a] font-semibold shadow-[0_6px_20px_-8px_rgba(0,0,0,0.5)] hover:brightness-110",
    ghost:
      "border border-black/12 bg-black/[0.02] text-text font-medium hover:bg-black/[0.06]",
  };

  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center whitespace-nowrap rounded-full transition-[transform,filter,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none ${sizes[size]} ${variants[variant]} ${className}`}
    >
      <span>{label}</span>
      <ArrowRight
        weight="bold"
        className={`${size === "lg" ? "h-5 w-5" : "h-4 w-4"} transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none`}
        aria-hidden
      />
    </Link>
  );
}
