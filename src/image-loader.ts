"use client";

import { withBasePath } from "@/i18n/config";

/**
 * next/image loader for the static export: maps a mockup and a width to the WebP that
 * scripts/optimize-images.mjs pre-rendered (`/realisations/x.png` at 640 → `/_optimized/realisations/x-640.webp`).
 * next/image only asks for the widths configured in next.config.ts, all of which exist.
 * Both are prefixed with the base path: next/image does not add it to a custom loader's URLs.
 * In development the source PNG is served as is, so no build step is needed; the width goes in a query
 * string the dev server ignores, because next/image requires each width to have its own URL.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (process.env.NODE_ENV === "development") return withBasePath(`${src}?w=${width}`);
  return withBasePath(`/_optimized${src.replace(/\.png$/, "")}-${width}.webp`);
}
