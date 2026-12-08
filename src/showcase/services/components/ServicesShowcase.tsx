"use client";

import { Tabs } from "@base-ui/react/tabs";
import { Repeat } from "lucide-react";
import type { Dictionary } from "@/i18n/types";
import { PrestationCard } from "./PrestationCard";
import { PrestationDetail } from "./PrestationDetail";

/**
 * The services as tabs: a centred row of cards, the selected service's detail below.
 * The first service is selected on load; Base UI handles roles, arrow keys and focus,
 * and arrow keys select as they move (the detail is light enough to swap on focus).
 * Inactive panels are unmounted, so the detail's entrance animation replays on each change.
 */
export const ServicesShowcase = ({ services }: { services: Dictionary["services"] }) => {
  return (
    <Tabs.Root defaultValue={0} className="flex flex-col gap-12 lg:gap-16">
      <Tabs.List
        activateOnFocus
        aria-label={services.listLabel}
        className="mx-auto grid w-full grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
      >
        {services.items.map((prestation, index) => (
          <PrestationCard key={prestation.title} value={index} prestation={prestation} />
        ))}
      </Tabs.List>
      {services.items.map((prestation, index) => (
        <Tabs.Panel key={prestation.title} value={index} className="outline-none">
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
