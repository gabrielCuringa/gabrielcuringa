import { Tabs } from "@base-ui/react/tabs";
import type { LucideIcon } from "lucide-react";
import type { Prestation } from "@/i18n/types";
import { cn } from "@/lib/utils";

/**
 * One service card: a compact tab with the service's icon and name; its detail shows below the row.
 * It behaves like a stylised physical button. Pressed (`:active`), it sinks in 100 ms. Released,
 * Base UI selects it (`data-active`): the colours switch in 150 ms while the card springs back
 * with a slight overshoot. The press and release timings differ, so each state sets its own transition.
 */
export const ServiceCard = ({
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
      className={cn(
        "group flex items-center gap-3 rounded-lg bg-surface py-2.5 pr-5 pl-2.5 text-left outline-none select-none",
        "hover:bg-border focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-active:rounded-bl-none data-active:bg-ink data-active:hover:bg-ink",
        // Release: quick colour switch, springy return to full size.
        "[transition:scale_350ms_var(--ease-spring),background-color_150ms_ease-out,border-radius_150ms_ease-out]",
        // Press: sink fast and stay down while held.
        "active:scale-95 active:[transition:scale_100ms_ease-out,background-color_150ms_ease-out]",
        "motion-reduce:active:scale-100",
      )}
    >
      {Icon && (
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md rounded-bl-none bg-background text-ink transition-colors duration-150 ease-out group-data-active:bg-white/10 group-data-active:text-white">
          <Icon className="size-5" aria-hidden />
        </span>
      )}
      <span className="font-heading text-base font-semibold whitespace-nowrap text-ink transition-colors duration-150 ease-out group-data-active:text-white">
        {prestation.title}
      </span>
    </Tabs.Tab>
  );
};
