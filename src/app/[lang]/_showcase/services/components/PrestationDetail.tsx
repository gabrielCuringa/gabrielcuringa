import type { CSSProperties } from "react";
import { cn } from "cn";
import { Highlighted } from "@/common/components/Highlighted";
import type { Prestation } from "@/i18n/types";

/** Rules of the benefits sheet start as the panel's text arrives, then follow each other by 60ms. */
const ruleDelay = (index: number) => ({ "--rule-delay": `${120 + index * 60}ms` }) as CSSProperties;

/**
 * A hairline on `before` (top) or `after` (bottom), drawn from its left end each time the panel
 * (`group/panel`) becomes active: dropping the animation while hidden restarts it on the next selection.
 */
const rule = (side: "before" | "after") =>
  side === "before"
    ? "before:absolute before:inset-x-0 before:top-0 before:h-px before:origin-left before:bg-border motion-safe:before:animate-rule-draw group-data-hidden/panel:before:animate-none"
    : "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-border motion-safe:after:animate-rule-draw group-data-hidden/panel:after:animate-none";

/**
 * The selected service, on the surface it shares with the cards. The selected card already names it, so
 * the name is only a heading for assistive tech; the pitch carries the voice, its `**…**` keywords in
 * ink, and what the client gets reads as a ruled spec sheet rather than a checklist.
 * On selection the sheet's rules draw in one after the other under the words, like a page being ruled.
 */
export const PrestationDetail = ({
  prestation,
}: {
  prestation: Prestation;
}) => {
  return (
    <div className="grid gap-8 px-2 pt-6 pb-4 sm:px-2.5 sm:pt-8 sm:pb-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16 lg:pt-12 lg:pb-9">
      <h3 className="sr-only">{prestation.title}</h3>
      <p className="max-w-[24ch] font-heading text-2xl leading-[1.15] font-medium tracking-heading text-balance text-ink-soft sm:text-[30px] xl:text-pitch">
        <Highlighted text={prestation.lead} />
      </p>
      <ul
        style={ruleDelay(prestation.benefits.length)}
        className={cn("relative self-start lg:mt-1.5", rule("after"))}
      >
        {prestation.benefits.map((benefit, index) => (
          <li
            key={benefit}
            style={ruleDelay(index)}
            className={cn(
              "relative py-4 text-lg leading-snug font-semibold text-pretty text-ink sm:text-xl",
              rule("before"),
            )}
          >
            {benefit}
          </li>
        ))}
      </ul>
    </div>
  );
};
