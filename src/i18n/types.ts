/** Product categories of the projects section; their order and products are in `content/shared.ts`. */
export type CategoryId = "consumer" | "business" | "ecommerce";

export type ProjectId = "vancelian" | "pro-btp" | "oscaro-power" | "cgsi" | "pote-match" | "pourliche" | "muntalinu";

/** The applications built for each project; which project they belong to and their screens are in `content/shared.ts`. */
export type AppId =
  | "vancelian-app"
  | "vancelian-business"
  | "vancelian-customer"
  | "probtp-sante"
  | "coco"
  | "oscaro-shop"
  | "oscaro-configurator"
  | "ixbat-mobile"
  | "potematch-game"
  | "potematch-dashboard"
  | "pourliche"
  | "muntalinu";

/** Technical groups of the skills section; order and technologies are in `content/shared.ts`. */
export type SkillGroupId = "frontend" | "mobile" | "backend" | "architecture" | "quality" | "cloud";

/** A service card; selecting it shows its detail below the cards. */
export type Prestation = {
  title: string;
  /** One line under the title on the card. */
  summary: string;
  /** Pitch at the top of the service detail; keywords marked with `**…**`. */
  lead: string;
  /** The service's offer areas: a short name, then one sentence on what it covers. No `**…**` markers. */
  offers: { title: string; description: string }[];
};

export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    primary: string;
    /** Skip link, first stop of the keyboard. */
    skip: string;
    /** Name of the menu button below `lg`. */
    menu: string;
    home: string;
    services: string;
    method: string;
    projects: string;
    skills: string;
    contact: string;
    language: string;
  };
  brand: { tagline: string };
  hero: {
    kicker: string;
    status: string;
    title: string;
    lead: string;
    cta: string;
    scroll: string;
    clientsLabel: string;
  };
  services: {
    title: string;
    /** Section header description; keywords marked with `**…**`. */
    lead: string;
    /** Accessible name of the row of service cards. */
    listLabel: string;
    agile: string;
    items: Prestation[];
  };
  method: {
    title: string;
    /** Section header description; keywords marked with `**…**`. */
    intro: string;
    deliverableLabel: string;
    steps: { title: string; description: string; deliverable: string; duration: string }[];
    principles: { title: string; description: string }[];
  };
  projects: {
    title: string;
    /** Section header description; keywords marked with `**…**`. */
    lead: string;
    /** Accessible name of the row of category tabs. */
    categoriesLabel: string;
    /** Product categories: `label` on the tab (short, it must fit a phone), `title` names its carousel. */
    categories: Record<CategoryId, { label: string; title: string }>;
    /** "{current}" and "{total}" are replaced at render time. */
    slideLabel: string;
    previous: string;
    next: string;
    /** Leads a product's contribution sentence, punctuation included. */
    contributionLabel: string;
    /** Shown in place of the length for a product still being built. */
    inProgress: string;
    /** Buttons of the screens and of their full-screen view; `open` takes `{current}` and `{total}`. */
    screens: { open: string; openSingle: string; close: string; previous: string; next: string };
    /** The clients, shared by their products. */
    items: Record<
      ProjectId,
      {
        client: string;
        /** Length of the mission, e.g. "3 ans"; empty to show the client alone. */
        duration: string;
      }
    >;
    /** The products, each shown as a card in its category. Empty texts are not drawn. */
    apps: Record<
      AppId,
      {
        name: string;
        /** Length of this product's work when it differs from the client's mission (e.g. "1 an"). */
        duration?: string;
        /** "Mobile", "Web"…; empty until known. */
        support: string;
        /** What the product is for, in one sentence. */
        context: string;
        /** What was built on it. */
        contribution: string;
        /** Key facts on the product or how it was run (not technologies), drawn as ink tags. */
        tags: string[];
        /** Technical note: architecture, back-end, cross-cutting tools. */
        note: string;
        /** Describes the screens; empty when the product has none yet. */
        screensAlt: string;
      }
    >;
  };
  skills: {
    title: string;
    /** Section header description; keywords marked with `**…**`. */
    lead: string;
    /** Accessible name of each group's list of technologies; "{group}" is replaced at render time. */
    techLabel: string;
    /** Spoken after a main-stack tag (drawn in ink); there is no visible legend. */
    coreLegend: string;
    /** Group names; the technologies themselves are not translated. */
    items: Record<SkillGroupId, { title: string }>;
  };
  contact: {
    title: string;
    lead: string;
    footer: string;
    /** Read after the address link by screen readers: it opens Google Maps in a new tab. */
    newTab: string;
  };
  notFound: { title: string; back: string };
};
