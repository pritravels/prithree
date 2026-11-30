import React, { useState } from 'react';
import { TOURS } from '../data/travelData';
import { CurrencyCode, TourCategory, TourPackage } from '../types/travel';
import { formatPrice } from '../utils/currency';
import { ImageWithFallback } from './ImageWithFallback';

interface ToursSectionProps {
  currency: CurrencyCode;
  activeCategory: TourCategory;
  onCategoryChange: (cat: TourCategory) => void;
  activeRegionFilter: string;
  activeExperienceFilter: string;
  onClearHeroFilters: () => void;
  onBookTour: (tour: TourPackage) => void;
}

const CATEGORIES: TourCategory[] = [
  'All Expeditions',
  'Heritage & Culture',
  'Wildlife Safari',
  'Scenic Highlands',
];

export const ToursSection: React.FC<ToursSectionProps> = ({
  currency,
  activeCategory,
  onCategoryChange,
  activeRegionFilter,
  activeExperienceFilter,
  onClearHeroFilters,
  onBookTour,
}) => {
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);

  const hasHeroFilter =
    activeRegionFilter !== 'all' || activeExperienceFilter !== 'bespoke';

  const filteredTours = TOURS.filter((tour) => {
    const matchesCategory =
      activeCategory === 'All Expeditions' || tour.category === activeCategory;
    const matchesRegion =
      activeRegionFilter === 'all' || tour.region === activeRegionFilter;
    const matchesExperience =
      activeExperienceFilter === 'bespoke' ||
      tour.experienceFocus === activeExperienceFilter;

    return matchesCategory && matchesRegion && matchesExperience;
  });

  const getBadgeClasses = (variant: TourPackage['badgeVariant']) => {
    switch (variant) {
      case 'secondary':
        return 'bg-secondary text-on-secondary';
      case 'tertiary':
        return 'bg-tertiary-container text-surface-bright';
      case 'primary':
        return 'bg-primary-container text-primary-fixed-dim';
      default:
        return 'bg-surface-container-highest text-on-surface';
    }
  };

  return (
    <section id="tours" className="w-full py-space-xl bg-surface">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header with Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
              Curated Signature Expeditions
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight text-balance">
              Handcrafted Island Itineraries
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            id="tour-filters"
            role="tablist"
            aria-label="Filter tour categories"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(category)}
                  className={`px-4 py-2 rounded-full font-label-md text-label-md font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Hero Search Filter Summary */}
        {hasHeroFilter && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 px-5 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/40">
            <div className="flex flex-wrap items-center gap-2 text-body-sm text-on-surface">
              <span className="material-symbols-outlined text-secondary text-[18px]">
                filter_list
              </span>
              <span className="font-semibold">Filtered journeys:</span>
              {activeRegionFilter !== 'all' && (
                <span className="text-on-surface-variant">
                  Region: <strong className="text-primary">{activeRegionFilter}</strong>
                </span>
              )}
              {activeExperienceFilter !== 'bespoke' && (
                <span className="text-on-surface-variant">
                  · Focus: <strong className="text-primary">{activeExperienceFilter}</strong>
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onClearHeroFilters}
              className="text-label-md font-semibold text-secondary hover:text-primary underline cursor-pointer"
            >
              Reset search filters
            </button>
          </div>
        )}

        {/* Tour Cards Grid */}
        {filteredTours.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-2xl p-12 text-center shadow-sm">
            <span className="material-symbols-outlined text-4xl text-secondary mb-3">
              travel_explore
            </span>
            <h3 className="font-headline-md text-primary mb-2">
              No preset route matches that exact combination
            </h3>
            <p className="font-body-md text-on-surface-variant max-w-lg mx-auto mb-6">
              Our travel architects specialize in tailoring custom routes for
              any region and focus—or reset filters to view all signature
              expeditions.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onClearHeroFilters}
                className="px-6 py-3 rounded-full bg-primary text-surface-bright font-label-md font-bold cursor-pointer hover:bg-primary-container transition-colors"
              >
                Show All Expeditions
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTours.map((tour) => (
              <div
                key={tour.id}
                className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  <ImageWithFallback
                    src={tour.image}
                    alt={tour.imageAlt}
                    fallbackTitle={tour.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shadow-sm ${getBadgeClasses(
                      tour.badgeVariant
                    )}`}
                  >
                    {tour.badge}
                  </span>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-label-sm font-bold flex items-center gap-1 tabular-nums">
                    <span className="material-symbols-outlined text-[15px]">
                      schedule
                    </span>
                    <span>{tour.duration}</span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-on-tertiary-container font-label-sm text-label-sm mb-2 tabular-nums">
                      <span
                        className="material-symbols-outlined text-[16px] text-on-tertiary-container"
                        style={{ fontVariationSettings: '"FILL" 1' }}
                      >
                        star
                      </span>
                      <span className="font-bold text-on-surface">
                        {tour.rating.toFixed(tour.rating === 5 ? 1 : 2)}
                      </span>
                      <span className="text-on-surface-variant">
                        ({tour.reviewsCount} reviews)
                      </span>
                    </div>

                    <h3 className="font-headline-sm text-headline-sm text-primary mb-2 group-hover:text-secondary transition-colors">
                      {tour.title}
                    </h3>

                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                      {tour.routeSummary}
                    </p>

                    <div className="space-y-1.5 py-3 bg-surface-container-low rounded-xl px-3 font-body-sm text-body-sm text-on-surface mb-4">
                      {tour.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-secondary text-[16px] shrink-0">
                            check_circle
                          </span>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between mb-4">
                      <div>
                        <span className="text-label-sm font-label-sm uppercase tracking-wider text-on-surface-variant">
                          From
                        </span>
                        <span className="font-headline-md text-headline-md text-primary font-semibold block leading-tight tabular-nums">
                          {formatPrice(tour.priceUsd, currency)}
                        </span>
                      </div>
                      <span className="text-body-sm text-on-surface-variant font-medium">
                        / person
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedTour(tour)}
                      className="w-full py-3 rounded-full bg-primary hover:bg-primary-container text-surface-bright font-label-md text-label-md font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>View Full Itinerary</span>
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Full Itinerary Modal */}
      {selectedTour && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedTour(null)}
        >
          <div
            className="bg-surface-container-lowest text-on-surface rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Banner */}
            <div className="relative h-60 w-full shrink-0">
              <ImageWithFallback
                src={selectedTour.image}
                alt={selectedTour.imageAlt}
                fallbackTitle={selectedTour.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedTour(null)}
                aria-label="Close itinerary modal"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary flex items-center justify-center hover:bg-surface-container-lowest transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-surface-bright flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <span className="font-label-sm uppercase tracking-widest text-primary-fixed-dim">
                    {selectedTour.category} · {selectedTour.duration}
                  </span>
                  <h3 className="font-headline-lg text-headline-md mt-1">
                    {selectedTour.title}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-label-sm uppercase tracking-wider text-surface-container-high block">
                    From
                  </span>
                  <span className="font-headline-md text-tertiary-fixed-dim font-semibold tabular-nums">
                    {formatPrice(selectedTour.priceUsd, currency)}{' '}
                    <span className="text-xs font-normal text-surface-container-high">
                      / person
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-8">
              <div>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  {selectedTour.overview}
                </p>
              </div>

              {/* Inclusions */}
              <div className="bg-surface-container-low rounded-2xl p-5">
                <h4 className="font-headline-sm text-primary mb-3">
                  Included in Your Private Journey
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {selectedTour.inclusions.map((inc) => (
                    <div
                      key={inc}
                      className="flex items-start gap-2 font-body-sm text-on-surface"
                    >
                      <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5 shrink-0">
                        check_circle
                      </span>
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Day-by-Day Schedule */}
              <div>
                <h4 className="font-headline-sm text-primary mb-4">
                  Day-by-Day Route Cadence
                </h4>
                <div className="space-y-4">
                  {selectedTour.itinerary.map((dayItem) => (
                    <div
                      key={dayItem.day}
                      className="p-4 rounded-2xl bg-surface-container-low/60 border border-outline-variant/30 flex flex-col sm:flex-row gap-4"
                    >
                      <div className="shrink-0">
                        <span className="inline-block font-headline-sm text-secondary font-bold tabular-nums">
                          Day {String(dayItem.day).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <h5 className="font-label-lg text-primary font-bold">
                            {dayItem.title}
                          </h5>
                          <span className="text-label-sm text-secondary font-semibold">
                            {dayItem.location}
                          </span>
                        </div>
                        <p className="font-body-sm text-on-surface-variant mb-2 leading-relaxed">
                          {dayItem.description}
                        </p>
                        <div className="text-label-sm text-on-surface font-medium flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[15px] text-secondary">
                            hotel
                          </span>
                          <span>Stay: {dayItem.stay}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 md:px-8 border-t border-surface-container bg-surface-container-lowest flex flex-wrap items-center justify-between gap-4 shrink-0">
              <div className="text-body-sm text-on-surface-variant">
                100% customizable dates, hotels &amp; pacing
              </div>
              <button
                type="button"
                onClick={() => {
                  const chosen = selectedTour;
                  setSelectedTour(null);
                  onBookTour(chosen);
                }}
                className="px-7 py-3 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg font-bold flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer shadow-md"
              >
                <span>Reserve or Customize This Tour</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
