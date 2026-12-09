import { MediaCard } from "@/common/components/MediaCard";
import { MockupStage } from "@/common/components/MockupStage";
import { Tag } from "@/common/components/Tag";
import type { Product } from "@/content/shared";
import type { Dictionary } from "@/i18n/types";

type Projects = Dictionary["projects"];

/**
 * Stage of the product's screens: a fixed ratio (16:10, 2:1 on `lg`) on a card whose width never depends on
 * the category, so the stage keeps the same size whichever category is selected.
 */
const stage = "aspect-[16/10] w-full rounded-xl rounded-bl-none bg-surface lg:aspect-[2/1]";

/**
 * One product of the projects section: who it was built for and for how long, its screens, then its name
 * with its support and technologies, its key facts, what it is for, the contribution and a technical note.
 * Texts that are not known yet (empty in the dictionary) are not drawn; a product without screens keeps
 * an empty stage, so screens can be added later without moving anything.
 */
export const ProductCard = ({
  product,
  copy,
  client,
  labels,
  stageWidth,
}: {
  product: Product;
  copy: Projects["apps"][Product["id"]];
  client: Projects["items"][Product["client"]];
  labels: Pick<Projects, "contributionLabel" | "screens" | "inProgress">;
  /** Widest rendered width of the stage, in px, to pick image sizes. */
  stageWidth: number;
}) => {
  const duration = product.inProgress ? labels.inProgress : copy.duration || client.duration;
  const tech = product.tech.join(" · ");
  return (
    <MediaCard
      className="h-full"
      header={
        <>
          <p className="text-sm font-semibold text-ink">
            {client.client}
            {duration && ` • ${duration}`}
          </p>
        </>
      }
      media={
        product.mockups.length > 0 ? (
          <MockupStage
            mockups={product.mockups}
            maxWidth={stageWidth}
            alt={copy.screensAlt}
            labels={labels.screens}
            zoomable={!product.inProgress}
            className={stage}
          />
        ) : (
          <div aria-hidden className={stage} />
        )
      }
      footer={
        copy.note && <p className="border-t border-border pt-3 text-sm text-pretty text-ink-soft">{copy.note}</p>
      }
    >
      <h3 className="flex flex-wrap items-baseline gap-x-2">
        <span className="font-heading text-xl leading-tight font-semibold text-ink">{copy.name}</span>
        {(copy.support || tech) && (
          <span className="text-sm font-medium">
            {/* Flex drops the space between the spans, so screen readers would hear "CocoMobile". */}
            <span className="sr-only">, </span>
            {/* The support in Ash Grey, the technologies in ink: two kinds of fact, two tones. */}
            {copy.support && <span className="text-ink-muted">{copy.support}</span>}
            {copy.support && tech && <span className="text-ink-muted"> · </span>}
            {tech && <span className="font-semibold text-ink">{tech}</span>}
          </span>
        )}
      </h3>
      {copy.tags.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {copy.tags.map((tag) => (
            <Tag key={tag} tone="ink" className="px-2.5 py-1 text-xs">
              {tag}
            </Tag>
          ))}
        </ul>
      )}
      {copy.context && <p className="text-base text-pretty text-ink-soft">{copy.context}</p>}
      {copy.contribution && (
        <p className="text-base text-pretty text-ink">
          <span className="font-semibold">{labels.contributionLabel}</span> {copy.contribution}
        </p>
      )}
    </MediaCard>
  );
};
