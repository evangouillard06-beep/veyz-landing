// Configuration centrale du site Veyz.
//
// Veyz = studio / agence qui conçoit des automatisations sur-mesure pour les
// agences immobilières (Audit → Création → Hébergement → Formation).
//
// PLACEHOLDERS à renseigner avant / après mise en ligne :
//   - formspreeEndpoint : endpoint du formulaire de contact "Audit gratuit"
//   - contact.bookingUrl : lien du widget de réservation (Cal.com / Calendly)
//   - contact.email      : email pro (contact@veyz.fr) quand il sera actif
// Les composants lisent ces valeurs — ne rien coder en dur ailleurs.

export const siteConfig = {
  name: "Veyz",
  baseline:
    "Le studio d'automatisation sur-mesure des agences immobilières.",
  url: "https://veyz.fr",
  // Description par défaut (accueil). Chaque page définit sa propre metadata.
  description:
    "Veyz conçoit des outils d'automatisation sur-mesure pour les agences immobilières : on vous enlève les tâches récurrentes et chronophages. Audit, création, hébergement et formation. Audit gratuit — Alès, Gard, Occitanie.",

  // Zone desservie (ancrage SEO local). Aucune donnée inventée.
  area: {
    city: "Alès",
    department: "Gard",
    region: "Occitanie",
    served: ["Alès", "Nîmes", "Gard", "Occitanie"],
  },

  // CTA unique du site (partout) : audit gratuit → page contact.
  ctaHref: "/contact",
  ctaLabel: "Audit gratuit",

  // Réassurance courte, réutilisable.
  reassurance: {
    control: "Vous gardez le contrôle : rien ne tourne sans votre validation.",
    rgpd: "Données traitées de façon sécurisée et conforme au RGPD.",
    local: "Un interlocuteur unique, ancré à Alès et dans le Gard.",
  },

  // PLACEHOLDER — Endpoint Formspree du formulaire "Audit gratuit"
  // (créer un form gratuit sur formspree.io, coller l'URL, ex. https://formspree.io/f/xxxx)
  formspreeEndpoint: "https://formspree.io/f/mdaraykk",

  // Canaux de contact (placeholders — à renseigner par Evan).
  contact: {
    // Email pro à venir : contact@veyz.fr (laisser vide tant qu'il n'est pas actif).
    email: "",
    // PLACEHOLDER — lien de réservation en ligne (Cal.com / Calendly).
    // Vide = on affiche un état "bientôt disponible" à la place du widget.
    bookingUrl: "",
  },

  // Navigation principale (vraies pages, pensées SEO).
  nav: [
    { label: "Méthode", href: "/methode" },
    { label: "Assistant email", href: "/exemples/assistant-email" },
    { label: "À propos", href: "/a-propos" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
