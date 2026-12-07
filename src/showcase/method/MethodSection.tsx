import { Reveal } from "@/common/components/Reveal";
import type { Dictionary } from "@/content/types";
import { MethodPrinciples } from "./components/MethodPrinciples";
import { MethodStep } from "./components/MethodStep";

export function MethodSection({ method }: { method: Dictionary["method"] }) {
  return (
    <section id="methode" aria-labelledby="methode-title" className="screen-section flex flex-col justify-center">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-20 md:px-10">
        <Reveal className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-2">
            <p className="font-heading text-sm font-semibold text-muted-foreground">{method.kicker}</p>
            <h2 id="methode-title" className="font-heading text-3xl font-semibold tracking-[-0.02em] text-ink md:text-5xl">
              {method.title}
            </h2>
          </div>
          <p className="max-w-xl text-[15px] leading-relaxed text-ink-soft">{method.intro}</p>
        </Reveal>
        <ol className="grid gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-5">
          {method.steps.map((step, index) => (
            <MethodStep key={step.title} step={step} index={index} deliverableLabel={method.deliverableLabel} />
          ))}
        </ol>
        <MethodPrinciples principles={method.principles} />
      </div>
    </section>
  );
}
