// Configuration centrale du site Veyz.
//
// Veyz = agence de conseil et d'automatisation IA pour les PME.
// Fondateur & visage : Evan Gouillard, consultant IA.
// Promesse : aider les PME à gagner du temps, de l'argent et de l'énergie grâce
// à l'IA. Généraliste PME, avec l'immobilier comme secteur phare en vitrine.
//
// PLACEHOLDERS à renseigner avant / après mise en ligne :
//   - formspreeEndpoint : endpoint du formulaire "Audit gratuit" (env ou dur)
//   - contact.bookingUrl : lien du widget de réservation (Cal.com / Calendly)
//   - contact.email      : email pro (contact@veyz.fr) quand il sera actif
// Les composants lisent ces valeurs — ne rien coder en dur ailleurs.

export const siteConfig = {
  name: "Veyz",
  baseline: "L'IA au service des PME, simplement.",
  url: "https://veyz.fr",
  // Description par défaut (accueil). Chaque page définit sa propre metadata.
  description:
    "Veyz, l'agence de conseil et d'automatisation IA pour les PME, fondée par Evan Gouillard. On repère ce qui vous coûte du temps et de l'argent, puis on installe les solutions IA adaptées : assistant email, devis automatiques, workflows. Audit gratuit — Gard, Occitanie.",

  // Fondateur — le visage de Veyz.
  founder: {
    name: "Evan Gouillard",
    role: "Consultant IA",
    signature: "Veyz — Evan Gouillard, consultant IA",
  },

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

  // Réassurance courte, réutilisable (les 4 promesses de l'accompagnement).
  reassurance: {
    free: "Audit gratuit et sans engagement.",
    tailored: "Du sur-mesure, adapté à vos moyens.",
    rgpd: "Sécurisé et conforme au RGPD.",
    endToEnd: "Accompagnement de A à Z.",
    control: "Vous gardez le contrôle : rien ne tourne sans votre validation.",
  },

  // PLACEHOLDER — Endpoint Formspree du formulaire "Audit gratuit".
  // Priorité à la variable d'environnement NEXT_PUBLIC_FORMSPREE_ENDPOINT ;
  // repli sur la valeur ci-dessous. (créer un form sur formspree.io)
  formspreeEndpoint:
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/mdaraykk",

  // Canaux de contact (placeholders — à renseigner par Evan).
  contact: {
    // Email pro à venir : contact@veyz.fr (laisser vide tant qu'il n'est pas actif).
    email: "",
    // PLACEHOLDER — lien de réservation en ligne (Cal.com / Calendly).
    // Priorité à NEXT_PUBLIC_BOOKING_URL ; vide = état "bientôt disponible".
    bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  },

  // Navigation principale (vraies pages, pensées SEO).
  nav: [
    { label: "Méthode", href: "/methode" },
    { label: "Exemple", href: "/#exemple" },
    { label: "À propos", href: "/a-propos" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
