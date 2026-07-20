import Header from "./Header";
import Footer from "./Footer";
import MobileCta from "./MobileCta";

// Châssis partagé des pages "site" : header + footer + CTA mobile.
// Toutes les routes du groupe (accueil comprise) portent le même châssis.
export default function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <MobileCta />
    </>
  );
}
