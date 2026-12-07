import { TrendingUp } from "lucide-react";
import type { ProjectVisual as ProjectVisualData } from "@/content/shared";
import type { Dictionary } from "@/content/types";
import { ProjectVisual } from "./ProjectVisual";

type Labels = Pick<Dictionary["projects"], "contextLabel" | "contributionLabel" | "alts">;

export function ProjectSlide({
  project,
  visual,
  labels,
}: {
  project: Dictionary["projects"]["items"][keyof Dictionary["projects"]["items"]];
  visual: ProjectVisualData;
  labels: Labels;
}) {
  return (
    <div className="group grid items-center gap-6 md:gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
      <ProjectVisual visual={visual} alts={labels.alts} />
      <article className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold text-muted-foreground">
            {project.client} • {project.support}
          </p>
          <h3 className="font-heading text-3xl font-semibold tracking-[-0.02em] text-ink">{project.domain}</h3>
        </div>
        <dl className="flex flex-col gap-3 text-[15px] leading-relaxed">
          <div>
            <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{labels.contextLabel}</dt>
            <dd className="text-ink-soft">{project.context}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{labels.contributionLabel}</dt>
            <dd className="text-ink-soft">{project.contribution}</dd>
          </div>
        </dl>
        {(project.impact || visual.stack.length > 0) && (
          <div className="flex flex-wrap items-center gap-2">
            {project.impact && (
              <span className="flex items-center gap-1.5 rounded-[10px] rounded-bl-none bg-ink px-3 py-1.5 text-sm font-semibold text-white">
                <TrendingUp className="size-4" aria-hidden />
                {project.impact}
              </span>
            )}
            {visual.stack.map((tech) => (
              <span key={tech} className="rounded-[10px] rounded-bl-none bg-surface px-3 py-1.5 text-sm font-medium text-ink">
                {tech}
              </span>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
