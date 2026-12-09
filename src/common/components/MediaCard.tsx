import type { ReactNode } from "react";
import { cn } from "cn";

/**
 * A card in three rows: a header, a media area, a body. It spans three rows of its parent grid and lays
 * its parts on them (subgrid), so in a row of cards every header, media and body starts on the same line;
 * the parent sizes the rows (e.g. `grid-rows-[auto_minmax(0,1fr)_auto]` to give the media the free height).
 */
export const MediaCard = ({
  header,
  media,
  children,
  className,
}: {
  header: ReactNode;
  media: ReactNode;
  children: ReactNode;
  className?: string;
}) => {
  return (
    <article className={cn("row-span-3 grid grid-rows-subgrid gap-y-4", className)}>
      <header>{header}</header>
      {media}
      <div className="flex flex-col gap-3">{children}</div>
    </article>
  );
};
