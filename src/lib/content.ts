// Contenu éditorial partagé entre l'aperçu (accueil) et les pages détaillées.
// Aucune donnée inventée : ni client, ni chiffre, ni témoignage.

import type { Icon } from "@phosphor-icons/react";
import {
  MagnifyingGlass,
  PenNib,
  CloudCheck,
  Student,
  EnvelopeSimple,
} from "@phosphor-icons/react/dist/ssr";

export type MethodStep = {
  n: string;
  icon: Icon;
  title: string;
  short: string;
  details: string[];
};

// Les 4 temps de l'accompagnement Veyz.
export const METHOD: MethodStep[] = [
  {
    n: "01",
    icon: MagnifyingGlass,
    title: "Audit",
    short:
      "On analyse vos journées et on repère les tâches répétitives qui vous coûtent le plus de temps.",
    details: [
      "Un échange pour comprendre votre agence, vos outils et votre façon de travailler.",
      "On liste les tâches récurrentes : emails, relances, saisie, annonces, rendez-vous.",
      "On chiffre le temps perdu et on priorise ce qui rapporte le plus, vite.",
      "Vous repartez avec un plan clair, même si vous ne travaillez pas avec nous.",
    ],
  },
  {
    n: "02",
    icon: PenNib,
    title: "Création sur-mesure",
    short:
      "On conçoit l'outil adapté à votre agence — pas un logiciel standard, votre outil.",
    details: [
      "On part de votre façon de travailler, pas d'un modèle imposé.",
      "On construit l'automatisation et on l'ajuste avec vos retours.",
      "Elle s'intègre à vos outils existants (boîte mail, portails, agenda).",
      "Vous validez chaque étape avant la mise en service.",
    ],
  },
  {
    n: "03",
    icon: CloudCheck,
    title: "Hébergement & maintenance",
    short:
      "On met en place, on héberge et on maintient. Vous n'avez rien à installer.",
    details: [
      "Mise en service par nos soins : rien à télécharger, rien à configurer.",
      "Hébergement sécurisé et conforme au RGPD, surveillé en continu.",
      "On corrige et on fait évoluer l'outil au fil de vos besoins.",
      "Un interlocuteur unique, joignable, quand quelque chose bouge.",
    ],
  },
  {
    n: "04",
    icon: Student,
    title: "Formation de votre équipe",
    short:
      "On forme vos agents pour que l'outil devienne un réflexe, pas une contrainte.",
    details: [
      "Prise en main simple, pensée pour des agents, pas pour des techniciens.",
      "On accompagne toute l'équipe jusqu'à ce que ce soit fluide.",
      "Des repères clairs pour garder la main sur ce que fait l'outil.",
      "On reste disponibles après, pour les questions du quotidien.",
    ],
  },
];

export type Example = {
  slug: string; // page dédiée
  icon: Icon;
  title: string;
  benefit: string;
  body: string;
};

// UN SEUL exemple est réellement présenté et détaillé : l'assistant email.
// C'est une illustration de ce que Veyz sait construire, pas la limite de son
// offre. Les autres automatisations possibles restent ouvertes et se décident
// après l'audit — voir la phrase de cadrage sur l'accueil et la page exemple.
export const ASSISTANT_EMAIL: Example = {
  slug: "assistant-email",
  icon: EnvelopeSimple,
  title: "Assistant email",
  benefit: "Répondez à vos leads avant vos concurrents.",
  body: "Vos demandes (estimation, visite, achat) sont triées, priorisées et une réponse est préparée pour vous. Vous validez, vous envoyez. Rien ne part sans vous.",
};
