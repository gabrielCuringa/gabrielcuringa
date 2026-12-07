import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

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

  // No prefix: render the French route while keeping the URL.
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (public assets, favicon…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
