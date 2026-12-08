"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "cn";

const delays = [
  "delay-0",
  "delay-100",
  "delay-200",
  "delay-300",
  "delay-500",
] as const;

/** Fades and lifts its content into place the first time it scrolls into view. */
export const Reveal = ({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3 | 4;
  as?: "div" | "li" | "article";
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-visible={visible}
      className={cn(
        "translate-y-6 opacity-0 transition-[opacity,translate] duration-700 ease-out data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
        delays[delay],
        className,
      )}
    >
      {children}
    </Tag>
  );
};
