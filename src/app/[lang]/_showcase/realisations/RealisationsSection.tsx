import { Carousel } from "@/common/components/Carousel";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/common/components/SectionHeader";
import { projectVisuals } from "@/content/shared";
import type { Dictionary } from "@/i18n/types";
import { ProjectSlide } from "./components/ProjectSlide";

export const RealisationsSection = ({ projects }: { projects: Dictionary["projects"] }) => {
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
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-20 md:px-8">
        <Reveal>
          <SectionHeader
            id="realisations-title"
            kicker={projects.kicker}
            title={projects.title}
            description={projects.lead}
          />
        </Reveal>
        <Reveal delay={1}>
          <Carousel
            slides={slides}
            labels={{
              region: projects.carouselLabel,
              slide: projects.slideLabel,
              previous: projects.previous,
              next: projects.next,
            }}
          />
        </Reveal>
      </div>
    </section>
  );
};
