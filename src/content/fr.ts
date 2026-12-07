import type { Dictionary } from "./types";

export type { Dictionary };

export const fr = {
  meta: {
    title: "Gabriel Curinga · Ingénieur logiciel mobile & web",
    description:
      "Conception et développement d’applications mobiles, sites et logiciels métiers sur mesure, en Corse et à distance.",
  },
  nav: {
    primary: "Navigation principale",
    home: "Gabriel Curinga, retour en haut de page",
    services: "Services",
    method: "Méthode",
    projects: "Réalisations",
    contact: "Me contacter",
    language: "Langue",
  },
  brand: { tagline: "Ingénieur logiciel · mobile & web" },
  hero: {
    kicker: "Ingénieur logiciel indépendant",
    title: "Des applications sur mesure, pensées pour durer.",
    lead: "Je conçois, développe et fais évoluer vos applications mobiles et web, de l’idée à la mise en ligne.",
    proof: "+200 000 utilisateurs au quotidien · banque, énergie, bâtiment",
    cta: "Parlons de votre projet",
    secondary: "Voir mes réalisations",
    status: "Corse et à distance",
    figure: { label: "Un projet, tous vos supports", source: "1 projet", ai: "Fonctions IA" },
  },
  services: {
    kicker: "Services",
    title: "Ce que je fais pour vous",
    footnote: "Des applications fiables, durables et évolutives.",
    items: [
      {
        id: "custom",
        title: "Développement sur mesure",
        description: "Un produit conçu autour de vos usages, pas l’inverse.",
        points: ["Application mobile iOS & Android", "Site vitrine", "Logiciel métier & SaaS", "E-commerce"],
      },
      {
        id: "audit",
        title: "Audit & refonte",
        description: "Un regard extérieur sur l’existant, puis un plan pour le faire évoluer.",
        points: [
          "Audit de code, performance et sécurité",
          "Audit d’expérience utilisateur",
          "Refonte et modernisation d’un outil existant",
        ],
      },
      {
        id: "integration",
        title: "Intégration",
        description: "Vos outils connectés entre eux : moins de ressaisies, plus d’automatisation.",
        points: ["ERP, CRM et logiciels de gestion", "Paiement et API tierces", "Assistants et fonctions IA"],
      },
    ],
  },
  method: {
    kicker: "Méthode",
    title: "Une méthode agile, des étapes claires",
    intro:
      "Chaque étape se termine par un livrable concret que vous validez. Vous voyez votre application avancer, et vous gardez la main sur les priorités.",
    deliverableLabel: "Livrable",
    steps: [
      {
        title: "Cadrage",
        description: "Atelier de découverte : vos objectifs, vos utilisateurs, vos contraintes.",
        deliverable: "Périmètre fonctionnel et devis",
        duration: "1 à 2 semaines",
      },
      {
        title: "Conception",
        description: "Parcours utilisateurs et maquettes interactives, testés avant d’écrire une ligne de code.",
        deliverable: "Maquettes validées et backlog priorisé",
        duration: "2 à 4 semaines",
      },
      {
        title: "Développement",
        description: "Cycles courts conclus par une démonstration et une version de test.",
        deliverable: "Une version utilisable à chaque cycle",
        duration: "Cycles de 2 semaines",
      },
      {
        title: "Mise en ligne",
        description: "Tests, publication sur les stores et déploiement en production.",
        deliverable: "Application en ligne et documentation",
        duration: "1 à 2 semaines",
      },
      {
        title: "Suivi & évolution",
        description: "Maintenance, surveillance et nouvelles fonctionnalités selon vos retours.",
        deliverable: "Accompagnement dans la durée",
        duration: "En continu",
      },
    ],
    principles: [
      { title: "Un seul interlocuteur", description: "Du premier échange à la maintenance." },
      { title: "Transparence", description: "Backlog partagé et démonstrations régulières." },
      { title: "Code à vous", description: "Maintenable, documenté, et vous en êtes propriétaire." },
    ],
  },
  projects: {
    kicker: "Réalisations",
    title: "Des applications utilisées au quotidien",
    carouselLabel: "Réalisations",
    slideLabel: "{current} sur {total}",
    previous: "Réalisation précédente",
    next: "Réalisation suivante",
    contextLabel: "Le besoin",
    contributionLabel: "Ma contribution",
    items: {
      vancelian: {
        client: "Vancelian",
        support: "Mobile & web",
        domain: "Finance",
        context: "Une application bancaire grand public, enrichie chaque semaine sans interrompre le service.",
        contribution:
          "Développement des parcours comptes, épargne, cryptos et actifs numériques, et des simulateurs d’épargne, sur mobile et web.",
        impact: "Plus de 100 000 utilisateurs",
      },
      "pro-btp": {
        client: "PRO BTP",
        support: "Mobile",
        domain: "Protection sociale",
        context: "De grands acteurs de la protection sociale veulent chacun une application de mutuelle à leurs couleurs.",
        contribution:
          "Un socle commun décliné en applications dédiées (espace adhérent, santé) pour PRO BTP, Audiens, Eiffage et Vinci.",
        impact: "Un socle, plusieurs applications",
      },
      "oscaro-power": {
        client: "Oscaro Power",
        support: "Web & mobile",
        domain: "Énergie solaire",
        context: "Vendre des kits solaires adaptés à chaque installation, puis suivre les clients une fois les panneaux en service.",
        contribution:
          "Boutique en ligne avec configurateur de kits sur mesure, et application mobile de suivi de la production et de la consommation en temps réel.",
      },
      cgsi: {
        client: "CGSI",
        support: "Mobile",
        domain: "BTP",
        context: "Permettre aux chefs de chantier de commander leur matériel directement depuis le terrain.",
        contribution:
          "Application mobile reliée au logiciel de gestion ixbat : catalogue et commandes au dépôt ou chez les fournisseurs.",
      },
      "pote-match": {
        client: "Pote&Match",
        support: "Mobile & web",
        domain: "Sport",
        context:
          "Faire vivre jeux, pronostics et récompenses aux supporters, et montrer aux clubs l’engagement de leur communauté.",
        contribution: "Nouvelles fonctionnalités sur l’application supporters et sur le tableau de bord des clubs.",
      },
    },
    alts: {
      "/realisations/vancelian-accueil-full.png": "Écran d’accueil Vancelian avec le solde total et les comptes",
      "/realisations/vancelian-epargne-full.png": "Écran d’un projet d’épargne Vancelian",
      "/realisations/vancelian-simulateur-full.png": "Simulateur d’épargne Vancelian",
      "/realisations/probtp.png": "Écran d’accueil de l’application PRO BTP",
      "/realisations/audiens-screen.jpg": "Écran « Ma santé » de l’application Audiens",
      "/realisations/msee-screen-v2.png": "Espace adhérent de l’application MSEE",
      "/realisations/oscaro-kit.png": "Page produit d’un kit solaire sur la boutique Oscaro Power",
      "/realisations/oscaro-app-screen.png": "Accueil de l’application de suivi solaire",
      "/realisations/oscaro-app-suivi.png": "Suivi en direct de la production solaire",
      "/realisations/ixbat-web.png": "Tableau de bord du logiciel de gestion ixbat",
      "/realisations/ixbat-screen-v3.png": "Catalogue d’achats de l’application ixbat",
      "/realisations/potematch-dashboard.png": "Tableau de bord des statistiques d’un club sur Pote&Match",
      "/realisations/potematch-trophees.png": "Page trophées et boutique de l’application Pote&Match",
    },
  },
  contact: {
    title: "Vous avez un projet d’application ?",
    lead: "Faisons un premier entretien, sans engagement.",
    footer: "© Gabriel Curinga · Ingénieur logiciel mobile & web",
  },
  notFound: { title: "Cette page n’existe pas.", back: "Retour à l’accueil" },
} satisfies Dictionary;
