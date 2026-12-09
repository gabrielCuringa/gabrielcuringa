import Image from "next/image";
import type { Mockup } from "@/content/shared";
import { cn } from "cn";

/**
 * Device mockups side by side on a stage whose size comes from its container. Phones stand from the top
 * edge and run past the bottom one (cropped), shrinking only when the row would be wider than the stage;
 * a browser window sits centred within 88 % of the stage's width.
 * The stage's own classes set its shape, size and background; `maxWidth` is its widest rendered width,
 * used to pick image sizes.
 */
export const MockupStage = ({
  mockups,
  maxWidth,
  alt,
  className,
}: {
  mockups: Mockup[];
  maxWidth: number;
  /** Describes the whole composition; the images themselves are decorative. */
  alt: string;
  className?: string;
}) => {
  const share = Math.round(maxWidth / mockups.length);
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("flex justify-center overflow-hidden px-[3%]", className)}
    >
      {mockups.map(({ src, width, height, kind }) => (
        <div
          key={src}
          className={cn(
            "flex h-full min-w-0 justify-center",
            kind === "phone" ? "items-start pt-[4%]" : "flex-1 items-center",
          )}
        >
          <Image
            src={src}
            width={width}
            height={height}
            alt=""
            sizes={`(min-width: 768px) ${share}px, ${Math.round(100 / mockups.length)}vw`}
            className={cn(
              "w-auto max-w-full object-contain",
              kind === "phone" ? "h-[112%] object-top" : "h-auto max-h-[88%] max-w-[88%]",
            )}
          />
        </div>
      ))}
    </div>
  );
};
