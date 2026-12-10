import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * League Spartan as `next/og` (Satori) needs it: static TTF files read from disk at build time, since
 * next/font does not hand out font files. Used by the link preview and the icons.
 */
export async function leagueSpartanFonts() {
  const [medium, bold] = await Promise.all(
    [500, 700].map((weight) =>
      readFile(join(process.cwd(), `src/assets/fonts/LeagueSpartan-${weight}.ttf`)),
    ),
  );
  return [
    { name: "League Spartan", data: medium, weight: 500 as const, style: "normal" as const },
    { name: "League Spartan", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}
