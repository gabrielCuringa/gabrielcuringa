import { ArrowDown } from "lucide-react";
import { LocaleLink } from "@/i18n/LocaleLink";
import { cn } from "cn";

/**
 * Tells the visitor the page goes on below the hero, and takes them to the services in one tap. The
 * arrow nudges down a few times after the hero has entered, then rests: a hint, not a loop.
 */
export const ScrollCue = ({
  href,
  label,
  className,
}: {
  /** Site-relative anchor of the next section. */
  href: string;
  label: string;
  className?: string;
}) => {
  return (
    <LocaleLink
      href={href}
      className={cn(
        "group mx-auto mb-8 flex w-fit flex-col items-center gap-3 rounded-md text-sm font-semibold text-ink-soft transition-colors duration-200 hover:text-ink focus-visible:outline-offset-4",
        className,
      )}
    >
      <span>{label}</span>
      <span
        className="flex size-11 items-center justify-center rounded-md rounded-bl-none bg-surface text-ink transition-colors duration-200 group-hover:bg-ink group-hover:text-white"
        aria-hidden
      >
        <ArrowDown className="size-[18px] animate-nudge-down motion-reduce:animate-none" />
      </span>
    </LocaleLink>
  );
};
