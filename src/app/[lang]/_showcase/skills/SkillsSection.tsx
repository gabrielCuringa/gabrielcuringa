import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/app/[lang]/_showcase/components/SectionHeader";
import { skillGroups } from "@/content/shared";
import type { Dictionary } from "@/i18n/types";
import { SkillRow } from "./components/SkillRow";

/** The technical profile, for recruiters and clients looking for a freelancer: groups by field, main stack in ink. */
export const SkillsSection = ({ skills }: { skills: Dictionary["skills"] }) => {
  return (
    <section
      id="competences"
      aria-labelledby="competences-title"
      className="screen-section flex flex-col justify-center"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-20 md:px-8 lg:py-16">
        <Reveal>
          <SectionHeader id="competences-title" title={skills.title} description={skills.lead} />
        </Reveal>
        <ul>
          {skillGroups.map((group, index) => {
            const item = skills.items[group.id];
            return (
              <SkillRow
                key={group.id}
                title={item.title}
                tech={group.tech}
                core={group.core}
                coreLegend={skills.coreLegend}
                techLabel={skills.techLabel.replace("{group}", item.title)}
                index={index}
              />
            );
          })}
        </ul>
      </div>
    </section>
  );
};
