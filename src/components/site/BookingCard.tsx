import { CalendarCheck, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/config";

// Emplacement du widget de réservation (Cal.com / Calendly).
// Tant que `contact.bookingUrl` est vide, on affiche un état "à venir" et on
// renvoie vers le formulaire. Dès que le lien est renseigné dans la config,
// le bouton "Réserver un créneau" s'active automatiquement.
export default function BookingCard() {
  const url = siteConfig.contact.bookingUrl;
  const ready = Boolean(url);

  return (
    <div className="panel rounded-2xl p-6 sm:p-7">
      <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-mist">
        <CalendarCheck weight="fill" className="h-6 w-6 text-accent" aria-hidden />
      </span>
      <h3 className="mt-5 text-lg font-medium text-text">
        Réserver directement un créneau
      </h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-text-muted">
        Vous préférez choisir vous-même votre horaire ? Prenez rendez-vous en
        ligne pour votre audit gratuit, quand ça vous arrange.
      </p>

      {ready ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-[15px] font-medium text-text transition-colors hover:bg-mist"
        >
          Choisir un créneau
          <ArrowUpRight weight="bold" className="h-4 w-4" />
        </a>
      ) : (
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-mist px-4 py-2.5 text-sm text-text-muted">
          Réservation en ligne bientôt disponible — en attendant, utilisez le
          formulaire.
        </p>
      )}
    </div>
  );
}
