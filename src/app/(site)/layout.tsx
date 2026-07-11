import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";

// Layout partagé de toutes les pages "site" (marketing).
// Le dashboard de démonstration (/dashboard) vit hors de ce groupe.
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScroll>
      <Header />
      <main>{children}</main>
      <Footer />
      <MobileCta />
    </SmoothScroll>
  );
}
