"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import MobileCta from "./MobileCta";

// Châssis des pages "site" : header + footer + CTA mobile.
// Exception : l'accueil ("/") est un splash plein écran autonome, avec sa
// propre navbar — on masque donc le châssis partagé sur cette route.
export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const bare = usePathname() === "/";

  if (bare) {
    return <main>{children}</main>;
  }

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <MobileCta />
    </>
  );
}
