"use client";

import { Tabs } from "@base-ui/react/tabs";
import type { ReactNode } from "react";
import { cn } from "cn";

export type SegmentedTab = {
  id: string;
  label: string;
  /** Shown after the label, e.g. how many items the tab holds. */
  count?: number;
  content: ReactNode;
};

/**
 * Tabs drawn as a segmented control on a Very Light Grey track: the selected segment turns ink with the
 * comma corner. Full width below `sm` (the segments share it), fitted to the labels above.
 * Base UI handles roles, arrow keys and focus. Given a fixed height (`className`), the selected panel
 * fills what the control leaves.
 */
export const SegmentedTabs = ({
  label,
  tabs,
  className,
}: {
  /** Accessible name of the row of tabs. */
  label: string;
  tabs: SegmentedTab[];
  className?: string;
}) => {
  return (
    <Tabs.Root defaultValue={tabs[0]?.id} className={cn("flex flex-col gap-6", className)}>
      <Tabs.List
        aria-label={label}
        className="flex w-full gap-1 self-start rounded-lg rounded-bl-none bg-surface p-1 sm:w-auto"
      >
        {tabs.map((tab) => (
          <Tabs.Tab
            key={tab.id}
            value={tab.id}
            className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-semibold whitespace-nowrap text-ink-soft transition-colors duration-200 not-data-active:hover:text-ink data-active:rounded-bl-none data-active:bg-ink data-active:text-white sm:flex-none sm:px-4"
          >
            {tab.label}
            {tab.count !== undefined && <span className="font-medium tabular-nums opacity-60">{tab.count}</span>}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {tabs.map((tab) => (
        <Tabs.Panel key={tab.id} value={tab.id} className="flex flex-1 flex-col rounded-lg focus-visible:outline-offset-4">
          {tab.content}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
};
