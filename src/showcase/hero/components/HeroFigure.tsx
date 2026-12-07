import { ArrowRight, Globe, Lightbulb, Smartphone, Sparkles } from "lucide-react";
import type { Dictionary } from "@/content/types";
import { cn } from "@/lib/utils";

const platforms = [
  { name: "iOS", icon: Smartphone },
  { name: "Android", icon: Smartphone },
  { name: "Web", icon: Globe },
] as const;

const enter = "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none";

/** "1 project → iOS / Android / Web + AI" diagram. */
export function HeroFigure({ figure, className }: { figure: Dictionary["hero"]["figure"]; className?: string }) {
  return (
    <figure className={cn("flex flex-col gap-5 rounded-[24px] rounded-bl-none bg-surface p-6", className)}>
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-1.5 rounded-[16px] rounded-bl-none bg-ink px-4 py-4 text-white">
          <Lightbulb className="size-5" aria-hidden />
          <span className="font-heading text-base font-semibold">{figure.source}</span>
        </div>
        <ArrowRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />
        <ul className="flex flex-1 flex-col gap-1.5">
          {platforms.map(({ name, icon: Icon }, index) => (
            <li
              key={name}
              className={cn(
                "flex items-center gap-2 rounded-[10px] rounded-bl-none bg-background px-3 py-2 text-sm font-semibold text-ink",
                enter,
                ["delay-300", "delay-500", "delay-700"][index],
              )}
            >
              <Icon className="size-4" aria-hidden />
              {name}
            </li>
          ))}
          <li
            className={cn(
              "flex items-center gap-2 rounded-[10px] rounded-bl-none bg-ink px-3 py-2 text-sm font-semibold text-white",
              enter,
              "delay-1000",
            )}
          >
            <Sparkles className="size-4" aria-hidden />
            {figure.ai}
          </li>
        </ul>
      </div>
      <figcaption className="text-sm font-medium text-ink-soft">{figure.label}</figcaption>
    </figure>
  );
}
