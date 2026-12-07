import { Monitor, Plug, Repeat, ScanSearch, ShoppingCart, Smartphone } from "lucide-react";
import { heroSkills } from "@/content/shared";
import type { Dictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";

const icons = {
  repeat: Repeat,
  smartphone: Smartphone,
  monitor: Monitor,
  "shopping-cart": ShoppingCart,
  "scan-search": ScanSearch,
  plug: Plug,
} as const;

const enter = "animate-in fade-in fill-mode-both duration-700 ease-out motion-reduce:animate-none";
const chipDelays = ["delay-300", "delay-400", "delay-500", "delay-600", "delay-700", "delay-800"];

/**
 * "Every skill, a single contact": the logo's semicolon at the centre of three orbits, with the
 * skills a client would otherwise hire separately. Everything is sized in container units (cqw)
 * so the composition scales as one piece; 1px in the 540px-wide design is 0.185cqw.
 */
export function HeroVisual({ visual, className }: { visual: Dictionary["hero"]["visual"]; className?: string }) {
  return (
    <figure
      aria-label={visual.label}
      className={cn(
        "@container relative aspect-[27/32] w-full overflow-hidden rounded-[40px] rounded-bl-none bg-surface-dark",
        className,
      )}
    >
      <div aria-hidden>
        {/* Orbits and glow, centred on the semicolon. */}
        {[77.8, 55.6, 33.3].map((size, index) => (
          <span
            key={size}
            className={cn(
              "absolute top-[51.6%] left-1/2 aspect-square -translate-1/2 rounded-full border-[0.28cqw]",
              ["border-white/6", "border-white/9", "border-white/14"][index],
            )}
            style={{ width: `${size}%` }}
          />
        ))}
        <span className="absolute top-[51.6%] left-1/2 aspect-square w-[48%] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgb(128_141_142/0.2),transparent_70%)]" />

        {/* The semicolon. */}
        <span className="absolute top-[43.4%] left-1/2 size-[6.3cqw] -translate-x-1/2 rounded-full bg-white" />
        <span className="absolute top-[51.6%] left-1/2 h-[8.15cqw] w-[6.3cqw] -translate-x-1/2 rounded-[6.3cqw] rounded-bl-none bg-muted-foreground" />
        <span className="absolute top-[60.6%] left-1/2 -translate-x-1/2 text-[2.4cqw] font-semibold whitespace-nowrap text-on-dark-muted">
          {visual.center}
        </span>

        <div className="absolute top-[6.25%] left-[7.4%] flex w-[63%] flex-col gap-[1.5cqw]">
          <span className="font-heading text-[2.6cqw] font-semibold text-muted-foreground">{visual.kicker}</span>
          <span className="font-heading text-[4.8cqw] leading-[1.1] font-semibold tracking-[-0.02em] text-white">
            {visual.title}
          </span>
        </div>

        {heroSkills.map((skill, index) => {
          const Icon = icons[skill.icon];
          const highlight = "highlight" in skill && skill.highlight;
          return (
            <span
              key={skill.icon}
              className={cn(
                "absolute flex -translate-1/2 items-center gap-[1.3cqw] rounded-[2.2cqw] rounded-bl-none px-[2.2cqw] py-[1.67cqw] text-[2.4cqw] font-semibold whitespace-nowrap",
                highlight ? "bg-white text-ink" : "border-[0.19cqw] border-white/10 bg-surface-dark-raised text-white",
                enter,
                chipDelays[index],
              )}
              style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
            >
              <Icon className="size-[2.8cqw] shrink-0" />
              {visual.chips[index]}
            </span>
          );
        })}

        <div className="absolute bottom-[6.9%] left-[7.4%] flex gap-[7.4cqw]">
          {visual.stats.map((stat) => (
            <span key={stat.value} className="flex flex-col gap-[0.74cqw]">
              <span className="font-heading text-[5.6cqw] leading-none font-bold tracking-[-0.03em] text-white">
                {stat.value}
              </span>
              <span className="text-[2.4cqw] text-on-dark-muted">{stat.label}</span>
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}
