"use client";

import { locales, localePath, type Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/utils";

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
                  "block rounded-[calc(var(--radius-sm)-2px)] px-2 py-1 text-xs font-semibold uppercase transition-colors",
                  current
                    ? "bg-ink text-white"
                    : "text-ink-soft hover:text-ink",
                )}
              >
                <span aria-hidden>{code}</span>
                <span className="sr-only">{names[code]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
