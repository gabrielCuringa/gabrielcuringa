"use client";

/**
 * next/image loader for the static export: maps a mockup and a width to the WebP that
 * scripts/optimize-images.mjs pre-rendered (`/realisations/x.png` at 640 → `/_optimized/realisations/x-640.webp`).
 * next/image only asks for the widths configured in next.config.ts, all of which exist.
 * In development the source PNG is served as is, so no build step is needed; the width goes in a query
 * string the dev server ignores, because next/image requires each width to have its own URL.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return `/_optimized${src.replace(/\.png$/, "")}-${width}.webp`;
}
