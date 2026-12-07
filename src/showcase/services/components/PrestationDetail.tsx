import { Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Prestation } from "@/i18n/types";
import { cn } from "@/lib/utils";
import { ContactButton } from "@/common/components/ContactButton";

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
      <p className="font-heading text-base font-semibold text-muted-foreground">{position}</p>
      <h3 className="font-heading text-5xl leading-none font-bold tracking-[-0.04em] text-balance text-ink sm:text-6xl xl:text-[76px]">
        {prestation.title}
      </h3>
      <p className="max-w-[520px] text-lg leading-[1.55] text-ink-soft xl:text-[19px]">{prestation.lead}</p>
      <ul className="flex flex-col gap-3">
        {prestation.benefits.map((benefit) => (
          <li key={benefit} className="flex items-center gap-3 font-medium text-ink">
            <span className="flex size-[22px] shrink-0 items-center justify-center rounded-[11px] rounded-bl-none bg-surface">
              <Check className="size-[13px]" aria-hidden />
            </span>
            {benefit}
          </li>
        ))}
      </ul>
      <ContactButton locale={locale} label={cta} />
    </div>
  );
}
