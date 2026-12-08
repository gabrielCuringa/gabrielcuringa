import { MockupStage } from "@/common/components/MockupStage";
import type { ProjectVisual as ProjectVisualData } from "@/content/shared";

/** The project's device mockups, composed on a grey rounded card. */
export const ProjectVisual = ({ visual, alt }: { visual: ProjectVisualData; alt: string }) => {
  return (
    <MockupStage
      mockups={visual.mockups}
      maxWidth={720}
      alt={alt}
      className="aspect-[8/5] w-full rounded-xl bg-surface transition-transform duration-500 ease-out group-hover:-translate-y-1"
    />
  );
};
