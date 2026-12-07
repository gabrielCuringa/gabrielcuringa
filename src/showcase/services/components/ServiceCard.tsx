import { Check, Code2, Plug, SearchCheck } from "lucide-react";
import { Reveal } from "@/common/components/Reveal";
import type { Dictionary, ServiceId } from "@/content/types";

const icons: Record<ServiceId, typeof Code2> = { custom: Code2, audit: SearchCheck, integration: Plug };

export function ServiceCard({
  service,
  index,
}: {
  service: Dictionary["services"]["items"][number];
  index: number;
}) {
  const Icon = icons[service.id];
  return (
    <Reveal
      as="li"
      delay={(index + 1) as 1 | 2 | 3}
      className="group row-span-4 grid grid-rows-subgrid gap-4 rounded-[20px] rounded-bl-none bg-surface-dark-raised p-7 transition-colors duration-300 hover:bg-[color-mix(in_oklab,var(--surface-dark-raised),white_6%)]"
    >
      <div className="flex items-center justify-between">
        <Icon className="size-7 text-white transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
        <span aria-hidden className="font-heading text-sm font-semibold text-on-dark-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="font-heading text-2xl font-semibold text-white">{service.title}</h3>
      <p className="text-[15px] leading-relaxed text-on-dark-muted">{service.description}</p>
      <ul className="flex flex-col gap-2.5 border-t border-white/10 pt-5">
        {service.points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-white">
            <Check className="mt-0.5 size-4 shrink-0 text-on-dark-muted" aria-hidden />
            {point}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
