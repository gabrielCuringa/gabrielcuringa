import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "@/content/fr";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import("@/content/fr").then((m) => m.fr),
  en: () => import("@/content/en").then((m) => m.en),
  co: () => import("@/content/co").then((m) => m.co),
};

/** Current locale from the `[lang]` root segment; 404 for anything unsupported. */
export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return locale;
}

export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]();
}
