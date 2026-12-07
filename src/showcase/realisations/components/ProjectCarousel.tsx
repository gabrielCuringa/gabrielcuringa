"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CarouselSlide = { id: string; label: string; content: ReactNode };

export function ProjectCarousel({
  slides,
  label,
  slideLabel,
  previous,
  next,
}: {
  slides: CarouselSlide[];
  label: string;
  /** Contains "{current}" and "{total}". */
  slideLabel: string;
  previous: string;
  next: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const total = slides.length;

  // Follow the slide actually in view, whether reached by button, swipe or trackpad.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root: track, threshold: 0.6 },
    );
    for (const child of Array.from(track.children)) observer.observe(child);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const target = (index + total) % total;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: target * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
      setActive(target);
    },
    [total],
  );

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  const format = (index: number) =>
    slideLabel.replace("{current}", String(index + 1)).replace("{total}", String(total));
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown} className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ul className="flex flex-wrap gap-2">
          {slides.map((slide, index) => (
            <li key={slide.id}>
              <button
                type="button"
                aria-controls={`slide-${slide.id}`}
                aria-current={index === active ? "true" : undefined}
                onClick={() => goTo(index)}
                className={cn(
                  "rounded-[10px] rounded-bl-none px-3 py-1.5 text-sm font-semibold transition-colors",
                  index === active ? "bg-ink text-white" : "bg-surface text-ink-soft hover:text-ink",
                )}
              >
                {slide.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <span aria-hidden className="font-heading text-sm font-semibold tabular-nums text-muted-foreground">
            {pad(active + 1)} / {pad(total)}
          </span>
          {[
            { label: previous, icon: ChevronLeft, step: -1 },
            { label: next, icon: ChevronRight, step: 1 },
          ].map(({ label: buttonLabel, icon: Icon, step }) => (
            <button
              key={step}
              type="button"
              aria-label={buttonLabel}
              onClick={() => goTo(active + step)}
              className="flex size-10 items-center justify-center rounded-[12px] rounded-bl-none bg-surface text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <Icon className="size-5" aria-hidden />
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={trackRef}
        tabIndex={0}
        aria-live="polite"
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[24px] rounded-bl-none [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, index) => (
          <li
            key={slide.id}
            id={`slide-${slide.id}`}
            data-index={index}
            role="group"
            aria-roledescription="slide"
            aria-label={format(index)}
            aria-hidden={index !== active}
            className="w-full shrink-0 snap-start snap-always"
          >
            {slide.content}
          </li>
        ))}
      </ul>
    </div>
  );
}
