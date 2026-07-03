// Fond du hero : sobre et statique. Grille fine très discrète qui s'estompe,
// sur aplat sombre plein. Plus aucun halo coloré ni animation (rendu retenu,
// profondeur portée par les bordures et les surfaces, pas par des lueurs).
export default function AuroraBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/[0.06]" />
    </div>
  );
}
