import OverviewPanel from "@/components/dashboard/panels/OverviewPanel";

// La route /dashboard réutilise le même panneau que le tableau de bord de
// démonstration intégré à la page exemple (source unique de contenu).
export default function VueEnsemblePage() {
  return <OverviewPanel />;
}
