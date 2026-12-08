import { Tabs } from "@base-ui/react/tabs";
import type { Prestation } from "@/i18n/types";

/** One service card; it is the tab that shows the service's detail. Base UI sets `data-active` on the selected one. */
export const PrestationCard = ({ value, prestation }: { value: number; prestation: Prestation }) => {
  return (
    <Tabs.Tab
      value={value}
      className="group flex min-h-24 flex-col gap-2 rounded-xl bg-surface p-5 text-left transition-colors duration-300 outline-none hover:bg-border focus-visible:ring-3 focus-visible:ring-ring/50 data-active:rounded-bl-none data-active:bg-ink data-active:hover:bg-ink sm:p-6"
    >
      <span className="font-heading text-xl leading-tight font-semibold tracking-heading text-balance text-ink group-data-active:text-white xl:text-title-3">
        {prestation.title}
      </span>
      <span className="hidden text-small text-ink-soft group-data-active:text-on-dark-muted sm:block">
        {prestation.summary}
      </span>
    </Tabs.Tab>
  );
};
