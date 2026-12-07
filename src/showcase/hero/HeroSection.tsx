import { ArrowRight, MapPin } from "lucide-react";
import { buttonVariants } from "@/common/components/ui/button";
import type { Dictionary } from "@/content/types";
import { localePath, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { HeroFigure } from "./components/HeroFigure";

const enter = "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none";

export function HeroSection({ hero, locale }: { hero: Dictionary["hero"]; locale: Locale }) {
  return (
    <section id="hero" aria-labelledby="hero-title" className="screen-section flex flex-col justify-center">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-12 md:px-10 lg:grid-cols-[1fr_360px] lg:gap-16">
        <div className="flex flex-col gap-6">
          <p className={cn("font-heading text-base font-semibold text-muted-foreground", enter)}>{hero.kicker}</p>
          <h1
            id="hero-title"
            className={cn(
              "max-w-3xl font-heading text-[44px] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-ink md:text-7xl",
              enter,
              "delay-100",
            )}
          >
            {hero.title}
          </h1>
          <p className={cn("max-w-xl text-lg leading-relaxed text-ink-soft", enter, "delay-200")}>{hero.lead}</p>
          <div className={cn("mt-2 flex flex-wrap items-center gap-4", enter, "delay-300")}>
            <a
              href={localePath(locale, "#contact")}
              className={cn(buttonVariants({ size: "lg" }), "group h-12 rounded-[16px] rounded-bl-none px-6 text-base")}
            >
              {hero.cta}
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={localePath(locale, "#realisations")}
              className="text-sm font-semibold text-ink underline-offset-4 hover:underline"
            >
              {hero.secondary}
            </a>
          </div>
          <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground", enter, "delay-500")}>
            <span className="font-semibold text-ink-soft">{hero.proof}</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden />
              {hero.status}
            </span>
          </div>
        </div>
        <HeroFigure figure={hero.figure} className={cn("hidden lg:flex", enter, "delay-300")} />
      </div>
    </section>
  );
}
