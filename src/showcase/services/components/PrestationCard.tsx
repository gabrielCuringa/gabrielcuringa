import { Tabs } from "@base-ui/react/tabs";
import type { LucideIcon } from "lucide-react";
import type { Prestation } from "@/i18n/types";

/**
 * One service card: a compact tab with the service's icon and name; its detail shows below the row.
 * Base UI sets `data-active` on the selected one.
 */
export const PrestationCard = ({
  value,
  prestation,
  icon: Icon,
}: {
  value: number;
  prestation: Prestation;
  icon?: LucideIcon;
}) => {
  return (
    <Tabs.Tab
      value={value}
      className="group flex items-center gap-3 rounded-lg bg-surface py-2.5 pr-5 pl-2.5 text-left transition-colors duration-300 outline-none hover:bg-border focus-visible:ring-3 focus-visible:ring-ring/50 data-active:rounded-bl-none data-active:bg-ink data-active:hover:bg-ink"
    >
      {Icon && (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md rounded-bl-none bg-background text-ink transition-colors duration-300 group-data-active:bg-white/10 group-data-active:text-white">
          <Icon className="size-5" aria-hidden />
        </span>
      )}
      <span className="font-heading text-base font-semibold whitespace-nowrap text-ink group-data-active:text-white">
        {prestation.title}
      </span>
    </Tabs.Tab>
  );
};
