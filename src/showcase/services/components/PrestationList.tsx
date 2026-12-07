import { Repeat } from "lucide-react";
import type { Prestation } from "@/i18n/types";
import { cn } from "@/lib/utils";
import { PrestationRow } from "./PrestationRow";

const pad = (value: number) => String(value).padStart(2, "0");

export function PrestationList({
  label,
  agile,
  items,
  selected,
  controls,
  onToggle,
  className,
}: {
  label: string;
  agile: string;
  items: Prestation[];
  selected: number | null;
  controls: string;
  onToggle: (index: number) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <p className="flex items-end justify-between px-5 pb-4 font-heading text-base font-semibold text-muted-foreground">
        {label}
        <span aria-hidden>{pad(items.length)}</span>
      </p>
      <ul>
        {items.map((prestation, index) => (
          <li key={prestation.title}>
            <PrestationRow
              prestation={prestation}
              number={pad(index + 1)}
              selected={selected === index}
              controls={controls}
              onToggle={() => onToggle(index)}
            />
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-2.5 border-t border-border px-5 pt-[18px] text-sm font-semibold text-ink">
        <Repeat className="size-4 shrink-0" aria-hidden />
        {agile}
      </p>
    </div>
  );
}
