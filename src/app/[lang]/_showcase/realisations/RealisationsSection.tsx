import { Carousel } from "@/common/components/Carousel";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/app/[lang]/_showcase/components/SectionHeader";
import { SurfaceTabs } from "@/common/components/SurfaceTabs";
import { productCategories } from "@/content/shared";
import type { Dictionary } from "@/i18n/types";
import { ProductCard } from "./components/ProductCard";

/**
 * The cards' track: one card per view on a phone, as wide as the content; two from `sm`;
 * three on `lg`, whatever the category holds, so a card (and its screens) is the same size in every
 * category. Four shared rows (header, screens, text, technical note) keep every card's parts aligned.
 */
const track =
  "grid grid-flow-col grid-rows-[auto_auto_auto_1fr] gap-x-4 auto-cols-[100%] sm:gap-x-6 sm:auto-cols-[calc((100%-1.5rem)/2)] lg:auto-cols-[calc((100%-3rem)/3)]";

/**
 * The projects, sorted by kind of product: a segmented control picks the category, a carousel shows its
 * products. The section is at least one screen high; its content starts at the top so the control and
 * the screens never move when the category changes.
 */
export const RealisationsSection = ({ projects }: { projects: Dictionary["projects"] }) => {
  const tabs = productCategories.map((category) => ({
    id: category.id,
    label: projects.categories[category.id].label,
    count: category.products.length,
    content: (
      <Carousel
        controls="bottom"
        trackClassName={track}
        slideClassName="row-span-4 grid w-auto grid-rows-subgrid"
        labels={{
          region: projects.categories[category.id].title,
          slide: projects.slideLabel,
          previous: projects.previous,
          next: projects.next,
        }}
        slides={category.products.map((product) => ({
          id: product.id,
          label: projects.apps[product.id].name,
          content: (
            <ProductCard
              product={product}
              copy={projects.apps[product.id]}
              client={projects.items[product.client]}
              labels={projects}
              stageWidth={400}
            />
          ),
        }))}
      />
    ),
  }));

  return (
    <section
      id="realisations"
      aria-labelledby="realisations-title"
      className="screen-section flex flex-col"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-20 md:px-8 lg:gap-6 lg:py-10">
        <Reveal>
          <SectionHeader id="realisations-title" title={projects.title} description={projects.lead} />
        </Reveal>
        <Reveal delay={1}>
          <SurfaceTabs label={projects.categoriesLabel} tabs={tabs} className="lg:gap-5" />
        </Reveal>
      </div>
    </section>
  );
};
