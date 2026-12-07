// TODO: relire — traduction corse à faire valider par un locuteur natif avant publication.
import type { Dictionary } from "./types";

export const co = {
  meta: {
    title: "Gabriel Curinga · Ingegneru di prugrammi mobile & web",
    description:
      "Cuncezzione è sviluppu d’applicazioni mobile, siti è prugrammi prufessiunali fatti à misura, in Corsica è à distanza.",
  },
  nav: {
    primary: "Navigazione principale",
    home: "Gabriel Curinga, ritornu in cima di a pagina",
    services: "Servizii",
    method: "Metoda",
    projects: "Rializazioni",
    contact: "Cuntattami",
    language: "Lingua",
  },
  brand: { tagline: "Ingegneru di prugrammi · mobile & web" },
  hero: {
    kicker: "Ingegneru di prugrammi indipendente",
    title: "Applicazioni fatte à misura, pensate per durà.",
    lead: "Cuncepiscu, sviluppu è facciu evulve e vostre applicazioni mobile è web, da l’idea à a messa in linea.",
    proof: "+200 000 utilizatori ogni ghjornu · banca, energia, custruzzione",
    cta: "Parlemu di u vostru prughjettu",
    secondary: "Vede e mo rializazioni",
    status: "Corsica è à distanza",
    figure: { label: "Un prughjettu, tutti i vostri supporti", source: "1 prughjettu", ai: "Funzioni IA" },
  },
  services: {
    kicker: "Servizii",
    title: "Ciò ch’e facciu per voi",
    footnote: "Applicazioni affidabili, durevuli è evulutive.",
    items: [
      {
        id: "custom",
        title: "Sviluppu à misura",
        description: "Un pruduttu pensatu intornu à i vostri usi, è micca u cuntrariu.",
        points: ["Applicazione mobile iOS & Android", "Situ vetrina", "Prugramma prufessiunale & SaaS", "Cummerciu in linea"],
      },
      {
        id: "audit",
        title: "Audit & rifondita",
        description: "Un sguardu di fora annantu à l’esistente, po un pianu per falla evulve.",
        points: [
          "Audit di codice, di prestazione è di sicurezza",
          "Audit di l’esperienza d’utilizatore",
          "Rifondita è mudernizazione d’un attrezzu esistente",
        ],
      },
      {
        id: "integration",
        title: "Integrazione",
        description: "I vostri attrezzi cunnessi trà elli : menu riscritture, più autumatizazione.",
        points: ["ERP, CRM è prugrammi di gestione", "Pagamentu è API esterne", "Assistenti è funzioni IA"],
      },
    ],
  },
  method: {
    kicker: "Metoda",
    title: "Una metoda agile, tappe chjare",
    intro:
      "Ogni tappa si compie cù un risultatu cuncretu chì voi cunvalidate. Vidite avanzà a vostra applicazione è tenite a manu annantu à e priorità.",
    deliverableLabel: "Risultatu",
    steps: [
      {
        title: "Quadru",
        description: "Attellu di scuperta : i vostri scopi, i vostri utilizatori, e vostre custrizzioni.",
        deliverable: "Perimetru funziunale è preventivu",
        duration: "1 à 2 settimane",
      },
      {
        title: "Cuncezzione",
        description: "Percorsi d’utilizatori è maquette interattive, pruvate nanzu di scrive una linea di codice.",
        deliverable: "Maquette cunvalidate è backlog urdinatu",
        duration: "2 à 4 settimane",
      },
      {
        title: "Sviluppu",
        description: "Cicli corti chì si compienu cù una dimustrazione è una versione di prova.",
        deliverable: "Una versione utilizevule à ogni ciclu",
        duration: "Cicli di 2 settimane",
      },
      {
        title: "Messa in linea",
        description: "Prove, publicazione nant’à i store è messa in pruduzzione.",
        deliverable: "Applicazione in linea è ducumentazione",
        duration: "1 à 2 settimane",
      },
      {
        title: "Seguitu & evuluzione",
        description: "Mantenimentu, survegliu è funzioni nove secondu i vostri ritorni.",
        deliverable: "Accumpagnamentu à longu andà",
        duration: "In cuntinuu",
      },
    ],
    principles: [
      { title: "Un solu interlucutore", description: "Da u primu scambiu à u mantenimentu." },
      { title: "Trasparenza", description: "Backlog spartutu è dimustrazioni regulare." },
      { title: "Codice vostru", description: "Mantenibile, ducumentatu, è ne site i pruprietarii." },
    ],
  },
  projects: {
    kicker: "Rializazioni",
    title: "Applicazioni aduprate ogni ghjornu",
    carouselLabel: "Rializazioni",
    slideLabel: "{current} nant’à {total}",
    previous: "Rializazione precedente",
    next: "Rializazione seguente",
    contextLabel: "U bisognu",
    contributionLabel: "U mo cuntributu",
    items: {
      vancelian: {
        client: "Vancelian",
        support: "Mobile & web",
        domain: "Finanza",
        context: "Un’applicazione bancaria per u grande publicu, arricchita ogni settimana senza mai interrompe u serviziu.",
        contribution:
          "Sviluppu di i percorsi conti, sparagnu, cripto è attivi numerichi, è di i simulatori di sparagnu, nant’à mobile è web.",
        impact: "Più di 100 000 utilizatori",
      },
      "pro-btp": {
        client: "PRO BTP",
        support: "Mobile",
        domain: "Prutezzione suciale",
        context: "Grandi attori di a prutezzione suciale volenu ognunu un’applicazione di mutuale à i so culori.",
        contribution:
          "Una basa cumuna declinata in applicazioni dedicate (spaziu aderente, salute) per PRO BTP, Audiens, Eiffage è Vinci.",
        impact: "Una basa, parechje applicazioni",
      },
      "oscaro-power": {
        client: "Oscaro Power",
        support: "Web & mobile",
        domain: "Energia sulare",
        context: "Vende kit sulari adattati à ogni stallazione, po seguità i clienti una volta i pannelli in serviziu.",
        contribution:
          "Buttea in linea cù un cunfiguratore di kit à misura, è un’applicazione mobile per seguità a pruduzzione è u cunsumu in tempu reale.",
      },
      cgsi: {
        client: "CGSI",
        support: "Mobile",
        domain: "Custruzzione",
        context: "Permette à i capi di cantiere di cummandà u so materiale direttamente da u terrenu.",
        contribution:
          "Applicazione mobile ligata à u prugramma di gestione ixbat : catalogu è cumande à u depositu o ind’è i furnitori.",
      },
      "pote-match": {
        client: "Pote&Match",
        support: "Mobile & web",
        domain: "Sport",
        context: "Fà campà ghjochi, prunostichi è ricumpense à i tifosi, è mustrà à i club l’impegnu di a so cumunità.",
        contribution: "Funzioni nove nant’à l’applicazione di i tifosi è nant’à u tavulinu di bordu di i club.",
      },
    },
    alts: {
      "/realisations/vancelian-accueil-full.png": "Screnu d’accolta Vancelian cù u saldu tutale è i conti",
      "/realisations/vancelian-epargne-full.png": "Screnu d’un prughjettu di sparagnu Vancelian",
      "/realisations/vancelian-simulateur-full.png": "Simulatore di sparagnu Vancelian",
      "/realisations/probtp.png": "Screnu d’accolta di l’applicazione PRO BTP",
      "/realisations/audiens-screen.jpg": "Screnu « A mo salute » di l’applicazione Audiens",
      "/realisations/msee-screen-v2.png": "Spaziu aderente di l’applicazione MSEE",
      "/realisations/oscaro-kit.png": "Pagina pruduttu d’un kit sulare nant’à a buttea Oscaro Power",
      "/realisations/oscaro-app-screen.png": "Accolta di l’applicazione di seguitu sulare",
      "/realisations/oscaro-app-suivi.png": "Seguitu in direttu di a pruduzzione sulare",
      "/realisations/ixbat-web.png": "Tavulinu di bordu di u prugramma di gestione ixbat",
      "/realisations/ixbat-screen-v3.png": "Catalogu di cumpre di l’applicazione ixbat",
      "/realisations/potematch-dashboard.png": "Tavulinu di bordu di e statistiche d’un club nant’à Pote&Match",
      "/realisations/potematch-trophees.png": "Pagina trofei è buttea di l’applicazione Pote&Match",
    },
  },
  contact: {
    title: "Avete un prughjettu d’applicazione ?",
    lead: "Femu un primu scambiu, senza impegnu.",
    footer: "© Gabriel Curinga · Ingegneru di prugrammi mobile & web",
  },
  notFound: { title: "Sta pagina ùn esiste micca.", back: "Ritornu à l’accolta" },
} satisfies Dictionary;
