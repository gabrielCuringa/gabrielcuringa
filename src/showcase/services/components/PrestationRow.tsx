import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Prestation } from "@/i18n/types";
import { cn } from "@/lib/utils";

/** One service in the hero list. A toggle: pressing it again goes back to the default hero. */
export function PrestationRow({
  prestation,
  number,
  selected,
  controls,
  onToggle,
}: {
  prestation: Prestation;
  number: string;
  selected: boolean;
  /** Id of the hero copy this row updates. */
  controls: string;
  onToggle: () => void;
}) {
  const Arrow = selected ? ArrowRight : ArrowUpRight;
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-controls={controls}
      onClick={onToggle}
      className={cn(
        "group flex w-full items-center gap-5 p-5 text-left transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        selected
          ? "rounded-[18px] rounded-bl-none bg-ink"
          : "border-t border-border hover:bg-surface",
      )}
    >
      <span className="w-[22px] shrink-0 font-heading text-[15px] font-semibold text-muted-foreground">{number}</span>
      <span className="flex flex-1 flex-col gap-1.5">
        <span
          className={cn(
            "font-heading text-2xl font-semibold tracking-[-0.02em] xl:text-[26px]",
            selected ? "text-white" : "text-ink",
          )}
        >
          {prestation.title}
        </span>
        <span className={cn("text-sm leading-[1.45]", selected ? "text-on-dark-muted" : "text-ink-soft")}>
          {prestation.summary}
        </span>
      </span>
      <Arrow
        aria-hidden
        className={cn(
          "size-[22px] shrink-0 transition-transform duration-300",
          selected ? "text-white" : "text-muted-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
        )}
      />
    </button>
  );
}
