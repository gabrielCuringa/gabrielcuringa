import { Reveal } from "@/common/components/Reveal";
import type { Dictionary } from "@/i18n/types";
import { ServicesShowcase } from "./components/ServicesShowcase";

export function ServicesSection({
  services,
  cta,
}: {
  services: Dictionary["services"];
  cta: string;
}) {
  return (
    <section id="services" aria-labelledby="services-title" className="screen-section flex flex-col justify-center">
      <Reveal className="mx-auto w-full max-w-7xl px-5 py-20 md:px-8">
        <ServicesShowcase services={services} cta={cta} />
      </Reveal>
    </section>
  );
}
