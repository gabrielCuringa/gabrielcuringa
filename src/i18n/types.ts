export type ProjectId = "vancelian" | "pro-btp" | "oscaro-power" | "cgsi" | "pote-match";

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
    secondary: string;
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
    carouselLabel: string;
    /** "{current}" and "{total}" are replaced at render time. */
    slideLabel: string;
    previous: string;
    next: string;
    contextLabel: string;
    contributionLabel: string;
    items: Record<
      ProjectId,
      {
        client: string;
        support: string;
        domain: string;
        context: string;
        contribution: string;
        impact?: string;
        /** Describes the project visual (exported from the design file). */
        visualAlt: string;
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
  contact: { title: string; lead: string; footer: string };
  notFound: { title: string; back: string };
};
