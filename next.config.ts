import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { imageWidths } from "./scripts/image-widths.mjs";

/**
 * The site is a static export for GitHub Pages: no server, so no proxy, no image optimisation server and
 * no Cache Components (unsupported with `output: "export"`). Mockups go through `src/image-loader.ts`.
 */
const base: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/image-loader.ts",
    deviceSizes: imageWidths.slice(1),
    imageSizes: imageWidths.slice(0, 1),
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function config(phase: string): NextConfig {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return base;
  // In development, mirror what scripts/finalize-export.mjs does to the export: French at the root.
  return {
    ...base,
    output: undefined,
    async rewrites() {
      return [
        { source: "/", destination: "/fr" },
        { source: "/og-image.png", destination: "/fr/og-image.png" },
      ];
    },
  };
}
