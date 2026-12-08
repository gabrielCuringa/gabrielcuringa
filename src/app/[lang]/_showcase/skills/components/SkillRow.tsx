import { cn } from "cn";
import { Reveal } from "@/common/components/Reveal";

/**
 * One group of the skills sheet, between hairlines: the group's name, then its
 * technologies as tags, the main stack first and in ink. Name and tags side by side on `lg`, so the
 * whole sheet fits one screen; stacked below.
 */
export const SkillRow = ({
  title,
  tech,
  core,
  techLabel,
  coreLegend,
  index,
}: {
  title: string;
  tech: string[];
  /** The main-stack technologies among `tech`. */
  core: string[];
  /** Accessible name of the technologies list. */
  techLabel: string;
  /** Spoken after a main-stack technology, which is otherwise only marked by its colour. */
  coreLegend: string;
  index: number;
}) => {
  return (
    <Reveal
      as="li"
      delay={Math.min(index, 4) as 0 | 1 | 2 | 3 | 4}
      className="grid gap-4 border-t border-border py-5 last:border-b lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-x-10 lg:py-4"
    >
      {/* lg:pt-1 lines the name up with the first row of tags. */}
      <h3 className="self-start font-heading text-xl leading-tight font-semibold text-ink lg:pt-1">{title}</h3>
      <ul aria-label={techLabel} className="flex flex-wrap content-start gap-2">
        {[...tech]
          .sort((a, b) => Number(core.includes(b)) - Number(core.includes(a)))
          .map((name) => {
            const main = core.includes(name);
            return (
              <li
                key={name}
                className={cn(
                  "rounded-sm rounded-bl-none px-3 py-1.5 text-sm",
                  main ? "bg-ink font-semibold text-white" : "bg-surface font-medium text-ink",
                )}
              >
                {name}
                {main && <span className="sr-only">, {coreLegend}</span>}
              </li>
            );
          })}
      </ul>
    </Reveal>
  );
};
