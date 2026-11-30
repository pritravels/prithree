/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BespokeDesignerSection } from './components/BespokeDesignerSection';
import { DestinationsSection } from './components/DestinationsSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { HeroSearchCriteria, HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ToursSection } from './components/ToursSection';
import { TravelGuideSection } from './components/TravelGuideSection';
import { TripPlannerModal } from './components/TripPlannerModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import {
  CurrencyCode,
  Destination,
  ExperienceItem,
  TourCategory,
  TourPackage,
  TripInquiryPrefill,
} from './types/travel';

export default function App() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeCategory, setActiveCategory] =
    useState<TourCategory>('All Expeditions');
  const [heroRegionFilter, setHeroRegionFilter] = useState<string>('all');
  const [heroExperienceFilter, setHeroExperienceFilter] =
    useState<string>('bespoke');

  const [plannerOpen, setPlannerOpen] = useState(false);
  const [plannerPrefill, setPlannerPrefill] =
    useState<TripInquiryPrefill | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about-us',
      'destinations',
      'tours',
      'experiences',
      'travel-guide',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openPlannerWithPrefill = useCallback((prefill: TripInquiryPrefill) => {
    setPlannerPrefill(prefill);
    setPlannerOpen(true);
  }, []);

  const handleHeroSearch = (criteria: HeroSearchCriteria) => {
    setHeroRegionFilter(criteria.region);
    setHeroExperienceFilter(criteria.experience);
    setActiveCategory('All Expeditions');
    setPlannerPrefill({
      region: criteria.region,
      dates: criteria.when,
      guests: criteria.guests,
      experience: criteria.experience,
    });
    scrollToSection('tours');
  };

  const handleSelectRegionForTours = (regionKey: Destination['regionKey']) => {
    setHeroRegionFilter(regionKey);
    setHeroExperienceFilter('bespoke');
    setActiveCategory('All Expeditions');
    scrollToSection('tours');
  };

  const handleClearHeroFilters = () => {
    setHeroRegionFilter('all');
    setHeroExperienceFilter('bespoke');
    setActiveCategory('All Expeditions');
  };

  const handleBookTour = (tour: TourPackage) => {
    openPlannerWithPrefill({
      tourTitle: `${tour.title} (${tour.duration})`,
      days: tour.days,
      rhythm:
        tour.category === 'Wildlife Safari'
          ? 'Wild & Safari'
          : tour.category === 'Heritage & Culture'
          ? 'Culture & Forts'
          : 'Scenic & Relaxed',
    });
  };

  const handleSelectExperienceForTrip = (exp: ExperienceItem) => {
    openPlannerWithPrefill({
      experience: `${exp.title} (${exp.locations})`,
      rhythm: exp.rhythmKey,
    });
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar
        currency={currency}
        onCurrencyChange={setCurrency}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenPlanner={() => openPlannerWithPrefill({})}
      />

      <main className="w-full pt-20 bg-surface min-h-[calc(100vh-80px)] flex-1">
        <div className="flex flex-col w-full text-on-surface">
          <HeroSection
            onSearchTours={handleHeroSearch}
            onExploreTours={() => scrollToSection('tours')}
            onPlanMyTrip={() => scrollToSection('custom-trip')}
          />

          <WhyChooseSection />

          <DestinationsSection
            onSelectRegionForTours={handleSelectRegionForTours}
            onPlanDestination={(destinationName) =>
              openPlannerWithPrefill({
                experience: `Destination Highlight: ${destinationName}`,
              })
            }
          />

          <ToursSection
            currency={currency}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            activeRegionFilter={heroRegionFilter}
            activeExperienceFilter={heroExperienceFilter}
            onClearHeroFilters={handleClearHeroFilters}
            onBookTour={handleBookTour}
          />

          <ExperiencesSection
            onSelectExperienceForTrip={handleSelectExperienceForTrip}
          />

          <HowItWorksSection />

          <BespokeDesignerSection
            currency={currency}
            onBuildTrip={(days, rhythm) =>
              openPlannerWithPrefill({ days, rhythm })
            }
          />

          <ReviewsSection />

          <TravelGuideSection
            onPlanFromArticle={(articleTitle) =>
              openPlannerWithPrefill({
                experience: `Inspired by guide: ${articleTitle}`,
              })
            }
          />

          <FinalCtaSection
            onExploreTours={() => scrollToSection('tours')}
            onOpenInquiry={() => openPlannerWithPrefill({})}
          />
        </div>
      </main>

      <Footer
        onNavigate={scrollToSection}
        onOpenPlanner={(topic) =>
          openPlannerWithPrefill(topic ? { experience: topic } : {})
        }
      />

      <TripPlannerModal
        isOpen={plannerOpen}
        onClose={() => setPlannerOpen(false)}
        prefill={plannerPrefill}
        currency={currency}
      />
    </div>
  );
}
