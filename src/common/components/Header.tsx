"use client";

import { useEffect, useState } from "react";
import { buttonVariants } from "@/common/components/ui/button";
import type { Dictionary } from "@/i18n/types";
import { localePath, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LogoAnimation } from "./LogoAnimation";

export function Header({
  locale,
  nav,
  tagline,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
  tagline: string;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { hash: "#services", label: nav.services },
    { hash: "#methode", label: nav.method },
    { hash: "#realisations", label: nav.projects },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-background/90 backdrop-blur transition-shadow duration-300",
        scrolled && "shadow-[0_1px_0_var(--border)]",
      )}
    >
      <div className="mx-auto flex h-(--header-h) max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <a
          href={localePath(locale, "#hero")}
          aria-label={nav.home}
          className="flex flex-col rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <LogoAnimation className="text-[26px]" />
          <span className="font-heading text-xs font-medium text-muted-foreground">
            {tagline}
          </span>
        </a>
        <div className="flex items-center gap-4 lg:gap-8">
          <nav aria-label={nav.primary} className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {links.map((link) => (
                <li key={link.hash}>
                  <a
                    href={localePath(locale, link.hash)}
                    className="text-sm font-medium text-ink-soft transition-colors hover:text-ink focus-visible:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitcher locale={locale} label={nav.language} />
          <a
            href={localePath(locale, "#contact")}
            className={cn(
              buttonVariants({ size: "lg" }),
              "hidden h-10 rounded-[14px] rounded-bl-none px-4 sm:inline-flex",
            )}
          >
            {nav.contact}
          </a>
        </div>
      </div>
    </header>
  );
}
