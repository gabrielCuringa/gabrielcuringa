"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/** Id of the page section the reader is in, or `null` before the first one is reached. */
const ActiveSectionContext = createContext<string | null | undefined>(undefined);

/**
 * Tracks which `<main>` section (`section[id]`) the reader is in and shares its id with client
 * components, such as the header's navigation. A section is active while it crosses a thin band
 * just above the middle of the viewport, so exactly one section holds it at a time, the hero and
 * contact included (they simply have no menu item).
 */
export const ActiveSectionProvider = ({ children }: { children: ReactNode }) => {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // The band from 40% to 45% of the viewport's height.
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return <ActiveSectionContext value={active}>{children}</ActiveSectionContext>;
};

export function useActiveSection(): string | null {
  const active = useContext(ActiveSectionContext);
  if (active === undefined) {
    throw new Error("useActiveSection must be used inside <ActiveSectionProvider>.");
  }
  return active;
}
