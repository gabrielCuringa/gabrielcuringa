export type ProjectId = "vancelian" | "pro-btp" | "oscaro-power" | "cgsi" | "pote-match";

/** A service in the services list; selecting it swaps the section copy for its detail. */
export type Prestation = {
  title: string;
  /** One line under the title in the list. */
  summary: string;
  /** Replaces the hero lead when the service is selected. */
  lead: string;
  benefits: string[];
};

export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    primary: string;
    home: string;
    services: string;
    method: string;
    projects: string;
    contact: string;
    language: string;
  };
  brand: { tagline: string };
  hero: {
    kicker: string;
    /** One line each; joined with commas. */
    title: string[];
    lead: string;
    cta: string;
    status: string;
    clientsLabel: string;
    /** The "one contact, every skill" panel next to the slogan. */
    visual: {
      /** Text alternative for the whole panel. */
      label: string;
      kicker: string;
      title: string;
      center: string;
      /** Six skills, in the order of `heroSkills` in content/shared.ts. */
      chips: string[];
      stats: { value: string; label: string }[];
    };
  };
  services: {
    kicker: string;
    title: string;
    /** Shown under the title while no service is selected. */
    lead: string;
    listLabel: string;
    /** "{current}" and "{total}" are replaced at render time. */
    position: string;
    agile: string;
    items: Prestation[];
  };
  method: {
    kicker: string;
    title: string;
    intro: string;
    deliverableLabel: string;
    steps: { title: string; description: string; deliverable: string; duration: string }[];
    principles: { title: string; description: string }[];
  };
  projects: {
    kicker: string;
    title: string;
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
  contact: { title: string; lead: string; footer: string };
  notFound: { title: string; back: string };
};
