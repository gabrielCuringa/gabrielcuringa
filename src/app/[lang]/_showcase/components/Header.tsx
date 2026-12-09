"use client";

import { useEffect, useState } from "react";
import { buttonVariants } from "@/common/components/ui/button";
import type { Dictionary } from "@/i18n/types";
import { LocaleLink } from "@/i18n/LocaleLink";
import { navSections, type NavSection } from "@/content/shared";

import { useActiveSection } from "./ActiveSectionProvider";

import { LanguageSwitcher } from "@/common/components/LanguageSwitcher";
import { LogoAnimation } from "@/common/components/LogoAnimation";
import { MobileMenu } from "./MobileMenu";
import { cn } from "cn";

export const Header = ({
  nav,
  tagline,
}: {
  nav: Dictionary["nav"];
  tagline: string;
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active = useActiveSection();
  const labels: Record<NavSection, string> = {
    services: nav.services,
    methode: nav.method,
    realisations: nav.projects,
    competences: nav.skills,
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-background/90 backdrop-blur transition-shadow duration-300",
        scrolled && "shadow-[0_1px_0_var(--border)]",
      )}
    >
      <div className="mx-auto flex h-(--header-h) max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        {/* Only the name is the link: its accessible name ("Gabriel Curinga, back to top") then
         * contains all of the link's visible text, which voice control relies on. */}
        <div className="flex flex-col">
          <LocaleLink href="#hero" aria-label={nav.home} className="w-fit rounded-sm focus-visible:outline-offset-4">
            <LogoAnimation className="text-[26px]" />
          </LocaleLink>
          <span className="font-heading text-xs font-medium text-ink-muted">{tagline}</span>
        </div>
        <div className="flex items-center gap-3 sm:gap-4 lg:gap-8">
          <nav aria-label={nav.primary} className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navSections.map((id) => {
                const current = id === active;
                return (
                  <li key={id}>
                    <LocaleLink
                      href={`#${id}`}
                      aria-current={current ? "location" : undefined}
                      data-label={labels[id]}
                      className={cn(
                        "flex flex-col items-center rounded-xs px-1 py-2 text-base transition-colors duration-200",
                        // A hidden bold copy of the label reserves the bold width, so the menu does not
                        // shift when the item of the section in view turns bold.
                        "after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)]",
                        current ? "font-bold text-ink" : "font-medium text-ink-soft hover:text-ink",
                      )}
                    >
                      {labels[id]}
                    </LocaleLink>
                  </li>
                );
              })}
            </ul>
          </nav>
          <LanguageSwitcher label={nav.language} />
          <LocaleLink
            href="#contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "hidden h-10 rounded-md rounded-bl-none px-4 sm:inline-flex",
            )}
          >
            <span className="cap-center">{nav.contact}</span>
          </LocaleLink>
          <MobileMenu nav={nav} labels={labels} />
        </div>
      </div>
    </header>
  );
};
