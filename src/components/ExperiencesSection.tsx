import React, { useState } from 'react';
import { EXPERIENCES } from '../data/travelData';
import { ExperienceItem } from '../types/travel';

interface ExperiencesSectionProps {
  onSelectExperienceForTrip: (exp: ExperienceItem) => void;
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({
  onSelectExperienceForTrip,
}) => {
  const [selectedExperience, setSelectedExperience] =
    useState<ExperienceItem | null>(null);

  return (
    <section
      id="experiences"
      className="w-full py-space-xl bg-surface-container relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
            Pure Sri Lankan Moments
          </div>
          <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight text-balance">
            Immersive Experiences Designed for All Senses
          </h2>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
            Beyond traditional sightseeing: wake up to temple chants, track
            leopards at first light, and master Ceylon spice craftsmanship.
          </p>
        </div>

        {/* 8 Sensory Experience Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCES.map((exp) => (
            <button
              key={exp.id}
              type="button"
              onClick={() => setSelectedExperience(exp)}
              className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 text-2xl group-hover:scale-110 transition-transform ${exp.iconBgClass}`}
              >
                {exp.emoji}
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-2 group-hover:text-secondary transition-colors">
                {exp.title}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
                {exp.description}
              </p>
              <div className="mt-4 flex items-center justify-between w-full">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                  {exp.locations}
                </span>
                <span className="material-symbols-outlined text-[16px] text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                  arrow_forward
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Experience Detail Modal */}
      {selectedExperience && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedExperience(null)}
        >
          <div
            className="bg-surface-container-lowest text-on-surface rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${selectedExperience.iconBgClass}`}
                >
                  {selectedExperience.emoji}
                </div>
                <div>
                  <span className="font-label-sm uppercase tracking-wider text-secondary font-bold block">
                    {selectedExperience.locations}
                  </span>
                  <h3 className="font-headline-md text-primary">
                    {selectedExperience.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedExperience(null)}
                aria-label="Close experience detail"
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>

            <p className="font-body-md text-on-surface-variant leading-relaxed mb-5">
              {selectedExperience.detailCopy}
            </p>

            <div className="bg-surface-container-low rounded-2xl p-4 mb-6 flex items-center justify-between text-body-sm">
              <span className="text-on-surface-variant font-medium">
                Typical Format
              </span>
              <span className="font-semibold text-primary">
                {selectedExperience.durationNote}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                const chosen = selectedExperience;
                setSelectedExperience(null);
                onSelectExperienceForTrip(chosen);
              }}
              className="w-full py-3.5 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Add This Experience to My Trip</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
