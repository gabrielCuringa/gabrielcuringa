import { cn } from "@/lib/utils";

/** The semicolon mark from the logo: a round dot above a comma with a square bottom-left corner. */
export function Semicolon({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex flex-col gap-[0.16em] pb-[0.04em]", className)}>
      <span className="size-[0.27em] rounded-full bg-muted-foreground" />
      <span className="h-[0.35em] w-[0.27em] rounded-[0.27em] rounded-bl-none bg-muted-foreground" />
    </span>
  );
}

export function Logo({ tagline, className }: { tagline: string; className?: string }) {
  return (
    <span className={cn("flex flex-col gap-1", className)}>
      <span className="flex items-end gap-[0.1em] font-heading text-[26px] leading-none font-semibold tracking-[-0.04em] text-ink">
        gabriel curinga
        <Semicolon />
      </span>
      <span className="font-heading text-xs font-medium text-muted-foreground">
        {tagline}
      </span>
    </span>
  );
}

export function IconChip({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-14 shrink-0 items-center justify-center rounded-xl bg-background",
        className,
      )}
    >
      <span className="flex items-end gap-[0.06em] font-heading text-[28px] leading-none font-semibold text-ink">
        g
        <Semicolon />
      </span>
    </span>
  );
}
