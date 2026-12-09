export const locales = ["fr", "en", "co"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/**
 * Each locale's name in its own language (an endonym): the same in every locale, so it lives here and
 * not in the dictionaries. Adding a locale to `locales` makes this fail to type-check until it is named.
 */
export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  co: "Corsu",
};

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Public URL for a locale: French lives at the root, the others under their prefix. */
export function localePath(locale: Locale, hash = ""): string {
  const base = locale === defaultLocale ? "/" : `/${locale}`;
  return `${base}${hash}`;
}
