"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { buttonVariants } from "@/common/components/ui/button";
import { navSections, type NavSection } from "@/content/shared";
import { LocaleLink } from "@/i18n/LocaleLink";
import type { Dictionary } from "@/i18n/types";
import { cn } from "cn";
import { useActiveSection } from "./ActiveSectionProvider";

/**
 * The section links below `lg`, where the header has no room for them: a menu button that opens a
 * panel under the header (a disclosure, not a modal: the page stays usable). Escape closes it and
 * returns focus to the button; following a link, tapping outside or widening past `lg` closes it too.
 */
export const MobileMenu = ({
  nav,
  labels,
}: {
  nav: Dictionary["nav"];
  labels: Record<NavSection, string>;
}) => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);
  const Icon = open ? X : Menu;

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex size-10 items-center justify-center rounded-md bg-surface text-ink transition-colors duration-200 hover:bg-ink hover:text-white aria-expanded:bg-ink aria-expanded:text-white"
      >
        <Icon className="size-5" aria-hidden />
        <span className="sr-only">{nav.menu}</span>
      </button>
      {/* Positioned against the sticky header, so it hangs right under it. */}
      <nav
        id={panelId}
        aria-label={nav.primary}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-border bg-background animate-in fade-in slide-in-from-top-2 duration-300 ease-out-expo motion-reduce:animate-none"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pt-2 pb-6 md:px-8">
          <ul className="flex flex-col">
            {navSections.map((id) => (
              <li key={id} className="border-b border-border">
                <LocaleLink
                  href={`#${id}`}
                  onClick={close}
                  aria-current={id === active ? "location" : undefined}
                  className={cn(
                    "flex min-h-14 items-center font-heading text-2xl leading-tight transition-colors",
                    id === active
                      ? "font-bold text-ink"
                      : "font-semibold text-ink-soft hover:text-ink",
                  )}
                >
                  {labels[id]}
                </LocaleLink>
              </li>
            ))}
          </ul>
          <LocaleLink
            href="#contact"
            onClick={close}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 rounded-md rounded-bl-none text-base",
            )}
          >
            <span className="cap-center">{nav.contact}</span>
          </LocaleLink>
        </div>
      </nav>
    </div>
  );
};
