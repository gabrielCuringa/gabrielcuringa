export type ServiceId = "custom" | "audit" | "integration";
export type ProjectId = "vancelian" | "pro-btp" | "oscaro-power" | "cgsi" | "pote-match";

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
    title: string;
    lead: string;
    proof: string;
    cta: string;
    secondary: string;
    status: string;
    figure: { label: string; source: string; ai: string };
  };
  services: {
    kicker: string;
    title: string;
    footnote: string;
    items: { id: ServiceId; title: string; description: string; points: string[] }[];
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
