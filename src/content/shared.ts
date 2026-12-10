import {
  CodeXml,
  Plug,
  ScanSearch,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { AppId, CategoryId, ProjectId, SkillGroupId } from "@/i18n/types";

export const contact = {
  email: "gabriel@curinga.corsica",
  phone: "+33 6 35 52 47 62",
  phoneHref: "+33635524762",
  linkedin: "https://www.linkedin.com/in/gabriel-curinga/",
  /** Shown in place of the full URL. */
  linkedinLabel: "linkedin.com/in/gabriel-curinga",
  /** The workplace, shown in the contact panel and given to search engines (structured data). */
  address: {
    place: "AVVIà Tiers lieu – A VELA",
    street: "Port de Toga",
    postalCode: "20200",
    city: "Bastia",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=AVVI%C3%A0%20A%20VELA%2C%20Port%20de%20Toga%2C%2020200%20Bastia",
  },
};

/** Where the business is and works, for the structured data (schema.org names, not shown on the page). */
export const business = {
  name: "Gabriel Curinga",
  region: "Corse",
  country: "FR",
  /** Its street address is `contact.address`. */
  /** Corsica on site; France and beyond remotely. */
  areaServed: ["Corse", "France"],
};

/**
 * Icon of each service card, in the order of `services.items`.
 * TODO: key the services by id (like `projects.items`) once en and co have the four categories.
 */
export const prestationIcons: LucideIcon[] = [
  CodeXml,
  Wrench,
  Plug,
  ScanSearch,
];

/** Sections linked from the header's navigation, in menu order (their `section` ids). */
export const navSections = [
  "services",
  "methode",
  "realisations",
  "competences",
] as const;
export type NavSection = (typeof navSections)[number];

/** A device mockup (transparent PNG with frame and shadow), placed in the project card. */
export type Mockup = {
  src: string;
  width: number;
  height: number;
  /** Phones and browser windows each have their own size on the stage (see `MockupStage`). */
  kind: "phone" | "browser";
};

/** A product: the client it was built for, its own technologies and its screens. */
export type Product = {
  id: AppId;
  client: ProjectId;
  /** The product's own technologies (cross-cutting ones go in its technical note). */
  tech: string[];
  /** Listed left to right; empty until screens exist (the stage then stays empty). */
  mockups: Mockup[];
  /** Still being built: the card says so in place of the length, and its (blurred) screens do not open. */
  inProgress?: boolean;
};

/** Phone mockups: transparent 1696 × 2800 PNGs with their frame and shadow. */
const phones = (...names: string[]): Mockup[] =>
  names.map((name) => ({
    src: `/realisations/${name}.png`,
    width: 1696,
    height: 2800,
    kind: "phone",
  }));

/** A browser-window mockup. */
const browser = (name: string, width: number, height: number): Mockup[] => [
  { src: `/realisations/${name}.png`, width, height, kind: "browser" },
];

/** Clients named under the hero. */
export const clients = [
  "Vancelian",
  "PRO BTP",
  "Audiens",
  "Oscaro Power",
  "CGSI",
  "Pote&Match",
];

/** Products in display order within their category. */
const products = {
  "vancelian-app": {
    client: "vancelian",
    tech: ["Flutter"],
    mockups: phones(
      "vancelian-accueil",
      "vancelian-epargne",
      "vancelian-simulateur",
    ),
  },
  "probtp-sante": {
    client: "pro-btp",
    tech: ["Swift", "Java", "Flutter"],
    mockups: phones("probtp", "msee", "audiens"),
  },
  coco: {
    client: "oscaro-power",
    tech: ["Flutter"],
    mockups: phones("oscaro-app-accueil", "oscaro-app-suivi"),
  },
  "potematch-game": {
    client: "pote-match",
    tech: ["Next.js"],
    mockups: phones(
      "potematch-trophees",
      "potematch-matchs",
      "potematch-classement-cdm",
    ),
  },
  "vancelian-business": { client: "vancelian", tech: ["Next.js"], mockups: [] },
  "vancelian-customer": { client: "vancelian", tech: [], mockups: [] },
  "ixbat-mobile": {
    client: "cgsi",
    tech: ["Flutter"],
    mockups: phones("ixbat-app"),
  },
  "potematch-dashboard": {
    client: "pote-match",
    tech: ["Next.js"],
    mockups: browser("potematch-admin", 2220, 1361),
  },
  pourliche: {
    client: "pourliche",
    tech: ["Angular", "Supabase"],
    mockups: phones("pourliche-services", "pourliche-equipe"),
  },
  "oscaro-shop": {
    client: "oscaro-power",
    tech: [],
    mockups: browser("oscaro-power-web", 2220, 1236),
  },
  "oscaro-configurator": {
    client: "oscaro-power",
    tech: ["React"],
    mockups: [
      ...browser("oscaro-configurateur-3d", 2220, 1445),
      ...browser("oscaro-configurateur-calepinage", 2220, 1513),
    ],
  },
  muntalinu: {
    client: "muntalinu",
    tech: ["Next.js"],
    mockups: browser("muntalinu-accueil", 2220, 1579),
    inProgress: true,
  },
} satisfies Record<AppId, Omit<Product, "id">>;

const pick = (...ids: AppId[]): Product[] =>
  ids.map((id) => ({ id, ...products[id] }) as Product);

/** The projects section's categories, in tab order, each with its products in display order. */
export const productCategories: { id: CategoryId; products: Product[] }[] = [
  {
    id: "consumer",
    products: pick(
      "vancelian-app",
      "coco",
      "oscaro-configurator",
      "potematch-game",
      "probtp-sante",
    ),
  },
  {
    id: "business",
    products: pick(
      "vancelian-business",
      "vancelian-customer",
      "ixbat-mobile",
      "potematch-dashboard",
      "pourliche",
    ),
  },
  { id: "ecommerce", products: pick("oscaro-shop", "muntalinu") },
];

/**
 * Skills section, in display order: each group's technologies (names, not translated) and,
 * among them, the main stack (`core`), drawn in ink.
 */
export const skillGroups: {
  id: SkillGroupId;
  tech: string[];
  core: string[];
}[] = [
  {
    id: "frontend",
    tech: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Angular",
    ],
    core: ["TypeScript", "React", "Next.js"],
  },
  {
    id: "mobile",
    tech: ["Flutter", "Swift", "Kotlin", "Java", "Gradle", "CocoaPods"],
    core: ["Flutter"],
  },
  {
    id: "backend",
    tech: ["Node.js", "Nest.js", "API REST", "SQL", "PostgreSQL", "MongoDB"],
    core: ["Nest.js", "SQL", "PostgreSQL"],
  },
  {
    id: "architecture",
    tech: [
      "Clean Architecture",
      "Domain-Driven Design",
      "Event-Driven",
      "Microservices",
      "RabbitMQ",
      "Monorepo (pnpm, Turbopack, melos)",
      "TanStack Query",
      "BLoC",
      "SSE",
    ],
    core: ["Clean Architecture", "Domain-Driven Design"],
  },
  {
    id: "quality",
    tech: [
      "Playwright",
      "Jest",
      "Vitest",
      "Patrol",
      "GitHub Actions",
      "Bitbucket Pipelines",
      "Fastlane",
      "Sentry",
      "Datadog",
      "Sonar",
    ],
    core: [],
  },
  {
    id: "cloud",
    tech: [
      "AWS",
      "Google Cloud Platform",
      "Docker",
      "Firebase",
      "Claude Code",
      "pen.dev",
    ],
    core: ["Claude Code"],
  },
];
