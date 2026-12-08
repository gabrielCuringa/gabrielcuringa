import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/common/components/SectionHeader";
import type { Dictionary } from "@/i18n/types";
import { MethodPrinciples } from "./components/MethodPrinciples";
import { MethodStep } from "./components/MethodStep";

export const MethodSection = ({ method }: { method: Dictionary["method"] }) => {
  return (
    <section id="methode" aria-labelledby="methode-title" className="screen-section flex flex-col justify-center">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-20 md:px-8">
        <Reveal>
          <SectionHeader id="methode-title" kicker={method.kicker} title={method.title} description={method.intro} />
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
};
