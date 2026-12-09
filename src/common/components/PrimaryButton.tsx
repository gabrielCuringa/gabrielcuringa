import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { buttonVariants } from "@/common/components/ui/button";
import { LocaleLink } from "@/i18n/LocaleLink";
import { cn } from "cn";

/** The main action of a block: ink fill, comma corner, icon nudging right on hover. One per block. */
export const PrimaryButton = ({
  href,
  children,
  icon: Icon = ArrowRight,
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
        buttonVariants({ size: "lg" }),
        "group h-[52px] w-fit rounded-[16px] rounded-bl-none px-[22px] text-base",
        className,
      )}
    >
      <span className="cap-center">{children}</span>
      {Icon && (
        <Icon
          className="size-[18px] transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      )}
    </LocaleLink>
  );
};
