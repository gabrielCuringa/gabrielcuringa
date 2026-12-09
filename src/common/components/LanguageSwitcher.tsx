"use client";

import { locales, localePath, type Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";
import { cn } from "cn";

const names: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  co: "Corsu",
};

export const LanguageSwitcher = ({ label }: { label: string }) => {
  const locale = useLocale();
  return (
    <nav aria-label={label}>
      <ul className="flex items-center rounded-sm bg-surface p-0.5">
        {locales.map((code) => {
          const current = code === locale;
          return (
            <li key={code}>
              <a
                href={localePath(code)}
                hrefLang={code}
                lang={code}
                title={names[code]}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "relative block rounded-[calc(var(--radius-sm)-2px)] px-2 py-1 text-xs font-semibold uppercase transition-colors",
                  // Stretches the touch area to 44px high without changing the pill's look.
                  "after:absolute after:inset-x-0 after:-inset-y-2.5",
                  current
                    ? "bg-ink text-white"
                    : "text-ink-soft hover:text-ink",
                )}
              >
                {/* The name starts with the visible code, so "EN" can be said to a voice control. */}
                {code}
                <span className="sr-only">, {names[code]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
