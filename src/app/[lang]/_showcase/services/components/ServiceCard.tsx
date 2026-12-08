import { Tabs } from "@base-ui/react/tabs";
import type { LucideIcon } from "lucide-react";
import type { Prestation } from "@/i18n/types";
import { cn } from "cn";

/**
 * One service card: a compact tab with the service's icon and name; its detail shows below the row.
 * It behaves like a stylised physical button. Pressed (`:active`), it sinks in 100 ms. Released,
 * Base UI selects it (`data-active`): the colours switch in 75 ms while the card springs back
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
        "group flex min-h-11 items-center gap-2.5 rounded-lg py-2 pr-3 pl-2 text-left outline-none select-none sm:gap-3 sm:py-2.5 sm:pr-5 sm:pl-2.5",
        // At rest the card is part of the shared surface; hover lifts it to white, selection to ink.
        "hover:bg-background focus-visible:ring-3 focus-visible:ring-ring/50",
        "data-active:rounded-bl-none data-active:bg-ink data-active:hover:bg-ink",
        // Release: quick colour switch, springy return to full size.
        "[transition:scale_350ms_var(--ease-spring),background-color_75ms_ease-out,border-radius_75ms_ease-out]",
        // Press: sink fast and stay down while held.
        "active:scale-95 active:[transition:scale_100ms_ease-out,background-color_75ms_ease-out]",
        "motion-reduce:active:scale-100",
      )}
    >
      {/* Below 360px the name needs the room more than the icon does. */}
      {Icon && (
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md rounded-bl-none bg-background text-ink transition-colors duration-75 ease-out group-hover:bg-surface group-data-active:bg-white/10 group-data-active:text-white group-data-active:group-hover:bg-white/10 max-[359px]:hidden sm:size-10">
          <Icon className="size-5" aria-hidden />
        </span>
      )}
      <span className="min-w-0 font-heading text-sm leading-tight font-semibold hyphens-auto text-ink sm:text-base sm:whitespace-nowrap sm:hyphens-none transition-colors duration-75 ease-out group-data-active:text-white">
        {prestation.title}
      </span>
    </Tabs.Tab>
  );
};
