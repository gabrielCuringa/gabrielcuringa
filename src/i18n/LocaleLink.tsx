"use client";

import type { ComponentProps } from "react";
import { useLocaleHref } from "./LocaleProvider";

/** An `<a>` whose site-relative `href` ("/", "#contact") points into the current locale. */
export const LocaleLink = ({ href, ...props }: ComponentProps<"a"> & { href: string }) => {
  return <a href={useLocaleHref(href)} {...props} />;
};
