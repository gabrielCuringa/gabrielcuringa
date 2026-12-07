import { Reveal } from "@/common/components/Reveal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { ServicesShowcase } from "./components/ServicesShowcase";

export function ServicesSection({
  services,
  cta,
  locale,
}: {
  services: Dictionary["services"];
  cta: string;
  locale: Locale;
}) {
  return (
    <section id="services" aria-labelledby="services-title" className="screen-section flex flex-col justify-center">
      <Reveal className="mx-auto w-full max-w-7xl px-5 py-20 md:px-8">
        <ServicesShowcase services={services} cta={cta} locale={locale} />
      </Reveal>
    </section>
  );
}
