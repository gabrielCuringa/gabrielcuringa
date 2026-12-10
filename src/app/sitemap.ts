import type { MetadataRoute } from "next";
import { localePath, locales } from "@/i18n/config";
import { siteUrl } from "@/site-url";

/** One entry per published locale, each listing all of them as alternates (the one-page site in every language). */
/** Written as a file at build time: the static export has no server. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((code) => [code, `${siteUrl}${localePath(code)}`]),
  );
  return locales.map((locale) => ({
    url: `${siteUrl}${localePath(locale)}`,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
