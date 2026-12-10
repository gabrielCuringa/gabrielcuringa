"use client";

import { createContext, useContext, type ReactNode } from "react";
import { localePath, withBasePath, type Locale } from "./config";

const LocaleContext = createContext<Locale | null>(null);

/** Makes the page's locale available to client components. Set once, in the `[lang]` layout. */
export const LocaleProvider = ({ locale, children }: { locale: Locale; children: ReactNode }) => {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
};

export function useLocale(): Locale {
  const locale = useContext(LocaleContext);
  if (!locale) throw new Error("useLocale must be used inside <LocaleProvider>.");
  return locale;
}

/**
 * Maps a site-relative href to the current locale's URL, under the base path: "/" → the locale's home,
 * "#contact" or "/#contact" → that anchor on it. Any other href is returned unchanged.
 */
export function toLocaleHref(locale: Locale, href: string): string {
  if (href === "/") return withBasePath(localePath(locale));
  if (href.startsWith("#")) return withBasePath(localePath(locale, href));
  if (href.startsWith("/#")) return withBasePath(localePath(locale, href.slice(1)));
  return href;
}

export function useLocaleHref(href: string): string {
  return toLocaleHref(useLocale(), href);
}
