import { Check } from "lucide-react";
import type { Prestation } from "@/i18n/types";

/** The selected service: its name and pitch on the left, what the client gets on the right. */
export const PrestationDetail = ({ prestation }: { prestation: Prestation }) => {
  return (
    <div className="grid animate-in gap-8 duration-500 ease-out fade-in slide-in-from-bottom-2 motion-reduce:animate-none lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-6">
        <h3 className="font-heading text-4xl leading-none font-bold tracking-figure text-balance text-ink sm:text-5xl xl:text-title-2">
          {prestation.title}
        </h3>
        <p className="max-w-130 text-lead text-ink-soft">{prestation.lead}</p>
      </div>
      <ul className="flex flex-col gap-4 lg:pt-2">
        {prestation.benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-3 font-medium text-ink">
            <span className="mt-px flex size-5.5 shrink-0 items-center justify-center rounded-sm rounded-bl-none bg-surface">
              <Check className="size-3.25" aria-hidden />
            </span>
            {benefit}
          </li>
        ))}
      </ul>
    </div>
  );
};
