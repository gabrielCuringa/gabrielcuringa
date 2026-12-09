"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Mockup } from "@/content/shared";
import { cn } from "cn";

/** Share of the stage's width each kind of mockup takes: three phones fit side by side. */
const share = { phone: 0.31, browser: 0.62 } as const;

export type MockupStageLabels = {
  /** Name of a screen's zoom button, with `{current}` and `{total}`. */
  open: string;
  /** Name of the zoom button when the stage holds one screen. */
  openSingle: string;
  close: string;
  previous: string;
  next: string;
};

const fill = (template: string, current: number, total: number) =>
  template.replace("{current}", String(current)).replace("{total}", String(total));

/** Round dark-on-dark control of the full-screen view (close, previous, next). */
const control =
  "flex size-11 items-center justify-center rounded-sm rounded-bl-none bg-white/10 text-white transition-colors hover:bg-white/20 disabled:pointer-events-none disabled:opacity-30";

/**
 * Device mockups on a stage whose size comes from its container. Every mockup is sized on the stage's
 * width, never on how many mockups share it, so stages of the same width show phones (or browser windows)
 * of the same size. Phones stand side by side from 4 % below the top edge, and may run past the bottom
 * one (cropped); a browser window is centred, and a second one cascades over it towards the bottom right.
 * Unless `zoomable` is false, each screen is a button that opens it full screen (a modal dialog: Escape or the close button leave it,
 * arrows move between the stage's screens).
 * The stage's own classes set its shape, size and background; `maxWidth` is its widest rendered width,
 * used to pick image sizes.
 */
export const MockupStage = ({
  mockups,
  maxWidth,
  alt,
  labels,
  zoomable = true,
  className,
}: {
  mockups: Mockup[];
  maxWidth: number;
  /** Describes the whole composition; it names the stage and the full-screen view. */
  alt: string;
  labels: MockupStageLabels;
  /** False keeps the screens still (e.g. a product not yet released): no buttons, no full-screen view. */
  zoomable?: boolean;
  className?: string;
}) => {
  const [shown, setShown] = useState<number | null>(null);
  const total = mockups.length;
  const cascade = total > 1 && mockups.every((mockup) => mockup.kind === "browser");
  const current = shown === null ? null : mockups[shown];
  const step = (delta: number) =>
    setShown((index) => (index === null ? index : Math.min(Math.max(index + delta, 0), total - 1)));

  return (
    <>
      <div
        role={zoomable ? "group" : "img"}
        aria-label={alt}
        className={cn(
          "relative flex justify-center overflow-hidden",
          mockups.some((mockup) => mockup.kind === "phone") ? "items-start pt-[4%]" : "items-center",
          className,
        )}
      >
        {mockups.map(({ src, width, height, kind }, index) => {
          const frame = cn(
            "shrink-0",
            kind === "phone" ? "w-[31%]" : "w-[62%]",
            cascade && (index === 0 ? "absolute top-[5%] left-[4%]" : "absolute right-[4%] bottom-[5%]"),
          );
          const image = (
            <Image
              src={src}
              width={width}
              height={height}
              alt=""
              sizes={`(min-width: 768px) ${Math.round(maxWidth * share[kind])}px, ${Math.round(100 * share[kind])}vw`}
              className="h-auto w-full"
            />
          );
          return zoomable ? (
            <button
              key={src}
              type="button"
              onClick={() => setShown(index)}
              aria-label={total > 1 ? fill(labels.open, index + 1, total) : labels.openSingle}
              className={cn(
                frame,
                "cursor-zoom-in rounded-lg transition-transform duration-300 ease-out hover:scale-[1.02] motion-reduce:transition-none",
              )}
            >
              {image}
            </button>
          ) : (
            <div key={src} className={frame}>
              {image}
            </div>
          );
        })}
      </div>

      {zoomable && (
        <Dialog.Root open={shown !== null} onOpenChange={(open) => !open && setShown(null)}>
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-md transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
            <Dialog.Popup
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") step(-1);
                if (event.key === "ArrowRight") step(1);
              }}
              className="fixed inset-0 z-50 flex items-center justify-center px-4 py-20 transition-opacity duration-200 [--ring:var(--background)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none sm:px-12"
            >
              <Dialog.Title className="sr-only">{alt}</Dialog.Title>
              {current && (
                <Image
                  key={current.src}
                  src={current.src}
                  width={current.width}
                  height={current.height}
                  alt=""
                  sizes="100vw"
                  className={cn(
                    "w-auto object-contain",
                    current.kind === "phone" ? "h-full max-h-[56rem]" : "h-auto max-h-full max-w-full",
                  )}
                />
              )}
              <Dialog.Close aria-label={labels.close} className={cn(control, "absolute top-4 right-4")}>
                <X className="size-5" aria-hidden />
              </Dialog.Close>
              {total > 1 && shown !== null && (
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3">
                  <button
                    type="button"
                    aria-label={labels.previous}
                    disabled={shown === 0}
                    onClick={() => step(-1)}
                    className={control}
                  >
                    <ChevronLeft className="size-5" aria-hidden />
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-12 text-center font-heading text-sm font-semibold text-white/80 tabular-nums"
                  >
                    {shown + 1} / {total}
                  </span>
                  <button
                    type="button"
                    aria-label={labels.next}
                    disabled={shown === total - 1}
                    onClick={() => step(1)}
                    className={control}
                  >
                    <ChevronRight className="size-5" aria-hidden />
                  </button>
                </div>
              )}
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </>
  );
};
