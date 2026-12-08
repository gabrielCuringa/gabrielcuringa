"use client";

import { Tabs } from "@base-ui/react/tabs";
import { Repeat } from "lucide-react";
import { prestationIcons } from "@/content/shared";
import type { Dictionary } from "@/i18n/types";
import { ServiceCard } from "./ServiceCard";
import { PrestationDetail } from "./PrestationDetail";

/**
 * The services as tabs: a centred, wrapping row of compact cards, the selected service's detail below.
 * The first service is selected on load; Base UI handles roles, arrow keys and focus.
 * Selection happens on release (click, Enter or Space), not on focus: the cards behave like
 * physical buttons that sink while pressed and switch colour once let go.
 * Inactive panels are unmounted, so the detail's entrance animation replays on each change.
 */
export const ServicesShowcase = ({
  services,
}: {
  services: Dictionary["services"];
}) => {
  return (
    <Tabs.Root defaultValue={0} className="flex flex-col gap-8">
      <Tabs.List
        aria-label={services.listLabel}
        className="flex flex-wrap gap-3"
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
      {services.items.map((prestation, index) => (
        <Tabs.Panel
          key={prestation.title}
          value={index}
          className="outline-none"
        >
          <PrestationDetail prestation={prestation} />
        </Tabs.Panel>
      ))}
      <p className="flex items-center gap-2.5 border-t border-border pt-5 text-sm font-semibold text-ink">
        <Repeat className="size-4 shrink-0" aria-hidden />
        {services.agile}
      </p>
    </Tabs.Root>
  );
};
