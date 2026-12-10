import { Rocket, ShieldCheck, Wallet } from "lucide-react";
import { Reveal } from "@/common/components/Reveal";
import type { Dictionary } from "@/i18n/types";

// In the order of `method.principles`: budget, first release, tests.
const icons = [Wallet, Rocket, ShieldCheck];

export const MethodPrinciples = ({ principles }: { principles: Dictionary["method"]["principles"] }) => {
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {principles.map((principle, index) => {
        const Icon = icons[index] ?? ShieldCheck;
        return (
          <Reveal as="li" key={principle.title} delay={(index + 1) as 1 | 2 | 3} className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-sm rounded-bl-none bg-ink text-white">
              <Icon className="size-4" aria-hidden />
            </span>
            <div>
              <p className="font-heading text-base font-semibold text-ink">{principle.title}</p>
              <p className="text-base text-pretty text-ink-soft">{principle.description}</p>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
};
