import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/common/components/ui/button";
import { localePath, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** Primary call to action to the contact section (hero, service details). */
export function ContactButton({ locale, label }: { locale: Locale; label: string }) {
  return (
    <a
      href={localePath(locale, "#contact")}
      className={cn(buttonVariants({ size: "lg" }), "group h-[52px] w-fit rounded-[16px] rounded-bl-none px-[22px] text-base")}
    >
      {label}
      <ArrowRight className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}
