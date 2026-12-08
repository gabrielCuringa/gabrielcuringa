import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { LocaleLink } from "@/i18n/LocaleLink";
import { cn } from "@/lib/utils";

/**
 * A text button for the alternative action next to a PrimaryButton: ink text over a light underline
 * that turns ink on hover. Same height as the primary so the two align on one line.
 */
export const SecondaryButton = ({
  href,
  children,
  icon: Icon,
  className,
}: {
  /** Site-relative ("/", "#contact"); LocaleLink points it into the current locale. */
  href: string;
  children: ReactNode;
  /** Trailing icon; `null` for none. */
  icon?: LucideIcon | null;
  className?: string;
}) => {
  return (
    <LocaleLink
      href={href}
      className={cn(
        "group inline-flex h-[52px] w-fit shrink-0 items-center gap-2 rounded-xs text-base font-semibold whitespace-nowrap text-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        className,
      )}
    >
      <span className="underline decoration-border decoration-[1.5px] underline-offset-[6px] transition-colors duration-300 group-hover:decoration-ink">
        {children}
      </span>
      {Icon && (
        <Icon
          className="size-[18px] transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      )}
    </LocaleLink>
  );
};
