import { Reveal } from "@/common/components/Reveal";
import type { Dictionary } from "@/content/types";
import { ServiceCard } from "./components/ServiceCard";

export function ServicesSection({ services }: { services: Dictionary["services"] }) {
  return (
    <section id="services" aria-labelledby="services-title" className="screen-section flex flex-col justify-center bg-surface-dark">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10">
        <Reveal className="flex flex-col gap-2">
          <p className="font-heading text-sm font-semibold text-on-dark-muted">{services.kicker}</p>
          <h2 id="services-title" className="font-heading text-3xl font-semibold tracking-[-0.02em] text-white md:text-5xl">
            {services.title}
          </h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {services.items.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </ul>
        <Reveal className="mt-8">
          <p className="text-sm text-on-dark-muted">{services.footnote}</p>
        </Reveal>
      </div>
    </section>
  );
}
