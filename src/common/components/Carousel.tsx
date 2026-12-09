"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "cn";

export type CarouselSlide = {
  id: string;
  /** Shown on the slide's tab. */
  label: string;
  content: ReactNode;
};

export type CarouselLabels = {
  /** Names the whole carousel for assistive tech. */
  region: string;
  /** Names each slide; "{current}" and "{total}" are replaced. */
  slide: string;
  previous: string;
  next: string;
};

/**
 * Full-width, scroll-snapping carousel: one slide in view, reachable by tabs, arrow buttons,
 * arrow keys, swipe or trackpad.
 */
export const Carousel = ({
  slides,
  labels,
  tabs = true,
  counter = true,
  loop = true,
  className,
}: {
  slides: CarouselSlide[];
  labels: CarouselLabels;
  /** Show a tab per slide, labelled with `slide.label`. */
  tabs?: boolean;
  /** Show "01 / 05" next to the arrows. */
  counter?: boolean;
  /** Wrap from the last slide to the first and back. */
  loop?: boolean;
  className?: string;
}) => {
  const baseId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = slides.length;
  const slideId = (slide: CarouselSlide) => `${baseId}-${slide.id}`;

  // Follow the slide actually in view, whether reached by button, swipe or trackpad.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { root: track, threshold: 0.6 },
    );
    for (const child of Array.from(track.children)) observer.observe(child);
    return () => observer.disconnect();
  }, [total]);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || total === 0) return;
      const target = loop
        ? (index + total) % total
        : Math.min(Math.max(index, 0), total - 1);
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      track.scrollTo({
        left: target * track.clientWidth,
        behavior: reduce ? "auto" : "smooth",
      });
      setActive(target);
    },
    [total, loop],
  );

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    goTo(active + step);
  };

  const pad = (n: number) => String(n).padStart(2, "0");
  const slideName = (index: number) =>
    labels.slide
      .replace("{current}", String(index + 1))
      .replace("{total}", String(total));
  const arrows = [
    {
      label: labels.previous,
      icon: ChevronLeft,
      step: -1,
      disabled: !loop && active === 0,
    },
    {
      label: labels.next,
      icon: ChevronRight,
      step: 1,
      disabled: !loop && active === total - 1,
    },
  ];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.region}
      onKeyDown={onKeyDown}
      className={cn("flex flex-col gap-8", className)}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-4",
          tabs ? "justify-between" : "justify-end",
        )}
      >
        {tabs && (
          <ul className="flex flex-wrap gap-2">
            {slides.map((slide, index) => (
              <li key={slide.id}>
                <button
                  type="button"
                  aria-controls={slideId(slide)}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className={cn(
                    "rounded-sm rounded-bl-none px-3 py-1.5 text-sm font-semibold transition-colors",
                    index === active
                      ? "bg-ink text-white"
                      : "bg-surface text-ink-soft hover:text-ink",
                  )}
                >
                  {slide.label}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center gap-3">
          {counter && (
            <span
              aria-hidden
              className="font-heading text-sm font-semibold tabular-nums text-ink-muted"
            >
              {pad(active + 1)} / {pad(total)}
            </span>
          )}
          {arrows.map(({ label, icon: Icon, step, disabled }) => (
            <button
              key={step}
              type="button"
              aria-label={label}
              disabled={disabled}
              onClick={() => goTo(active + step)}
              className="flex size-10 items-center justify-center rounded-sm rounded-bl-none bg-surface text-ink transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-40"
            >
              <Icon className="size-5" aria-hidden />
            </button>
          ))}
        </div>
      </div>

      {/* Says which slide is now in view, however it was reached; the slides themselves only toggle
       * `inert`, which a live region would not announce. */}
      <p aria-live="polite" aria-atomic className="sr-only">
        {slides[active] &&
          `${slides[active].label}, ${slideName(active)}`}
      </p>

      {/* Plain divs: a list may not hold the slides' group role. */}
      <div
        ref={trackRef}
        tabIndex={0}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-xl rounded-bl-none [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            id={slideId(slide)}
            data-index={index}
            role="group"
            aria-roledescription="slide"
            aria-label={slideName(index)}
            inert={index !== active}
            className="w-full shrink-0 snap-start snap-always"
          >
            {slide.content}
          </div>
        ))}
      </div>
    </div>
  );
};
