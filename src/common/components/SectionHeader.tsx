import { cn } from "@/lib/utils";

/**
 * A section's heading: the kicker, then the h2 and an optional description side by side on `lg`.
 * `id` goes on the h2 so the section can point `aria-labelledby` at it.
 */
export const SectionHeader = ({
  id,
  kicker,
  title,
  className,
}: {
  id: string;
  kicker: string;
  title: string;
  description?: string;
  className?: string;
}) => {
  return (
    <header className={cn("flex flex-col gap-2", className)}>
      <p className="text-sm font-semibold text-muted-foreground">{kicker}</p>
      <h2 id={id} className="max-w-lg text-balance text-ink">
        {title}
      </h2>
    </header>
  );
};
