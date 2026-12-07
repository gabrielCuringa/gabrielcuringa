import { Clock } from "lucide-react";
import { Reveal } from "@/common/components/Reveal";
import type { Dictionary } from "@/content/types";

/** Spans 5 rows of the parent grid (subgrid) so titles and deliverables line up across cards. */
export function MethodStep({
  step,
  index,
  deliverableLabel,
}: {
  step: Dictionary["method"]["steps"][number];
  index: number;
  deliverableLabel: string;
}) {
  return (
    <Reveal
      as="li"
      delay={Math.min(index, 4) as 0 | 1 | 2 | 3 | 4}
      className="row-span-5 grid grid-rows-subgrid gap-2 rounded-[20px] rounded-bl-none bg-surface p-6"
    >
      <span className="font-heading text-sm font-semibold text-muted-foreground">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="self-end font-heading text-xl font-semibold text-ink">{step.title}</h3>
      <p className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
        <Clock className="size-3.5" aria-hidden />
        {step.duration}
      </p>
      <p className="pt-1 text-sm leading-relaxed text-ink-soft">{step.description}</p>
      <div className="border-t border-border pt-3">
        <p className="text-xs font-semibold text-muted-foreground">{deliverableLabel}</p>
        <p className="mt-0.5 text-sm font-semibold text-ink">{step.deliverable}</p>
      </div>
    </Reveal>
  );
}
