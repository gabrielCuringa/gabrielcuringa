/**
 * The widths every mockup is pre-rendered at (scripts/optimize-images.mjs), which are also the only
 * widths next/image asks for (next.config.ts: deviceSizes + imageSizes). Keep them in one place.
 */
export const imageWidths = [320, 640, 960, 1280, 1920];
