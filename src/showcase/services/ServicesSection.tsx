import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/common/components/SectionHeader";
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
      <Reveal className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 lg:gap-16">
        <SectionHeader
          id="services-title"
          kicker={services.kicker}
          title={services.title}
          description={services.lead}
        />
        <ServicesShowcase services={services} />
      </Reveal>
    </section>
  );
};
