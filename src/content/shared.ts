import type { ProjectId } from "./types";

export const contact = {
  email: "gabriel@curinga.corsica",
  phone: "+33 6 35 52 47 62",
  phoneHref: "+33635524762",
};

export type Screen = {
  src: string;
  /** Screenshots narrower than a phone screen are letterboxed on this background. */
  letterbox?: string;
};

export type ProjectVisual = {
  id: ProjectId;
  browser?: { src: string; label: string; aspect: string };
  phones: Screen[];
  /** Technologies shown as tags. TODO: fill in for each project. */
  stack: string[];
};

/** Visuals and non-translated data, in display order. Alt texts live in the dictionaries, keyed by `src`. */
export const projectVisuals: ProjectVisual[] = [
  {
    id: "vancelian",
    stack: [],
    phones: [
      {
        src: "/realisations/vancelian-accueil-full.png",
        letterbox: "bg-[linear-gradient(#3f3642,#0e0c1a)]",
      },
      {
        src: "/realisations/vancelian-epargne-full.png",
        letterbox: "bg-[linear-gradient(#69808a,#f4f6f8)]",
      },
      {
        src: "/realisations/vancelian-simulateur-full.png",
        letterbox: "bg-white",
      },
    ],
  },
  {
    id: "pro-btp",
    stack: [],
    phones: [
      { src: "/realisations/probtp.png" },
      { src: "/realisations/audiens-screen.jpg" },
      { src: "/realisations/msee-screen-v2.png" },
    ],
  },
  {
    id: "oscaro-power",
    stack: [],
    browser: {
      src: "/realisations/oscaro-kit.png",
      label: "oscaro-power.com",
      aspect: "aspect-[1024/444]",
    },
    phones: [
      { src: "/realisations/oscaro-app-screen.png" },
      { src: "/realisations/oscaro-app-suivi.png" },
    ],
  },
  {
    id: "cgsi",
    stack: [],
    browser: {
      src: "/realisations/ixbat-web.png",
      label: "ixbat",
      aspect: "aspect-[1109/625]",
    },
    phones: [{ src: "/realisations/ixbat-screen-v3.png" }],
  },
  {
    id: "pote-match",
    stack: [],
    browser: {
      src: "/realisations/potematch-dashboard.png",
      label: "Pote&Match",
      aspect: "aspect-[618/434]",
    },
    phones: [{ src: "/realisations/potematch-trophees.png" }],
  },
];
