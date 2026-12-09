import { cn } from "cn";
import { Highlighted } from "@/common/components/Highlighted";

/**
 * A section's heading: the h2 and its description, nothing above them. The description sits under the
 * title on small screens; on `lg` the title leads on seven columns and the description faces it on the
 * last five, flush with the content's right edge, both ending on the same baseline.
 * `id` goes on the h2 so the section can point `aria-labelledby` at it.
 * The description's keywords are marked with `**…**` in the dictionary (see `Highlighted`).
 */
export const SectionHeader = ({
  id,
  title,
  description,
  className,
}: {
  id: string;
  title: string;
  description: string;
  className?: string;
}) => {
  return (
    <header
      className={cn(
        "grid gap-4 lg:grid-cols-12 lg:[align-items:last_baseline] lg:gap-x-16",
        className,
      )}
    >
      <h2 id={id} className="max-w-lg text-balance text-ink lg:col-span-7">
        {title}
      </h2>
      <p className="max-w-130 text-lg text-pretty text-ink-soft lg:col-span-5">
        <Highlighted text={description} />
      </p>
    </header>
  );
};
