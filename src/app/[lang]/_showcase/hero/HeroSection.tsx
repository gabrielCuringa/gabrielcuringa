import type { Dictionary } from "@/i18n/types";
import { cn } from "cn";
import { ClientsBand } from "./components/ClientsBand";
import { HeroIntro } from "./components/HeroIntro";
import { ScrollCue } from "./components/ScrollCue";

const enter =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none";

export const HeroSection = ({ hero }: { hero: Dictionary["hero"] }) => {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="screen-section flex flex-col"
    >
      <HeroIntro hero={hero} />
      <ScrollCue
        href="#services"
        label={hero.scroll}
        className={cn(enter, "delay-400")}
      />
      <ClientsBand
        label={hero.clientsLabel}
        className={cn(enter, "delay-500")}
      />
    </section>
  );
};
