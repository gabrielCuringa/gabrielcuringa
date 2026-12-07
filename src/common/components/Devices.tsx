import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Screen } from "@/content/shared";

/** iPhone frame with the screenshot inside its screen. Width is set by the parent via className. */
export function PhoneMockup({ screen, alt, className }: { screen: Screen; alt: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative shrink-0 rounded-[17%/8%] bg-device p-[2.5%] shadow-[0_10px_24px_rgb(21_21_21/0.16)] ring-1 ring-device-edge",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-[82/178] overflow-hidden rounded-[14%/6.5%]",
          screen.letterbox ?? "bg-background",
        )}
      >
        <Image
          src={screen.src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 140px, 25vw"
          className={screen.letterbox ? "object-contain" : "object-cover"}
        />
      </div>
    </div>
  );
}

export function BrowserWindow({
  src,
  alt,
  label,
  aspect,
  className,
}: {
  src: string;
  alt: string;
  label: string;
  aspect: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "shrink-0 overflow-hidden rounded-lg bg-background shadow-[0_10px_24px_rgb(21_21_21/0.16)] ring-2 ring-ink",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 bg-ink px-2.5 py-1.5">
        {[0, 1, 2].map((dot) => (
          <span key={dot} aria-hidden className="size-1.5 rounded-full bg-white/35" />
        ))}
        <span className="ml-1 flex-1 truncate rounded bg-white/10 px-2 py-0.5 text-center text-[10px] font-medium text-on-dark-muted">
          {label}
        </span>
      </div>
      <div className={cn("relative", aspect)}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 360px, 50vw" className="object-cover" />
      </div>
    </div>
  );
}
