import { ArrowUpRight } from "lucide-react";
import { Semicolon } from "@/common/components/Brand";
import { buttonVariants } from "@/common/components/ui/button";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

const enter =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none";

/** Centred hero: who I am, the slogan, one sentence and the two ways in. */
export function HeroIntro({
  hero,
  locale,
  className,
}: {
  hero: Dictionary["hero"];
  locale: Locale;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center gap-8 px-5 py-12 text-center md:px-8",
        className,
      )}
    >
      <p
        className={cn(
          "flex items-center gap-2.5 rounded-md bg-surface px-4 py-2 text-sm font-semibold text-ink-soft",
          enter,
        )}
      >
        <Semicolon className="text-lg" />
        {hero.kicker} · {hero.status}
      </p>
      <h1
        id="hero-title"
        className={cn(
          "max-w-5xl text-[3.4rem] leading-[0.98] font-bold tracking-display text-balance text-ink sm:text-7xl lg:text-8xl xl:text-display",
          enter,
          "delay-100",
        )}
      >
        {hero.title}
      </h1>
      <p
        className={cn(
          "max-w-180 text-lead text-balance text-ink-soft xl:text-xl",
          enter,
          "delay-200",
        )}
      >
        {hero.lead}
      </p>
      <div
        className={cn(
          "flex flex-wrap items-center justify-center gap-4 pt-2",
          enter,
          "delay-300",
        )}
      >
        <Button locale={locale} label={hero.cta} />
        <a
          href={localePath(locale, "#realisations")}
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "group h-13 rounded-md rounded-bl-none border-[1.5px] border-ink bg-transparent px-5 text-base text-ink hover:bg-ink hover:text-white",
          )}
        >
          {hero.secondary}
          <ArrowUpRight className="size-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}
