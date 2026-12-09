import type { ReactNode } from "react";
import { cn } from "cn";

/**
 * A short label with the comma corner. `ink` marks what stands out (a key fact, a main technology);
 * `surface` is the quiet default. A list item by default, since tags come in lists.
 */
export const Tag = ({
  children,
  tone = "surface",
  as: Element = "li",
  className,
}: {
  children: ReactNode;
  tone?: "ink" | "surface";
  as?: "li" | "span";
  className?: string;
}) => {
  return (
    <Element
      className={cn(
        "rounded-sm rounded-bl-none px-3 py-1.5 text-sm",
        tone === "ink" ? "bg-ink font-semibold text-white" : "bg-surface font-medium text-ink",
        className,
      )}
    >
      <span className="cap-center">{children}</span>
    </Element>
  );
};
