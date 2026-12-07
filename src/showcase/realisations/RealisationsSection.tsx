import { Reveal } from "@/common/components/Reveal";
import { projectVisuals } from "@/content/shared";
import type { Dictionary } from "@/content/types";
import { ProjectCarousel } from "./components/ProjectCarousel";
import { ProjectSlide } from "./components/ProjectSlide";

export function RealisationsSection({ projects }: { projects: Dictionary["projects"] }) {
  const slides = projectVisuals.map((visual) => {
    const project = projects.items[visual.id];
    return {
      id: visual.id,
      label: project.client,
      content: <ProjectSlide project={project} visual={visual} labels={projects} />,
    };
  });

  return (
    <section id="realisations" aria-labelledby="realisations-title" className="screen-section flex flex-col justify-center">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-20 md:px-10">
        <Reveal className="flex flex-col gap-2">
          <p className="font-heading text-sm font-semibold text-muted-foreground">{projects.kicker}</p>
          <h2 id="realisations-title" className="font-heading text-3xl font-semibold tracking-[-0.02em] text-ink md:text-5xl">
            {projects.title}
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <ProjectCarousel
            slides={slides}
            label={projects.carouselLabel}
            slideLabel={projects.slideLabel}
            previous={projects.previous}
            next={projects.next}
          />
        </Reveal>
      </div>
    </section>
  );
}
