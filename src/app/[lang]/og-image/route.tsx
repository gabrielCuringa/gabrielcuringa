import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { business } from "@/content/shared";
import { hasLocale, locales } from "@/i18n/config";
import { loadDictionary } from "@/i18n/get-dictionary";
import { LinkPreview, linkPreviewSize } from "./LinkPreview";

/**
 * The link preview declared by the layout's metadata (Open Graph and X), as a PNG.
 * A plain route handler rather than the `opengraph-image` convention, whose automatic tag would point
 * French to /fr/…, a URL the proxy redirects.
 */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const font = (weight: number) =>
  readFile(join(process.cwd(), `src/assets/fonts/LeagueSpartan-${weight}.ttf`));

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/og-image">) {
  const { lang } = await params;
  const dict = await loadDictionary(hasLocale(lang) ? lang : "fr");
  const [medium, bold] = await Promise.all([font(500), font(700)]);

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
      // Rendered on request (it reads the locale param): let browsers and the CDN keep it for a day,
      // and serve the stale copy for a week while it renders again after a copy change.
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
      fonts: [
        { name: "League Spartan", data: medium, weight: 500, style: "normal" },
        { name: "League Spartan", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
