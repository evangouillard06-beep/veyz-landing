"use client";

import dynamic from "next/dynamic";

// Le visuel produit est interactif et anime une boucle (librairie de motion).
// On le charge en différé, hors du chunk du premier rendu : le texte du hero
// (le LCP) reste prioritaire. Un panneau de même taille réserve l'espace
// pendant le chargement -> aucun décalage de mise en page (CLS ~ 0).
const ProductPreview = dynamic(() => import("./ProductPreview"), {
  ssr: false,
  loading: () => (
    <div aria-hidden className="panel min-h-[440px] w-full rounded-2xl" />
  ),
});

export default function HeroPreview() {
  return (
    <div className="relative min-h-[440px]">
      <ProductPreview />
    </div>
  );
}
