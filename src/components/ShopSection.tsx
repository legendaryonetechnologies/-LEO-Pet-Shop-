import { useMemo } from 'react';
import { Bookmark, BookmarkCheck, Eye, RotateCcw, Search } from 'lucide-react';
import {
  catalogItems,
  categoryFilterOptions,
  petFilterOptions,
} from '../data/catalog';
import type { CatalogItem, CategoryFilter, PetFilter } from '../types/shop';

interface ShopSectionProps {
  petFilter: PetFilter;
  categoryFilter: CategoryFilter;
  searchQuery: string;
  shortlistIds: string[];
  onPetFilterChange: (value: PetFilter) => void;
  onCategoryFilterChange: (value: CategoryFilter) => void;
  onSearchChange: (value: string) => void;
  onResetFilters: () => void;
  onToggleShortlist: (id: string) => void;
  onOpenDetail: (item: CatalogItem) => void;
}

const accentRing: Record<CatalogItem['accent'], string> = {
  peach: 'bg-peach-soft text-peach-deep',
  sky: 'bg-sky-soft text-sky-deep',
  pine: 'bg-pine-wash text-pine',
};

export function ShopSection({
  petFilter,
  categoryFilter,
  searchQuery,
  shortlistIds,
  onPetFilterChange,
  onCategoryFilterChange,
  onSearchChange,
  onResetFilters,
  onToggleShortlist,
  onOpenDetail,
}: ShopSectionProps) {
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return catalogItems.filter((item) => {
      const matchesPet = petFilter === 'all' || item.pets.includes(petFilter);
      const matchesCat =
        categoryFilter === 'all' || item.category === categoryFilter;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.petLabel.toLowerCase().includes(query);
      return matchesPet && matchesCat && matchesQuery;
    });
  }, [petFilter, categoryFilter, searchQuery]);

  const hasActiveFilter =
    petFilter !== 'all' || categoryFilter !== 'all' || searchQuery.trim() !== '';

  return (
    <section
      id="shop"
      aria-labelledby="shop-heading"
      className="border-y border-pine/10 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-deep">
              02 · Shop by pet &amp; category
            </p>
            <h2
              id="shop-heading"
              className="mt-2 font-display text-3xl font-semibold text-pine sm:text-4xl"
            >
              Browse supplies &amp; save a local shortlist
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Filter illustrative product categories for dogs, cats, puppies, and
              kittens. Shortlisted items stay in your browser only — ready to attach to
              an enquiry preview, not an online checkout.
            </p>
          </div>
          <p className="rounded-xl bg-peach-tint px-3.5 py-2 text-xs font-medium text-muted ring-1 ring-peach/40">
            All entries &amp; prices are illustrative demo data.
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div className="mt-8 rounded-3xl border border-pine/10 bg-cream p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Pet Type Filter */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by pet type">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-muted">
                Pet:
              </span>
              {petFilterOptions.map((option) => {
                const active = petFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onPetFilterChange(option.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'bg-pine text-white shadow-xs'
                        : 'border border-pine/15 bg-white text-ink hover:bg-peach-soft hover:text-pine'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <label htmlFor="catalog-search" className="visually-hidden">
                Search demo supplies
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search bowls, beds, leash..."
                className="w-full rounded-full border border-pine/20 bg-white py-2 pl-10 pr-4 text-sm text-ink placeholder:text-muted/70 focus:border-pine"
              />
            </div>
          </div>

          {/* Category Filter Pills + Reset */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-pine/10 pt-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-muted">
                Category:
              </span>
              {categoryFilterOptions.map((option) => {
                const active = categoryFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onCategoryFilterChange(option.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'bg-sky-deep text-white shadow-xs'
                        : 'border border-pine/15 bg-white text-ink hover:bg-sky-soft hover:text-sky-deep'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs text-muted">
              <span aria-live="polite">
                Showing <strong className="text-ink">{filteredItems.length}</strong> of{' '}
                {catalogItems.length}
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1 rounded-full border border-pine/20 bg-white px-3 py-1.5 text-xs font-semibold text-pine hover:bg-peach-soft"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-pine/25 bg-peach-tint/60 px-6 py-14 text-center">
            <p className="font-display text-xl font-semibold text-pine">
              No matching demo items found
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Try clearing your search term or selecting “All pets” and “All categories”
              to view every illustrative offering again.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-white hover:bg-pine-deep"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset all filters</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredItems.map((item) => {
              const saved = shortlistIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="leo-card flex flex-col overflow-hidden rounded-3xl border border-pine/10 bg-cream shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => onOpenDetail(item)}
                    className="group relative block aspect-[4/3] w-full overflow-hidden bg-peach-soft/40 text-left"
                    aria-label={`Inspect ${item.name}`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width={640}
                      height={480}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-pine shadow-xs">
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      View
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${accentRing[item.accent]}`}
                      >
                        {item.categoryLabel}
                      </span>
                      <span className="text-[11px] font-medium text-muted">
                        {item.petLabel}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-ink">
                      {item.name}
                    </h3>

                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted sm:text-[13px]">
                      {item.summary}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-pine/10 pt-3">
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-wide text-muted">
                          Demo range
                        </span>
                        <span className="text-sm font-bold text-pine">
                          {item.illustrativePriceInr}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleShortlist(item.id)}
                        aria-pressed={saved}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                          saved
                            ? 'bg-pine text-white hover:bg-pine-deep'
                            : 'border border-pine/20 bg-white text-pine hover:bg-peach-soft'
                        }`}
                      >
                        {saved ? (
                          <>
                            <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Shortlist</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
