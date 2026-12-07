import type { ProjectId } from "@/i18n/types";

export const contact = {
  email: "gabriel@curinga.corsica",
  phone: "+33 6 35 52 47 62",
  phoneHref: "+33635524762",
};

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
 * Skills orbiting the semicolon in the hero panel, in the order of the dictionary's `hero.visual.chips`.
 * `x`/`y` place each chip's centre, in % of the panel (540 × 640 in the design).
 */
export const heroSkills = [
  { icon: "repeat", x: 19.6, y: 33.6 },
  { icon: "smartphone", x: 73.4, y: 35 },
  { icon: "monitor", x: 20.9, y: 51.6 },
  { icon: "shopping-cart", x: 81.2, y: 51.6 },
  { icon: "scan-search", x: 19.6, y: 68.3 },
  { icon: "plug", x: 80.5, y: 68.3, highlight: true },
] as const;
