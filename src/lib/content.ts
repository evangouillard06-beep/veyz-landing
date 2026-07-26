// Contenu éditorial partagé entre l'accueil et les pages détaillées.
// Aucune donnée inventée : ni client, ni chiffre marché, ni témoignage.

import type { Icon } from "@phosphor-icons/react";
import {
  ChatCircleText,
  Calculator,
  Lightbulb,
  Wrench,
  Headset,
  EnvelopeSimple,
} from "@phosphor-icons/react/dist/ssr";

export type MethodStep = {
  n: string;
  icon: Icon;
  title: string;
  short: string;
  details: string[];
};

// Les 5 étapes de l'accompagnement Veyz :
// audit/interview → chiffrage des pertes → solutions IA → installation → maintenance.
export const METHOD: MethodStep[] = [
  {
    n: "01",
    icon: ChatCircleText,
    title: "Audit & interview découverte",
    short:
      "On prend le temps de comprendre votre activité, vos journées et vos outils.",
    details: [
      "Un échange pour comprendre votre entreprise, votre équipe et votre façon de travailler.",
      "On liste les tâches récurrentes : emails, devis, relances, saisie, rendez-vous, reporting.",
      "On repère les points de friction, ceux qui vous coûtent le plus, sans jugement.",
      "Vous repartez avec une vision claire, même si vous ne travaillez pas avec nous.",
    ],
  },
  {
    n: "02",
    icon: Calculator,
    title: "Chiffrage de ce que ça vous coûte",
    short:
      "On met un chiffre sur le temps, l'argent et l'énergie que votre fonctionnement actuel vous prend.",
    details: [
      "On estime les heures passées chaque semaine sur les tâches répétitives.",
      "On traduit ce temps en coût réel — et en occasions manquées.",
      "On priorise : ce qui rapporte le plus, le plus vite, en premier.",
      "Vous décidez sur des faits, pas sur une promesse commerciale.",
    ],
  },
  {
    n: "03",
    icon: Lightbulb,
    title: "Recommandation de solutions IA",
    short:
      "On vous propose les automatisations adaptées à votre besoin — pas un catalogue imposé.",
    details: [
      "Assistant email, devis automatiques, workflows n8n, relances… on choisit l'outil juste.",
      "Des solutions pensées pour votre métier et vos moyens, pas un logiciel standard.",
      "On vous explique simplement ce que fait chaque outil, et ses limites.",
      "Vous validez le plan avant qu'on construise quoi que ce soit.",
    ],
  },
  {
    n: "04",
    icon: Wrench,
    title: "Installation",
    short:
      "On met en place et on branche l'outil à votre fonctionnement. Vous n'avez rien à installer.",
    details: [
      "Mise en service par nos soins : rien à télécharger, rien à configurer.",
      "L'outil s'intègre à vos outils existants (boîte mail, agenda, tableur, CRM).",
      "On règle, on teste et on ajuste avec vos retours.",
      "On forme votre équipe pour que ça devienne un réflexe, pas une contrainte.",
    ],
  },
  {
    n: "05",
    icon: Headset,
    title: "Maintenance & suivi",
    short:
      "On reste là : on surveille, on corrige et on fait évoluer l'outil au fil de vos besoins.",
    details: [
      "Surveillance continue, hébergement sécurisé et conforme au RGPD.",
      "On corrige et on améliore l'outil quand votre activité change.",
      "Un interlocuteur unique, joignable, qui connaît votre dossier.",
      "Vous gardez le contrôle : rien ne tourne sans votre validation.",
    ],
  },
];

export type Example = {
  slug: string;
  icon: Icon;
  title: string;
  benefit: string;
  body: string;
};

// SECTEUR PHARE mis en vitrine : l'immobilier, via l'assistant email.
// C'est UN exemple concret de ce que Veyz sait construire, parmi d'autres
// solutions possibles (devis automatiques, workflows…). Le sur-mesure reste la
// promesse — voir la phrase de cadrage sur l'accueil et la page méthode.
export const ASSISTANT_EMAIL: Example = {
  slug: "assistant-email",
  icon: EnvelopeSimple,
  title: "Assistant email pour agences immobilières",
  benefit: "Répondez à vos leads avant vos concurrents.",
  body: "Les demandes (estimation, visite, achat) sont triées, priorisées et une réponse est préparée pour l'agent. Il valide, il envoie. Rien ne part sans lui. C'est l'un de nos exemples phares — la même méthode s'applique à d'autres métiers et d'autres tâches.",
};
