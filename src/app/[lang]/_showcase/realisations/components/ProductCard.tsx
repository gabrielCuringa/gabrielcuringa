import { MediaCard } from "@/common/components/MediaCard";
import { MockupStage } from "@/common/components/MockupStage";
import { Tag } from "@/common/components/Tag";
import type { Product } from "@/content/shared";
import type { Dictionary } from "@/i18n/types";

type Projects = Dictionary["projects"];

/** Stage of the product's screens: 4:3 below `lg`, the card's free height on `lg` (the section fits the screen). */
const stage = "aspect-[4/3] w-full rounded-xl rounded-bl-none bg-surface lg:aspect-auto lg:h-full lg:contain-size";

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
  labels: Pick<Projects, "contributionLabel" | "noteLabel">;
  /** Widest rendered width of the stage, in px, to pick image sizes. */
  stageWidth: number;
}) => {
  const caption = [copy.support, ...product.tech].filter(Boolean).join(" · ");
  return (
    <MediaCard
      className="h-full"
      header={
        <>
          <p className="text-sm font-semibold text-ink">
            {client.client}
            {client.duration && ` • ${client.duration}`}
          </p>
          {client.about && <p className="text-sm text-ink-muted">{client.about}</p>}
        </>
      }
      media={
        product.mockups.length > 0 ? (
          <MockupStage mockups={product.mockups} maxWidth={stageWidth} alt={copy.screensAlt} className={stage} />
        ) : (
          <div aria-hidden className={stage} />
        )
      }
    >
      <h3 className="flex flex-wrap items-baseline gap-x-2">
        <span className="font-heading text-xl leading-tight font-semibold text-ink">{copy.name}</span>
        {caption && (
          <span className="text-sm font-medium text-ink-muted">
            {/* Flex drops the space between the two spans, so screen readers would hear "CocoMobile". */}
            <span className="sr-only">, </span>
            {caption}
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
      {copy.note && (
        <p className="flex flex-col gap-0.5 border-t border-border pt-3 text-sm text-pretty text-ink-soft">
          <span className="font-semibold text-ink-muted">{labels.noteLabel}</span>
          {copy.note}
        </p>
      )}
    </MediaCard>
  );
};
