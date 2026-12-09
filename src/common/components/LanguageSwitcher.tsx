"use client";

import { localeNames, localePath, locales } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";
import { ButtonGroup } from "@/common/components/ui/button-group";
import { cn } from "cn";

/**
 * One option per locale of `i18n/config`, drawn like the Surface Tabs: the options sit on a Very Light
 * Grey surface that surrounds them (14px radius, 4px inset, so the 10px options stay concentric), lift to
 * white on hover and turn ink with the comma corner when current. The group is a shadcn ButtonGroup; the
 * options are plain anchors (changing locale is a navigation, with `hrefLang`) and carry no `data-slot`,
 * so the group keeps their own corners instead of joining them.
 */
export const LanguageSwitcher = ({ label }: { label: string }) => {
  const locale = useLocale();
  return (
    <nav aria-label={label}>
      <ButtonGroup className="gap-0.5 rounded-md rounded-bl-none bg-surface p-1">
        {locales.map((code) => {
          const current = code === locale;
          return (
            <a
              key={code}
              href={localePath(code)}
              hrefLang={code}
              lang={code}
              title={localeNames[code]}
              aria-current={current ? "page" : undefined}
              className={cn(
                "relative flex h-7 min-w-9 items-center justify-center rounded-sm px-2 text-xs font-semibold uppercase select-none",
                "[transition:scale_350ms_var(--ease-spring),background-color_75ms_ease-out,color_75ms_ease-out]",
                "active:scale-95 motion-reduce:active:scale-100",
                // Stretches the touch area to 44px high without changing the option's look.
                "after:absolute after:inset-x-0 after:-inset-y-2",
                current
                  ? "rounded-bl-none bg-ink text-white"
                  : "text-ink-soft hover:bg-background hover:text-ink",
              )}
            >
              {/* The name starts with the visible code, so "EN" can be said to a voice control. */}
              <span className="cap-center">{code}</span>
              <span className="sr-only">, {localeNames[code]}</span>
            </a>
          );
        })}
      </ButtonGroup>
    </nav>
  );
};
