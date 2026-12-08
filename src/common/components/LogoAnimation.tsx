"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "cn";

const NAME = "gabriel curinga";

/**
 * Animated logo: a text cursor blinks, types "gabriel curinga", then turns into the semicolon.
 * The intro plays once on mount (about 2.6 s); the semicolon then beats every 10 s (see globals.css).
 * Pass `loopEvery` (ms) to replay the intro, e.g. for a preview.
 * Size it with a font size on `className`; visitors who reduce motion get the static logo.
 */
export const LogoAnimation = ({
  className,
  loopEvery,
}: {
  className?: string;
  loopEvery?: number;
}) => {
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!loopEvery) return;
    const id = window.setInterval(
      () => setRun((value) => value + 1),
      loopEvery,
    );
    return () => window.clearInterval(id);
  }, [loopEvery]);

  return (
    <span
      key={run}
      role="img"
      aria-label={NAME}
      className={cn(
        "logo-anim font-heading font-semibold tracking-display text-ink",
        className,
      )}
    >
      <span aria-hidden className="logo-anim__text">
        {[...NAME].map((char, index) => (
          <span
            key={index}
            className="logo-anim__char"
            style={{ "--i": index } as CSSProperties}
          >
            {char}
          </span>
        ))}
      </span>
      <span aria-hidden className="logo-anim__mark">
        <span className="logo-anim__dot" />
        <span className="logo-anim__comma" />
      </span>
    </span>
  );
};
