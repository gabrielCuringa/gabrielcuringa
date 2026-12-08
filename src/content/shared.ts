import {
  CodeXml,
  Plug,
  ScanSearch,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ProjectId, SkillGroupId } from "@/i18n/types";

export const contact = {
  email: "gabriel@curinga.corsica",
  phone: "+33 6 35 52 47 62",
  phoneHref: "+33635524762",
  linkedin: "https://www.linkedin.com/in/gabriel-curinga/",
  /** Shown in place of the full URL. */
  linkedinLabel: "linkedin.com/in/gabriel-curinga",
};

/**
 * Icon of each service card, in the order of `services.items`.
 * TODO: key the services by id (like `projects.items`) once en and co have the four categories.
 */
export const prestationIcons: LucideIcon[] = [CodeXml, Wrench, Plug, ScanSearch];

/** Sections linked from the header's navigation, in menu order (their `section` ids). */
export const navSections = ["services", "methode", "realisations", "competences"] as const;
export type NavSection = (typeof navSections)[number];

/** A device mockup (transparent PNG with frame and shadow), placed in the project card. */
export type Mockup = {
  src: string;
  width: number;
  height: number;
  /** Left and top edges, in % of the card's width and height. */
  left: number;
  top: number;
  /** Width, in % of the card's width. */
  size: number;
};

export type ProjectVisual = {
  id: ProjectId;
  /** Listed back to front. */
  mockups: Mockup[];
  /** Technologies shown as tags. TODO: fill in for each project. */
  stack: string[];
};

const phone = (name: string, left: number, top = -1.7, size = 42.2): Mockup => ({
  src: `/realisations/${name}.png`,
  width: 1696,
  height: 2800,
  left,
  top,
  size,
});

/** Three phones side by side. */
const phoneRow = (names: [string, string, string]) => names.map((name, i) => phone(name, [-1.4, 29.2, 59.75][i]));

/** Clients named under the hero. */
export const clients = ["Vancelian", "PRO BTP", "Audiens", "Oscaro Power", "CGSI", "Pote&Match"];

/** Visuals and non-translated data, in display order. */
export const projectVisuals: ProjectVisual[] = [
  {
    id: "vancelian",
    mockups: phoneRow(["vancelian-accueil", "vancelian-epargne", "vancelian-simulateur"]),
    stack: [],
  },
  {
    id: "pro-btp",
    mockups: phoneRow(["probtp", "audiens", "msee"]),
    stack: [],
  },
  {
    id: "oscaro-power",
    mockups: [
      { src: "/realisations/oscaro-power-web.png", width: 2220, height: 1236, left: 2, top: 19.8, size: 67.9 },
      phone("oscaro-app-accueil", 39.25, 3.4, 38),
      phone("oscaro-app-suivi", 66.4, 3.4, 38),
    ],
    stack: [],
  },
  {
    id: "cgsi",
    mockups: [
      { src: "/realisations/ixbat-web.png", width: 2220, height: 1486, left: 0.6, top: 7.9, size: 78.1 },
      phone("ixbat-app", 61.7),
    ],
    stack: [],
  },
  {
    id: "pote-match",
    mockups: [
      { src: "/realisations/potematch-dashboard.png", width: 2220, height: 1752, left: 0.6, top: 5.8, size: 70 },
      phone("potematch-trophees", 61.7),
    ],
    stack: [],
  },
];


/**
 * Skills section, in display order: each group's technologies (names, not translated) and,
 * among them, the main stack (`core`), drawn in ink.
 */
export const skillGroups: { id: SkillGroupId; tech: string[]; core: string[] }[] = [
  {
    id: "frontend",
    tech: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Angular"],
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
    tech: ["AWS", "Google Cloud Platform", "Docker", "Firebase", "Claude Code", "pen.dev"],
    core: ["Claude Code"],
  },
];
