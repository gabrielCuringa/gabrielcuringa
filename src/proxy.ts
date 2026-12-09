import { NextResponse, type NextRequest } from "next/server";
import { configuredLocales, defaultLocale, locales } from "@/i18n/config";

const prefixed = (pathname: string, locale: string) =>
  pathname === `/${locale}` || pathname.startsWith(`/${locale}/`);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // French is served without a prefix: /fr/... → /...
  if (prefixed(pathname, defaultLocale)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (locales.some((locale) => prefixed(pathname, locale))) return;

  // A configured but unpublished locale (/co/...) sends visitors to the French page, temporarily.
  const disabled = configuredLocales.find((locale) => prefixed(pathname, locale));
  if (disabled) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(disabled.length + 1) || "/";
    return NextResponse.redirect(url, 307);
  }

  // No prefix: render the French route while keeping the URL.
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (public assets, favicon…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
