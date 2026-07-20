import SmoothScroll from "@/components/SmoothScroll";
import SiteFrame from "@/components/SiteFrame";

// Layout partagé de toutes les pages "site" (marketing).
// Le dashboard de démonstration (/dashboard) vit hors de ce groupe.
// SiteFrame décide d'afficher (ou non) le header/footer selon la route.
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScroll>
      <SiteFrame>{children}</SiteFrame>
    </SmoothScroll>
  );
}
