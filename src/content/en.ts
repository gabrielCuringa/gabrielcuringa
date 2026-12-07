import type { Dictionary } from "./types";

export const en = {
  meta: {
    title: "Gabriel Curinga · Mobile & web software engineer",
    description:
      "Custom mobile apps, websites and business software, designed and built in Corsica and remotely.",
  },
  nav: {
    primary: "Main navigation",
    home: "Gabriel Curinga, back to top",
    services: "Services",
    method: "Method",
    projects: "Work",
    contact: "Get in touch",
    language: "Language",
  },
  brand: { tagline: "Software engineer · mobile & web" },
  hero: {
    kicker: "Independent software engineer",
    title: "Custom applications, built to last.",
    lead: "I design, build and evolve your mobile and web applications, from first idea to launch.",
    proof: "200,000+ daily users · banking, energy, construction",
    cta: "Let’s talk about your project",
    secondary: "See my work",
    status: "Corsica and remote",
    figure: { label: "One project, every platform", source: "1 project", ai: "AI features" },
  },
  services: {
    kicker: "Services",
    title: "What I do for you",
    footnote: "Reliable, lasting applications that grow with you.",
    items: [
      {
        id: "custom",
        title: "Custom development",
        description: "A product shaped around how you work, not the other way round.",
        points: ["iOS & Android mobile apps", "Showcase websites", "Business software & SaaS", "E-commerce"],
      },
      {
        id: "audit",
        title: "Audit & redesign",
        description: "An outside look at what you have, then a plan to move it forward.",
        points: ["Code, performance and security audit", "User experience audit", "Redesign and modernisation of an existing tool"],
      },
      {
        id: "integration",
        title: "Integration",
        description: "Your tools connected together: less re-typing, more automation.",
        points: ["ERP, CRM and management software", "Payments and third-party APIs", "AI assistants and features"],
      },
    ],
  },
  method: {
    kicker: "Method",
    title: "An agile method, clear steps",
    intro:
      "Every step ends with a concrete deliverable you sign off. You watch your application take shape and stay in control of priorities.",
    deliverableLabel: "Deliverable",
    steps: [
      {
        title: "Scoping",
        description: "Discovery workshop: your goals, your users, your constraints.",
        deliverable: "Functional scope and quote",
        duration: "1–2 weeks",
      },
      {
        title: "Design",
        description: "User journeys and interactive mockups, tested before a line of code is written.",
        deliverable: "Approved mockups and prioritised backlog",
        duration: "2–4 weeks",
      },
      {
        title: "Development",
        description: "Short cycles, each ending with a demo and a test build.",
        deliverable: "A usable version every cycle",
        duration: "2-week cycles",
      },
      {
        title: "Launch",
        description: "Testing, app store publishing and production deployment.",
        deliverable: "Live application and documentation",
        duration: "1–2 weeks",
      },
      {
        title: "Support & growth",
        description: "Maintenance, monitoring and new features driven by your feedback.",
        deliverable: "Long-term support",
        duration: "Ongoing",
      },
    ],
    principles: [
      { title: "One point of contact", description: "From the first call to maintenance." },
      { title: "Transparency", description: "Shared backlog and regular demos." },
      { title: "Your code", description: "Maintainable, documented, and yours to keep." },
    ],
  },
  projects: {
    kicker: "Work",
    title: "Applications people use every day",
    carouselLabel: "Projects",
    slideLabel: "{current} of {total}",
    previous: "Previous project",
    next: "Next project",
    contextLabel: "The need",
    contributionLabel: "What I built",
    items: {
      vancelian: {
        client: "Vancelian",
        support: "Mobile & web",
        domain: "Finance",
        context: "A consumer banking app, extended every week without ever interrupting service.",
        contribution:
          "Built the accounts, savings, crypto and digital-asset journeys, plus the savings simulators, on mobile and web.",
        impact: "100,000+ users",
      },
      "pro-btp": {
        client: "PRO BTP",
        support: "Mobile",
        domain: "Social protection",
        context: "Major social protection providers each want a health-insurance app in their own colours.",
        contribution:
          "A shared foundation turned into dedicated apps (member area, health) for PRO BTP, Audiens, Eiffage and Vinci.",
        impact: "One foundation, several apps",
      },
      "oscaro-power": {
        client: "Oscaro Power",
        support: "Web & mobile",
        domain: "Solar energy",
        context: "Sell solar kits tailored to each installation, then keep customers engaged once the panels are running.",
        contribution:
          "Online store with a custom kit configurator, and a mobile app to follow production and consumption in real time.",
      },
      cgsi: {
        client: "CGSI",
        support: "Mobile",
        domain: "Construction",
        context: "Let site managers order their equipment straight from the building site.",
        contribution:
          "Mobile app connected to the ixbat management software: catalogue and orders from the depot or suppliers.",
      },
      "pote-match": {
        client: "Pote&Match",
        support: "Mobile & web",
        domain: "Sport",
        context: "Bring games, predictions and rewards to fans, and show clubs how engaged their community is.",
        contribution: "New features in the fan app and in the clubs’ dashboard.",
      },
    },
    alts: {
      "/realisations/vancelian-accueil-full.png": "Vancelian home screen with total balance and accounts",
      "/realisations/vancelian-epargne-full.png": "Vancelian savings project screen",
      "/realisations/vancelian-simulateur-full.png": "Vancelian savings simulator",
      "/realisations/probtp.png": "PRO BTP app home screen",
      "/realisations/audiens-screen.jpg": "“My health” screen in the Audiens app",
      "/realisations/msee-screen-v2.png": "Member area in the MSEE app",
      "/realisations/oscaro-kit.png": "Solar kit product page on the Oscaro Power store",
      "/realisations/oscaro-app-screen.png": "Home screen of the solar monitoring app",
      "/realisations/oscaro-app-suivi.png": "Live solar production tracking",
      "/realisations/ixbat-web.png": "ixbat management software dashboard",
      "/realisations/ixbat-screen-v3.png": "Purchasing catalogue in the ixbat app",
      "/realisations/potematch-dashboard.png": "Club statistics dashboard on Pote&Match",
      "/realisations/potematch-trophees.png": "Trophies and shop page in the Pote&Match app",
    },
  },
  contact: {
    title: "Got an app project in mind?",
    lead: "Let’s have a first conversation, no strings attached.",
    footer: "© Gabriel Curinga · Mobile & web software engineer",
  },
  notFound: { title: "This page doesn’t exist.", back: "Back to home" },
} satisfies Dictionary;
