import type { ReactNode } from "react";
import { cn } from "cn";

/**
 * A card in four rows: a header, a media area, a body and a footer. It spans four rows of its parent grid
 * and lays its parts on them (subgrid), so in a row of cards every header, media, body and footer starts
 * on the same line, whatever each body holds; the parent sizes the rows (e.g. `grid-rows-[auto_auto_auto_1fr]`).
 * Without a footer, the last row stays empty.
 */
export const MediaCard = ({
  header,
  media,
  children,
  footer,
  className,
}: {
  header: ReactNode;
  media: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) => {
  return (
    <article className={cn("row-span-4 grid grid-rows-subgrid gap-y-4", className)}>
      <header>{header}</header>
      {media}
      <div className="flex flex-col gap-3">{children}</div>
      <footer>{footer}</footer>
    </article>
  );
};
