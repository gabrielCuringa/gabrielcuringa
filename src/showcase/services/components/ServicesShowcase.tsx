"use client";

import { useState } from "react";
import { ContactButton } from "@/common/components/ContactButton";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";
import { PrestationDetail } from "./PrestationDetail";
import { PrestationList } from "./PrestationList";

/** Swap between the section intro and a service detail. */
const swap = "animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out motion-reduce:animate-none";

const COPY_ID = "services-copy";
const pad = (value: number) => String(value).padStart(2, "0");

/**
 * The services section's two columns. The left copy follows the service selected on the right:
 * the section title and lead when nothing is selected, the service detail otherwise.
 * Pressing the selected service again goes back to the intro.
 */
export function ServicesShowcase({
  services,
  cta,
  locale,
}: {
  services: Dictionary["services"];
  cta: string;
  locale: Locale;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [interacted, setInteracted] = useState(false);

  const toggle = (index: number) => {
    setInteracted(true);
    setSelected((current) => (current === index ? null : index));
  };

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)] lg:gap-16">
      <div id={COPY_ID} aria-live="polite">
        {selected === null ? (
          <div key="intro" className={cn("flex flex-col gap-8", interacted && swap)}>
            <p className="font-heading text-base font-semibold text-muted-foreground">{services.kicker}</p>
            <h2
              id="services-title"
              className="font-heading text-5xl leading-none font-bold tracking-[-0.04em] text-balance text-ink sm:text-6xl xl:text-[76px]"
            >
              {services.title}
            </h2>
            <p className="max-w-[520px] text-lg leading-[1.55] text-ink-soft xl:text-[19px]">{services.lead}</p>
            <ContactButton locale={locale} label={cta} />
          </div>
        ) : (
          <>
            {/* The section keeps its title for assistive technology while a service is shown. */}
            <h2 id="services-title" className="sr-only">
              {services.title}
            </h2>
            <PrestationDetail
              key={selected}
              className={swap}
              prestation={services.items[selected]}
              position={services.position
                .replace("{current}", pad(selected + 1))
                .replace("{total}", pad(services.items.length))}
              cta={cta}
              locale={locale}
            />
          </>
        )}
      </div>
      <PrestationList
        label={services.listLabel}
        agile={services.agile}
        items={services.items}
        selected={selected}
        controls={COPY_ID}
        onToggle={toggle}
      />
    </div>
  );
}
