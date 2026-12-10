import type { Metadata } from "next";
import { League_Spartan } from "next/font/google";
import { localePath, locales, ogImagePath, ogLocales, withBasePath } from "@/i18n/config";
import { business, contact } from "@/content/shared";
import { siteUrl } from "@/site-url";
import { linkPreviewSize } from "./og-image.png/LinkPreview";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import "../globals.css";

const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

/** Only the published locales exist: the static export has no server to render any other. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const image = { url: ogImagePath(locale), ...linkPreviewSize, alt: dict.meta.title };
  return {
    // Resolves the relative URLs below (canonical, hreflang, preview image) against the production domain.
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    // <meta name="author">, read by link previews (LinkedIn Post Inspector).
    authors: [{ name: business.name, url: contact.linkedin }],
    // Written by app/icon.png and app/apple-icon.png at build time. Next keeps icon URLs as written
    // (no metadataBase, no base path), so the base path is added here.
    icons: {
      icon: [{ url: withBasePath("/icon.png"), type: "image/png", sizes: "512x512" }],
      apple: [{ url: withBasePath("/apple-icon.png"), sizes: "180x180" }],
    },
    openGraph: {
      type: "website",
      siteName: business.name,
      title: dict.meta.title,
      description: dict.meta.description,
      url: localePath(locale),
      locale: ogLocales[locale],
      alternateLocale: locales.filter((code) => code !== locale).map((code) => ogLocales[code]),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [image],
    },
    alternates: {
      canonical: localePath(locale),
      languages: {
        ...Object.fromEntries(locales.map((code) => [code, localePath(code)])),
        "x-default": localePath("fr"),
      },
    },
  };
}

const RootLayout = async ({ children }: LayoutProps<"/[lang]">) => {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      className={`${leagueSpartan.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
};

export default RootLayout;
