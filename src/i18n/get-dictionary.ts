import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "./types";

/** Translations live in ./dictionaries/<locale>.json; `satisfies` checks each file against `Dictionary`. */
const dictionaries = {
  fr: () => import("./dictionaries/fr.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
  // TODO: relire — traduction corse à faire valider par un locuteur natif avant publication.
  co: () => import("./dictionaries/co.json").then((m) => m.default),
} satisfies Record<Locale, () => Promise<Dictionary>>;

/** Current locale from the `[lang]` root segment; 404 for anything unsupported. */
export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return locale;
}

export async function getDictionary(): Promise<Dictionary> {
  return loadDictionary(await getLocale());
}

/** For code outside the root layout's tree (metadata image routes), where root params cannot be read. */
export function loadDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
