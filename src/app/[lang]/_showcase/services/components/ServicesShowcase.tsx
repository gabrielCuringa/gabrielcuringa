"use client";

import { Tabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import { ArrowDown, Repeat } from "lucide-react";
import { prestationIcons } from "@/content/shared";
import type { Dictionary } from "@/i18n/types";
import { LocaleLink } from "@/i18n/LocaleLink";
import { ServiceCard } from "./ServiceCard";
import { PrestationDetail } from "./PrestationDetail";

/**
 * Entrance of the selected detail: a fade and a short slide from the side of the chosen card,
 * decelerating (ease-out-expo), slightly after the old detail starts fading. Reduced motion keeps the fade.
 */
const enter = cn(
  "not-data-hidden:animate-in not-data-hidden:fade-in not-data-hidden:fill-mode-both",
  "not-data-hidden:delay-75 not-data-hidden:duration-450 not-data-hidden:ease-out-expo",
  // Behind motion-safe: a motion-reduce reset would lose to the more specific data-attribute selector.
  "motion-safe:data-[activation-direction=right]:slide-in-from-right-[20px] motion-safe:data-[activation-direction=left]:slide-in-from-left-[20px]",
  "motion-safe:data-[activation-direction=down]:slide-in-from-bottom-[12px] motion-safe:data-[activation-direction=up]:slide-in-from-top-[12px]",
);

/**
 * The services as tabs: the cards and the selected service's detail share one surface, so the choice
 * and its content read as a single object. Cards are a 2×2 grid up to `lg`, then one row.
 * The first service is selected on load; Base UI handles roles, arrow keys and focus.
 * Selection happens on release (click, Enter or Space), not on focus: the cards behave like
 * physical buttons that sink while pressed and switch colour once let go.
 * Every panel stays mounted in the same grid cell, so the surface always takes the height of the
 * tallest one and never resizes on a change; inactive panels are `invisible` (out of the tab order
 * and the accessibility tree). On a change the old detail fades out fast and the new one arrives from
 * the side of the chosen card (Base UI's `data-activation-direction`).
 */
export const ServicesShowcase = ({
  services,
}: {
  services: Dictionary["services"];
}) => {
  return (
    <Tabs.Root defaultValue={0} className="flex flex-col gap-6">
      {/* 6px inset: card radius (18px) + inset = container radius (24px), so the corners stay concentric. */}
      <div className="rounded-xl rounded-bl-none bg-surface p-1.5">
        <Tabs.List
          aria-label={services.listLabel}
          className="grid grid-cols-2 gap-1.5 lg:flex lg:flex-wrap"
        >
          {services.items.map((prestation, index) => (
            <ServiceCard
              key={prestation.title}
              value={index}
              prestation={prestation}
              icon={prestationIcons[index]}
            />
          ))}
        </Tabs.List>
        <div className="grid">
          {services.items.map((prestation, index) => (
            <Tabs.Panel
              key={prestation.title}
              value={index}
              keepMounted
              // Base UI hides inactive panels with `hidden` (display: none). Drop it so they keep their
              // room in the grid cell; `data-hidden` stays for styling and `invisible` hides them instead.
              render={(props) => <div {...props} hidden={undefined} />}
              className={cn(
                "group/panel col-start-1 row-start-1 outline-none",
                // Hidden panels keep their room (they set the height) but cannot be seen or reached.
                // Exit: a 150ms fade, then `invisible` once it is over (visibility waits for the fade).
                "data-hidden:invisible data-hidden:animate-out data-hidden:fade-out data-hidden:fill-mode-forwards data-hidden:duration-150 data-hidden:ease-out",
                "[transition:visibility_0s_linear_150ms] not-data-hidden:[transition:none]",
                enter,
              )}
            >
              <PrestationDetail prestation={prestation} />
            </Tabs.Panel>
          ))}
        </div>
      </div>
      {/* The agile promise in one line, leading to the method section right below for the details. */}
      <LocaleLink
        href="#methode"
        className="group flex w-fit items-start gap-2.5 self-start rounded-xs text-sm font-semibold text-ink-soft outline-none transition-colors duration-300 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <Repeat className="mt-0.5 size-4 shrink-0" aria-hidden />
        {/* The arrow follows the last word, so it stays next to the text when the line wraps. */}
        <span className="text-pretty">
          <span className="underline decoration-border decoration-[1.5px] underline-offset-[5px] transition-colors duration-300 group-hover:decoration-ink">
            {services.agile}
          </span>
          <ArrowDown
            className="ml-1.5 inline size-4 align-[-3px] transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:group-hover:translate-y-0"
            aria-hidden
          />
        </span>
      </LocaleLink>
    </Tabs.Root>
  );
};
