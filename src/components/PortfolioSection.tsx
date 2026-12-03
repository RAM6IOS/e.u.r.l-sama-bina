import { useMemo, useState } from 'react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/samaBinaData';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  onOpenLightbox: (item: PortfolioItem, filteredItems: PortfolioItem[]) => void;
}

export function PortfolioSection({ onOpenLightbox }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  const getGridSpanClass = (layout: PortfolioItem['layout']) => {
    if (activeFilter !== 'all') {
      return 'md:col-span-6';
    }
    switch (layout) {
      case 'wide-left':
        return 'md:col-span-7';
      case 'medium-right':
        return 'md:col-span-5';
      case 'third':
        return 'md:col-span-4';
      case 'full-feature':
        return 'md:col-span-12 grid grid-cols-1 md:grid-cols-12';
    }
  };

  return (
    <section
      id="realisations"
      className="bg-light-background py-section-sm md:py-section-md lg:py-section-lg border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-8 lg:gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6">
          <div className="flex flex-col gap-2 sm:gap-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block w-6 h-0.5 bg-light-secondary" />
              <span className="font-label text-label-sm sm:text-label-md text-light-primary uppercase">
                NOS RÉALISATIONS
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface text-balance">
              Découvrez notre savoir-faire à travers nos projets.
            </h2>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-md border border-light-outline-variant bg-light-surface px-4 py-3 rounded-sm">
            Galerie illustrative présentant nos domaines d&apos;intervention. Les photographies
            vérifiées des chantiers réalisés sont intégrées progressivement.
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filtrer par catégorie"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-sm font-headline text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:border-light-primary'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          {filteredItems.map((item) => {
            const isFeature = item.layout === 'full-feature' && activeFilter === 'all';
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => onOpenLightbox(item, filteredItems)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenLightbox(item, filteredItems);
                  }
                }}
                className={`${getGridSpanClass(
                  item.layout
                )} group bg-light-surface border border-light-outline-variant rounded-sm overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary`}
              >
                {isFeature ? (
                  <>
                    <div className="md:col-span-8 aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-light-surface-container-high">
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                        fallbackLabel={item.shortTitle}
                      />
                    </div>
                    <div className="md:col-span-4 p-5 sm:p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-light-outline-variant">
                      <div className="flex flex-col gap-2">
                        <span className="font-label text-label-sm text-light-primary uppercase">
                          {item.subtitle}
                        </span>
                        <h3 className="font-headline text-title-lg text-light-on-surface">
                          {item.shortTitle}
                        </h3>
                        {item.description && (
                          <p className="font-body text-body-md text-light-on-surface-variant">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 font-headline text-label-lg text-light-primary pt-4">
                        <span>Agrandir l&apos;image</span>
                        <span
                          className="material-symbols-outlined text-title-md"
                          aria-hidden="true"
                        >
                          open_in_full
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div
                      className={`${
                        item.layout === 'wide-left' && activeFilter === 'all'
                          ? 'aspect-[16/10]'
                          : item.layout === 'medium-right' && activeFilter === 'all'
                            ? 'aspect-[16/10] md:aspect-[4/3]'
                            : 'aspect-[4/3]'
                      } overflow-hidden bg-light-surface-container-high`}
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                        fallbackLabel={item.shortTitle}
                      />
                    </div>
                    <div className="p-4 flex items-center justify-between gap-4 border-t border-light-outline-variant">
                      <div className="flex flex-col min-w-0">
                        <span className="font-headline text-title-md text-light-on-surface truncate">
                          {item.shortTitle}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                          {item.subtitle}
                        </span>
                      </div>
                      <span
                        className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                        aria-hidden="true"
                      >
                        open_in_full
                      </span>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
