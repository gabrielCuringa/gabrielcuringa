import { Clock } from "lucide-react";
import { Reveal } from "@/common/components/Reveal";
import type { Dictionary } from "@/i18n/types";

/** Spans 5 rows of the parent grid (subgrid) so titles and deliverables line up across cards. */
export const MethodStep = ({
  step,
  index,
  deliverableLabel,
}: {
  step: Dictionary["method"]["steps"][number];
  index: number;
  deliverableLabel: string;
}) => {
  return (
    <Reveal
      as="li"
      delay={Math.min(index, 4) as 0 | 1 | 2 | 3 | 4}
      className="row-span-5 grid grid-rows-subgrid gap-2 rounded-xl rounded-bl-none bg-surface p-6"
    >
      {/* The step's place in the sequence, in the same ink chip with comma corner as the principles' icons.
       * The <ol> already gives the order to assistive tech, so the chip is decorative. */}
      <span
        aria-hidden
        className="flex size-8 items-center justify-center rounded-sm rounded-bl-none bg-ink font-heading text-sm font-semibold text-white tabular-nums"
      >
        <span className="cap-center">{index + 1}</span>
      </span>
      <h3 className="self-start font-heading text-xl leading-tight font-semibold text-balance text-ink">{step.title}</h3>
      <p className="flex items-center gap-1.5 text-sm font-medium text-ink-soft">
        <Clock className="size-4 shrink-0" aria-hidden />
        {step.duration}
      </p>
      <p className="pt-1 text-base text-pretty text-ink-soft">{step.description}</p>
      <div className="border-t border-border pt-3">
        <p className="text-sm text-ink-soft">{deliverableLabel}</p>
        <p className="mt-0.5 text-base leading-snug font-semibold text-pretty text-ink">{step.deliverable}</p>
      </div>
    </Reveal>
  );
};
