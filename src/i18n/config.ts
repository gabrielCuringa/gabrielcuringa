/** Every locale the site has copy for: dictionaries, names and types cover all of them. */
export const configuredLocales = ["fr", "en", "co"] as const;
export type Locale = (typeof configuredLocales)[number];
export const defaultLocale: Locale = "fr";

/**
 * Configured but not published: no route, no static page, no entry in the switcher or the hreflang
 * alternates, and their URLs fall back to French. Corsican waits for a native speaker's review.
 * Empty this list to publish them again.
 */
const disabledLocales: readonly Locale[] = ["co"];

/** The published locales, the only ones routing, metadata and the language switcher use. */
export const locales: readonly Locale[] = configuredLocales.filter((locale) => !disabledLocales.includes(locale));

/**
 * Each locale's name in its own language (an endonym): the same in every locale, so it lives here and
 * not in the dictionaries. Adding a locale to `configuredLocales` makes this fail to type-check until it is named.
 */
export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  co: "Corsu",
};

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Open Graph locale codes (language_TERRITORY), for link previews. */
export const ogLocales: Record<Locale, string> = {
  fr: "fr_FR",
  en: "en_GB",
  co: "co_FR",
};

/** Public URL for a locale: French lives at the root, the others under their prefix. */
export function localePath(locale: Locale, hash = ""): string {
  const base = locale === defaultLocale ? "/" : `/${locale}`;
  return `${base}${hash}`;
}

/** The link preview served by `app/[lang]/og-image/route.tsx`, at its public URL (French without a prefix). */
export function ogImagePath(locale: Locale): string {
  return `${locale === defaultLocale ? "" : `/${locale}`}/og-image`;
}
