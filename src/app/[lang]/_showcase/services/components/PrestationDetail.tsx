import type { CSSProperties } from "react";
import { cn } from "cn";
import { Highlighted } from "@/common/components/Highlighted";
import type { Prestation } from "@/i18n/types";

/** Rules of the offers sheet start as the panel's text arrives, then follow each other by 60ms. */
const ruleDelay = (index: number) =>
  ({ "--rule-delay": `${120 + index * 60}ms` }) as CSSProperties;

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
 * ink, across the panel; the offer areas below it read as a ruled spec sheet, a name then one sentence
 * on what it covers, in rows on small screens and side by side on `lg`.
 * On selection the sheet's rules draw in one after the other under the words, like a page being ruled.
 */
export const PrestationDetail = ({
  prestation,
}: {
  prestation: Prestation;
}) => {
  return (
    <div className="flex flex-col gap-8 px-2 pt-6 pb-4 sm:px-2.5 sm:pt-8 sm:pb-6 lg:h-full lg:justify-between lg:gap-14 lg:pt-12 lg:pb-8">
      <h3 className="sr-only">{prestation.title}</h3>
      <p className="max-w-[24ch] font-heading lg:max-w-[34ch] text-2xl leading-[1.15] font-medium tracking-heading text-balance text-ink-soft sm:text-[30px] xl:text-pitch">
        <Highlighted text={prestation.lead} />
      </p>
      <ul
        style={ruleDelay(prestation.offers.length)}
        // Stacked rows below `lg`, closed by a bottom rule; on `lg` one column per offer area, so 3 or 4
        // areas share the width and their top rules read as one line drawn in segments.
        className={cn("relative grid lg:auto-cols-fr lg:grid-flow-col lg:gap-x-8 lg:after:hidden", rule("after"))}
      >
        {prestation.offers.map((offer, index) => (
          <li
            key={offer.title}
            style={ruleDelay(index)}
            className={cn("relative flex flex-col gap-1 py-5 lg:gap-2 lg:pt-6 lg:pb-0", rule("before"))}
          >
            <span className="text-lg leading-snug font-semibold text-ink sm:text-xl">
              {offer.title}
            </span>
            {/* Empty until the locale is translated: the title then stands alone. */}
            {offer.description && (
              <span className="text-pretty text-ink-soft">
                {offer.description}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
