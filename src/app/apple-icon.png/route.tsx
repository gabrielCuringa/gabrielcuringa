import { ImageResponse } from "next/og";
import { leagueSpartanFonts } from "@/assets/fonts/league-spartan";
import { BrandIcon } from "../_brand/BrandIcon";

/** The iOS home-screen icon, written as a PNG at build time. iOS rounds it itself: no comma corner. */
export const dynamic = "force-static";
const appleIconSize = 180;

export async function GET() {
  return new ImageResponse(<BrandIcon size={appleIconSize} corner={false} />, {
    width: appleIconSize,
    height: appleIconSize,
    fonts: await leagueSpartanFonts(),
  });
}
