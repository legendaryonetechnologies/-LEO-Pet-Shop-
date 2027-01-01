import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { featuredGearItems } from '../data/catalog';
import type { FeaturedGearItem } from '../types/shop';

interface FeaturedGearSectionProps {
  onOpenLightbox: (item: FeaturedGearItem) => void;
  onJumpToCatalog: (catalogId?: string) => void;
}

const toneBg: Record<FeaturedGearItem['tone'], string> = {
  peach: 'bg-peach-tint border-peach/35',
  sky: 'bg-sky-soft/75 border-sky/40',
  pine: 'bg-pine-wash/80 border-pine/15',
};

export function FeaturedGearSection({
  onOpenLightbox,
  onJumpToCatalog,
}: FeaturedGearSectionProps) {
  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-peach-deep">
            03 · Featured gear
          </p>
          <h2
            id="featured-heading"
            className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl"
          >
            Everyday pieces chosen for calm, joyful homes
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            A curated visual lookbook pairing soft sky blue, warm peach, and deep pine
            green textures across resting, mealtime, walk, and play corners.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          {featuredGearItems.map((item, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <article
                key={item.id}
                className={`leo-card flex flex-col justify-between overflow-hidden rounded-[1.75rem] border p-4 sm:p-5 ${toneBg[item.tone]} ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(item)}
                    className={`group relative block w-full overflow-hidden rounded-2xl bg-white/60 ${
                      isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                    aria-label={`Open full view of ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width={640}
                      height={480}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-pine shadow-xs transition-colors group-hover:bg-pine group-hover:text-white">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-pine/75">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-pine sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-pine/10 pt-3.5 text-xs">
                  <span className="font-medium text-muted">{item.detailLine}</span>
                  <button
                    type="button"
                    onClick={() => onJumpToCatalog(item.catalogId)}
                    className="inline-flex items-center gap-1 font-semibold text-pine hover:text-peach-deep"
                  >
                    <span>Inspect item</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
