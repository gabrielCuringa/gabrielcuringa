import Image from "next/image";
import type { Mockup } from "@/content/shared";
import { cn } from "cn";

/**
 * Device mockups placed by percentage on a clipped stage. The stage's own classes set its
 * shape and background; `maxWidth` is its widest rendered width, used to pick image sizes.
 */
export const MockupStage = ({
  mockups,
  maxWidth,
  alt,
  className,
  itemClassName,
}: {
  mockups: Mockup[];
  maxWidth: number;
  /** Describes the whole composition; the images themselves are decorative. */
  alt: string;
  className?: string;
  itemClassName?: (index: number) => string | undefined;
}) => {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("relative overflow-hidden", className)}
    >
      {mockups.map(({ src, width, height, left, top, size }, index) => (
        <Image
          key={src}
          src={src}
          width={width}
          height={height}
          alt=""
          sizes={`(min-width: 768px) ${Math.round((maxWidth * size) / 100)}px, ${Math.round(size)}vw`}
          className={cn("absolute h-auto max-w-none", itemClassName?.(index))}
          style={{ left: `${left}%`, top: `${top}%`, width: `${size}%` }}
        />
      ))}
    </div>
  );
};
