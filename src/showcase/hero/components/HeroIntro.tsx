import { MapPin } from "lucide-react";
import { ContactButton } from "@/common/components/ContactButton";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";
import { HeroVisual } from "./HeroVisual";

const enter = "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none";

/** The slogan and call to action, next to the "one contact, every skill" panel. */
export function HeroIntro({ hero, locale, className }: { hero: Dictionary["hero"]; locale: Locale; className?: string }) {
  return (
    <div
      className={cn(
        "mx-auto grid w-full max-w-7xl flex-1 content-center items-center gap-12 px-5 py-10 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)] lg:gap-14",
        className,
      )}
    >
      <div className="flex flex-col gap-8">
        <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-1 text-muted-foreground", enter)}>
          <p className="font-heading text-base font-semibold">{hero.kicker}</p>
          <span className="flex items-center gap-1.5 text-sm">
            <MapPin className="size-[15px]" aria-hidden />
            {hero.status}
          </span>
        </div>
        <h1
          id="hero-title"
          className={cn(
            "font-heading text-[3.6rem] leading-[0.98] font-bold tracking-[-0.04em] text-ink sm:text-7xl xl:text-[104px]",
            enter,
            "delay-100",
          )}
        >
          {hero.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>
        <div className={cn("flex flex-col gap-8", enter, "delay-200")}>
          <p className="max-w-[520px] text-lg leading-[1.55] text-ink-soft xl:text-[19px]">{hero.lead}</p>
          <ContactButton locale={locale} label={hero.cta} />
        </div>
      </div>
      {/* Below sm the panel's text would be too small to read: the slogan stands alone. */}
      <HeroVisual
        visual={hero.visual}
        className={cn("mx-auto hidden max-w-[540px] sm:block", enter, "delay-200")}
      />
    </div>
  );
}
