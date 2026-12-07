import Image from "next/image";
import type { ProjectVisual as ProjectVisualData } from "@/content/shared";

/** The project's device mockups, composed on a grey rounded card. */
export function ProjectVisual({ visual, alt }: { visual: ProjectVisualData; alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative aspect-[8/5] w-full overflow-hidden rounded-3xl bg-surface transition-transform duration-500 ease-out group-hover:-translate-y-1"
    >
      {visual.mockups.map(({ src, width, height, left, top, size }) => (
        <Image
          key={src}
          src={src}
          width={width}
          height={height}
          alt=""
          sizes={`(min-width: 1280px) ${Math.round(7.2 * size)}px, (min-width: 1024px) ${Math.round(0.58 * size)}vw, ${Math.round(size)}vw`}
          className="absolute h-auto max-w-none"
          style={{ left: `${left}%`, top: `${top}%`, width: `${size}%` }}
        />
      ))}
    </div>
  );
}
