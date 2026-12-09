import { Carousel } from "@/common/components/Carousel";
import { Reveal } from "@/common/components/Reveal";
import { SectionHeader } from "@/common/components/SectionHeader";
import { SegmentedTabs } from "@/common/components/SegmentedTabs";
import { productCategories } from "@/content/shared";
import type { Dictionary } from "@/i18n/types";
import { cn } from "cn";
import { ProductCard } from "./components/ProductCard";

/**
 * The cards' track: one card per view on a phone, the next one peeking to invite the swipe; two from `sm`;
 * three on `lg` (two when the category has only two products). Three shared rows (header, screens, text)
 * keep every card's parts aligned; the screens take the free height.
 */
const track = (count: number) =>
  cn(
    "grid grid-flow-col grid-rows-[auto_minmax(9rem,1fr)_auto] lg:min-h-min gap-x-4 auto-cols-[85%] sm:gap-x-6 sm:auto-cols-[calc((100%-1.5rem)/2)]",
    count > 2 && "lg:auto-cols-[calc((100%-3rem)/3)]",
  );

/**
 * The projects, sorted by kind of product: a segmented control picks the category, a carousel shows its
 * products. On `lg` the section is exactly one screen high (never under 44rem): the carousel takes what
 * the header and the control leave, and the cards' screens absorb the rest.
 */
export const RealisationsSection = ({ projects }: { projects: Dictionary["projects"] }) => {
  const tabs = productCategories.map((category) => ({
    id: category.id,
    label: projects.categories[category.id].label,
    count: category.products.length,
    content: (
      <Carousel
        className="lg:flex-1"
        controls="bottom"
        trackClassName={track(category.products.length)}
        slideClassName="row-span-3 grid w-auto grid-rows-subgrid"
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
              stageWidth={category.products.length > 2 ? 400 : 600}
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
      className="screen-section flex flex-col justify-center lg:min-h-[max(44rem,calc(100svh-var(--header-h)))]"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-20 md:px-8 lg:flex-1 lg:gap-6 lg:py-10">
        <Reveal>
          <SectionHeader id="realisations-title" title={projects.title} description={projects.lead} />
        </Reveal>
        <Reveal delay={1} className="lg:flex lg:flex-1 lg:flex-col">
          <SegmentedTabs label={projects.categoriesLabel} tabs={tabs} className="lg:flex-1" />
        </Reveal>
      </div>
    </section>
  );
};
