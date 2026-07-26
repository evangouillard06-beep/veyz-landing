import { UserCircle } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";

// Emplacement RÉSERVÉ pour la photo d'Evan Gouillard (pas encore disponible).
// Placeholder propre, au bon ratio, prêt à recevoir l'image plus tard :
// il suffira de remplacer le contenu par un <Image> une fois la photo prise.
// Ratio portrait 4:5 par défaut.
export default function FounderPhoto({
  className = "",
  rounded = "rounded-3xl",
}: {
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden border border-line bg-mist ${rounded} ${className}`}
      role="img"
      aria-label={`Portrait de ${siteConfig.founder.name} — photo à venir`}
    >
      {/* Motif discret pour habiller le cadre en attendant la vraie photo. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full border border-line bg-white text-accent">
          <UserCircle weight="thin" className="h-10 w-10" aria-hidden />
        </span>
        <div>
          <p className="text-sm font-medium text-text">
            {siteConfig.founder.name}
          </p>
          <p className="text-xs text-text-faint">Photo à venir</p>
        </div>
      </div>
    </div>
  );
}
