import { Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Prestation } from "@/i18n/types";
import { cn } from "@/lib/utils";

/** Hero copy for the selected service: its position, name, pitch and what the client gets. */
export function PrestationDetail({
  prestation,
  position,
  cta,
  locale,
  className,
}: {
  prestation: Prestation;
  position: string;
  cta: string;
  locale: Locale;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <p className="font-heading text-base font-semibold text-muted-foreground">
        {position}
      </p>
      <h3 className="font-heading text-5xl leading-none font-bold tracking-display text-balance text-ink sm:text-6xl xl:text-title-1">
        {prestation.title}
      </h3>
      <p className="max-w-130 text-lead text-ink-soft">{prestation.lead}</p>
      <ul className="flex flex-col gap-3">
        {prestation.benefits.map((benefit) => (
          <li
            key={benefit}
            className="flex items-center gap-3 font-medium text-ink"
          >
            <span className="flex size-5.5 shrink-0 items-center justify-center rounded-sm rounded-bl-none bg-surface">
              <Check className="size-3.25" aria-hidden />
            </span>
            {benefit}
          </li>
        ))}
      </ul>
      {/* <ContactButton locale={locale} label={cta} /> */}
    </div>
  );
}
