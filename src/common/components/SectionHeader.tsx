import { cn } from "cn";
import { Highlighted } from "./Highlighted";

/**
 * A section's heading: the kicker, then the h2 with its description. The description sits under the
 * title on small screens and faces it on `lg`, aligned on its last line.
 * `id` goes on the h2 so the section can point `aria-labelledby` at it.
 * The description's keywords are marked with `**…**` in the dictionary (see `Highlighted`).
 */
export const SectionHeader = ({
  id,
  kicker,
  title,
  description,
  className,
}: {
  id: string;
  kicker: string;
  title: string;
  description: string;
  className?: string;
}) => {
  return (
    <header
      className={cn(
        "grid gap-2 lg:grid-cols-2 lg:items-end lg:gap-x-16",
        className,
      )}
    >
      <p className="text-sm font-semibold text-muted-foreground lg:col-span-2">
        {kicker}
      </p>
      <h2 id={id} className="max-w-lg text-balance text-ink">
        {title}
      </h2>
      <p className="mt-2 max-w-130 text-lg text-ink-soft lg:mt-0">
        <Highlighted text={description} />
      </p>
    </header>
  );
};
