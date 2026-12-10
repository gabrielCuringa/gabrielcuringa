import { ImageResponse } from "next/og";
import { leagueSpartanFonts } from "@/assets/fonts/league-spartan";
import { BrandIcon } from "../_brand/BrandIcon";

/**
 * The favicon, written as a PNG file at build time. A route rather than the `icon` file convention:
 * the convention's file has no extension (GitHub Pages would not serve it as an image) and its link
 * misses the base path. The `[lang]` layout's metadata declares it.
 */
export const dynamic = "force-static";
const iconSize = 512;

export async function GET() {
  return new ImageResponse(<BrandIcon size={iconSize} />, {
    width: iconSize,
    height: iconSize,
    fonts: await leagueSpartanFonts(),
  });
}
