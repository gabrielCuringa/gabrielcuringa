import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/app/[lang]/_showcase/components/SectionHeader";
import type { Dictionary } from "@/i18n/types";
import { ServicesShowcase } from "./components/ServicesShowcase";

export const ServicesSection = ({
  services,
}: {
  services: Dictionary["services"];
}) => {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="screen-section flex flex-col"
    >
      <Reveal className="mx-auto my-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-20 md:px-8">
        <SectionHeader
          id="services-title"
          title={services.title}
          description={services.lead}
        />
        <ServicesShowcase services={services} />
      </Reveal>
    </section>
  );
};
