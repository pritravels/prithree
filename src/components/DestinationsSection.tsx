import React, { useState } from 'react';
import { DESTINATIONS } from '../data/travelData';
import { Destination } from '../types/travel';
import { ImageWithFallback } from './ImageWithFallback';

interface DestinationsSectionProps {
  onSelectRegionForTours: (regionKey: Destination['regionKey']) => void;
  onPlanDestination: (destinationName: string) => void;
}

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  onSelectRegionForTours,
  onPlanDestination,
}) => {
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);

  return (
    <section
      id="destinations"
      className="w-full py-space-xl bg-surface-container-low"
    >
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
              Wander the Pearl of the Indian Ocean
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight text-balance">
              Iconic Destinations Across the Island
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            From the cloud forests of the central peaks to sun-baked Dutch
            colonial ramparts, each region holds its own ancient heartbeat.
          </p>
        </div>

        {/* Asymmetrical Magazine Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {DESTINATIONS.map((dest) => {
            if (dest.featured) {
              return (
                <div
                  key={dest.id}
                  onClick={() => setSelectedDestination(dest)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedDestination(dest);
                    }
                  }}
                  className="md:col-span-2 lg:col-span-2 group relative rounded-2xl overflow-hidden min-h-[380px] shadow-sm flex flex-col justify-end p-8 text-surface-bright cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url("${dest.image}")` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full bg-surface-container-lowest/20 backdrop-blur-md text-surface-bright font-label-sm text-label-sm uppercase tracking-wider">
                        {dest.kicker}
                      </span>
                      {dest.elevationOrTag && (
                        <span className="text-tertiary-fixed-dim text-xs font-medium">
                          {dest.elevationOrTag}
                        </span>
                      )}
                    </div>
                    <h3 className="font-headline-md text-headline-md mb-2">
                      {dest.name}
                    </h3>
                    <p className="font-body-md text-body-md text-surface-container-high line-clamp-2 mb-4">
                      {dest.shortDescription}
                    </p>
                    <span className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-fixed group-hover:text-surface-bright transition-colors font-bold">
                      <span>Explore Ella Routes</span>
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </div>
              );
            }

            const isTopRow = dest.id === 'sigiriya' || dest.id === 'galle-fort';

            return (
              <div
                key={dest.id}
                onClick={() => setSelectedDestination(dest)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedDestination(dest);
                  }
                }}
                className={`group relative rounded-2xl overflow-hidden ${
                  isTopRow ? 'min-h-[380px]' : 'min-h-[300px]'
                } shadow-sm flex flex-col justify-end p-6 text-surface-bright cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary`}
              >
                <ImageWithFallback
                  src={dest.image}
                  alt={dest.imageAlt}
                  fallbackTitle={dest.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
                <div className="relative z-10">
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest/20 backdrop-blur-md text-surface-bright font-label-sm text-label-sm uppercase tracking-wider mb-2 inline-block">
                    {dest.kicker}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm mb-1">
                    {dest.name}
                  </h3>
                  <p className="font-body-sm text-body-sm text-surface-container-high line-clamp-2 mb-3">
                    {dest.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary-fixed group-hover:text-surface-bright transition-colors font-bold">
                    <span>{isTopRow ? 'View Itineraries →' : 'Explore →'}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Destination Detail Modal */}
      {selectedDestination && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedDestination(null)}
        >
          <div
            className="bg-surface-container-lowest text-on-surface rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 w-full shrink-0">
              <ImageWithFallback
                src={selectedDestination.image}
                alt={selectedDestination.imageAlt}
                fallbackTitle={selectedDestination.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedDestination(null)}
                aria-label="Close destination details"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary flex items-center justify-center hover:bg-surface-container-lowest transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-surface-bright">
                <span className="font-label-sm uppercase tracking-widest text-primary-fixed-dim">
                  {selectedDestination.kicker}
                  {selectedDestination.elevationOrTag
                    ? ` · ${selectedDestination.elevationOrTag}`
                    : ''}
                </span>
                <h3 className="font-headline-lg text-headline-md mt-1">
                  {selectedDestination.name}
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {selectedDestination.fullDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-low p-4 rounded-2xl">
                <div>
                  <span className="font-label-sm uppercase tracking-wider text-secondary block mb-1">
                    Best Window
                  </span>
                  <span className="font-body-sm text-on-surface font-semibold">
                    {selectedDestination.bestTime}
                  </span>
                </div>
                <div>
                  <span className="font-label-sm uppercase tracking-wider text-secondary block mb-1">
                    Vetted Stays
                  </span>
                  <span className="font-body-sm text-on-surface font-semibold">
                    {selectedDestination.signatureStays.join(' · ')}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-headline-sm text-primary mb-3">
                  Curated Regional Highlights
                </h4>
                <ul className="space-y-2">
                  {selectedDestination.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body-sm text-on-surface-variant"
                    >
                      <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5 shrink-0">
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-surface-container">
                <button
                  type="button"
                  onClick={() => {
                    const regionKey = selectedDestination.regionKey;
                    setSelectedDestination(null);
                    onSelectRegionForTours(regionKey);
                  }}
                  className="flex-1 py-3 px-6 rounded-full bg-primary hover:bg-primary-container text-surface-bright font-label-md font-bold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Filter Matching Tours</span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const destName = selectedDestination.name;
                    setSelectedDestination(null);
                    onPlanDestination(destName);
                  }}
                  className="py-3 px-6 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-md font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Include in Custom Trip
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
