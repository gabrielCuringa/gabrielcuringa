"use client";

import { Tabs } from "@base-ui/react/tabs";
import type { ReactNode } from "react";
import { cn } from "cn";
import { SurfaceTab } from "./SurfaceTab";

export type SurfaceTabItem = {
  id: string;
  label: string;
  /** Shown after the label, e.g. how many items the tab holds. */
  count?: number;
  content: ReactNode;
};

/**
 * A choice between a few views, drawn like the services' tabs: label-only cards on a Very Light Grey
 * surface. Below `sm` the surface takes the full width and the cards share it, each at least as wide as
 * its longest word: a label wraps between words or after a hyphen (« E-/commerce »), never inside a word,
 * and is never clipped. From `sm` the surface fits the cards, on one line.
 * Base UI handles roles, arrow keys and focus.
 */
export const SurfaceTabs = ({
  label,
  tabs,
  className,
}: {
  /** Accessible name of the row of tabs. */
  label: string;
  tabs: SurfaceTabItem[];
  className?: string;
}) => {
  return (
    <Tabs.Root defaultValue={tabs[0]?.id} className={cn("flex flex-col gap-6", className)}>
      <div className="w-full self-start rounded-xl rounded-bl-none bg-surface p-1.5 sm:w-auto">
        <Tabs.List aria-label={label} className="grid grid-flow-col gap-1.5 sm:flex">
          {tabs.map((tab) => (
            <SurfaceTab
              key={tab.id}
              value={tab.id}
              label={tab.label}
              count={tab.count}
              className="min-w-0 justify-center px-2 text-center sm:justify-start sm:px-5 sm:text-left"
              labelClassName="hyphens-manual"
            />
          ))}
        </Tabs.List>
      </div>
      {tabs.map((tab) => (
        <Tabs.Panel key={tab.id} value={tab.id} className="flex flex-1 flex-col rounded-lg focus-visible:outline-offset-4">
          {tab.content}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
};
