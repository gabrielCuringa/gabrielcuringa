"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "cn";

export type CarouselSlide = {
  id: string;
  /** Names the slide: on its tab, and in the announcement when it comes into view. */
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
 * Scroll-snapping carousel, reachable by tabs, arrow buttons, arrow keys, swipe or trackpad.
 * One slide per view by default; `trackClassName` and `slideClassName` can lay several side by side
 * (e.g. a grid track with `auto-cols-*`): the arrows then move one slide at a time, the counter shows
 * the range in view, and only the slides in view are reachable (the others are `inert`).
 * Every slide takes the height of the tallest one; given a fixed height (through `className`), the
 * track fills what the controls leave.
 */
export const Carousel = ({
  slides,
  labels,
  tabs = false,
  counter = true,
  loop = false,
  controls = "top",
  className,
  trackClassName,
  slideClassName,
}: {
  slides: CarouselSlide[];
  labels: CarouselLabels;
  /** Show a tab per slide, labelled with `slide.label`. */
  tabs?: boolean;
  /** Show "01 / 05" (or "01–03 / 05") next to the arrows. */
  counter?: boolean;
  /** Wrap from the last slide to the first and back. */
  loop?: boolean;
  /** Where the arrows and counter sit: above the slides, or under them (closer to the thumb on a phone). */
  controls?: "top" | "bottom";
  className?: string;
  trackClassName?: string;
  slideClassName?: string;
}) => {
  const baseId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  // Indexes of the slides at least 60 % in view, in order.
  const [visible, setVisible] = useState<number[]>([0]);
  const total = slides.length;
  const first = visible[0] ?? 0;
  const last = visible[visible.length - 1] ?? first;
  const slideId = (slide: CarouselSlide) => `${baseId}-${slide.id}`;

  // Follow the slides actually in view, whether reached by button, swipe or trackpad.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const inView = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (entry.isIntersecting) inView.add(index);
          else inView.delete(index);
        }
        if (inView.size > 0) setVisible([...inView].sort((a, b) => a - b));
      },
      { root: track, threshold: 0.6 },
    );
    for (const child of Array.from(track.children)) observer.observe(child);
    return () => observer.disconnect();
  }, [total]);

  /** Brings slide `index` to the start of the track. */
  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || total === 0) return;
      const target = loop ? (index + total) % total : Math.min(Math.max(index, 0), total - 1);
      const slide = track.children[target] as HTMLElement | undefined;
      if (!slide) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: slide.offsetLeft, behavior: reduce ? "auto" : "smooth" });
    },
    [total, loop],
  );

  const atStart = first === 0;
  const atEnd = last === total - 1;
  const previous = () => (atStart && loop ? goTo(total - 1) : goTo(first - 1));
  const next = () => (atEnd && loop ? goTo(0) : goTo(first + 1));

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    if (event.key === "ArrowRight") next();
    else previous();
  };

  const pad = (n: number) => String(n).padStart(2, "0");
  const slideName = (index: number) =>
    labels.slide.replace("{current}", String(index + 1)).replace("{total}", String(total));
  const range = last > first ? `${pad(first + 1)}–${pad(last + 1)}` : pad(first + 1);
  const arrows = [
    { label: labels.previous, icon: ChevronLeft, step: -1, disabled: !loop && atStart },
    { label: labels.next, icon: ChevronRight, step: 1, disabled: !loop && atEnd },
  ];

  const toolbar = (
    <div className={cn("flex flex-wrap items-center gap-4", tabs ? "justify-between" : "justify-end")}>
      {tabs && (
        <ul className="flex flex-wrap gap-2">
          {slides.map((slide, index) => (
            <li key={slide.id}>
              <button
                type="button"
                aria-controls={slideId(slide)}
                aria-current={index === first ? "true" : undefined}
                onClick={() => goTo(index)}
                className={cn(
                  "rounded-sm rounded-bl-none px-3 py-1.5 text-sm font-semibold transition-colors",
                  index === first ? "bg-ink text-white" : "bg-surface text-ink-soft hover:text-ink",
                )}
              >
                <span className="cap-center">{slide.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-center gap-3">
        {counter && (
          <span aria-hidden className="font-heading text-sm font-semibold text-ink-muted tabular-nums">
            {range} / {pad(total)}
          </span>
        )}
        {arrows.map(({ label, icon: Icon, step, disabled }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            disabled={disabled}
            onClick={() => (step < 0 ? previous() : next())}
            className="flex size-11 items-center justify-center rounded-sm rounded-bl-none bg-surface text-ink transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-40"
          >
            <Icon className="size-5" aria-hidden />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.region}
      onKeyDown={onKeyDown}
      className={cn("flex flex-col gap-6", className)}
    >
      {controls === "top" && toolbar}

      {/* Says which slides are now in view, however they were reached; the slides themselves only toggle
       * `inert`, which a live region would not announce. */}
      <p aria-live="polite" aria-atomic className="sr-only">
        {visible.map((index) => slides[index] && `${slides[index].label}, ${slideName(index)}`).join(" ; ")}
      </p>

      {/* Plain divs: a list may not hold the slides' group role. `relative` makes it the slides' offset parent. */}
      <div
        ref={trackRef}
        tabIndex={0}
        className={cn(
          "relative flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] focus-visible:outline-offset-4 [&::-webkit-scrollbar]:hidden",
          trackClassName,
        )}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            id={slideId(slide)}
            data-index={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slide.label}, ${slideName(index)}`}
            inert={!visible.includes(index)}
            className={cn("w-full shrink-0 snap-start snap-always", slideClassName)}
          >
            {slide.content}
          </div>
        ))}
      </div>

      {controls === "bottom" && toolbar}
    </div>
  );
};
