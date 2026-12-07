import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";
import { ClientsBand } from "./components/ClientsBand";
import { HeroIntro } from "./components/HeroIntro";

const enter = "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none";

export function HeroSection({ hero, locale }: { hero: Dictionary["hero"]; locale: Locale }) {
  return (
    <section id="hero" aria-labelledby="hero-title" className="screen-section flex flex-col">
      <HeroIntro hero={hero} locale={locale} />
      <ClientsBand label={hero.clientsLabel} className={cn(enter, "delay-500")} />
    </section>
  );
}
