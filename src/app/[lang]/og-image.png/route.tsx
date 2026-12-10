import { ImageResponse } from "next/og";
import { leagueSpartanFonts } from "@/assets/fonts/league-spartan";
import { business } from "@/content/shared";
import { hasLocale, locales } from "@/i18n/config";
import { loadDictionary } from "@/i18n/get-dictionary";
import { LinkPreview, linkPreviewSize } from "./LinkPreview";

/**
 * The link preview declared by the layout's metadata (Open Graph and X), written as a PNG file at build
 * time (one per locale). A plain route handler rather than the `opengraph-image` convention, whose
 * automatic tag would point French to /fr/…, a path the export moves to the root.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/og-image.png">) {
  const { lang } = await params;
  const dict = await loadDictionary(hasLocale(lang) ? lang : "fr");

  return new ImageResponse(
    (
      <LinkPreview
        name={business.name}
        title={dict.hero.title}
        caption={`${dict.brand.tagline} · ${dict.hero.status}`}
      />
    ),
    {
      ...linkPreviewSize,
      fonts: await leagueSpartanFonts(),
    },
  );
}
