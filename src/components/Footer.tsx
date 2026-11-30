import React from 'react';
import { BRAND_IMAGES } from '../data/travelData';
import { ImageWithFallback } from './ImageWithFallback';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenPlanner: (prefillTopic?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPlanner }) => {
  return (
    <footer className="w-full bg-primary text-surface-bright pt-space-xl pb-space-lg">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-lg pb-space-lg">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <ImageWithFallback
                src={BRAND_IMAGES.logo}
                alt="PRI Travels Logo"
                className="h-8 w-auto object-contain brightness-0 invert"
                fallbackTitle="PRI"
              />
              <span className="font-headline-sm text-headline-sm text-surface-container-lowest font-medium tracking-tight">
                PRI Travels
              </span>
            </div>
            <p className="font-display-hero-mobile text-headline-md-mobile text-primary-fixed-dim italic leading-tight">
              Discover Sri Lanka, Your Way.
            </p>
            <p className="font-body-sm text-body-sm text-surface-container-high max-w-sm">
              Handcrafted luxury expeditions, colonial tea bungalow retreats,
              and private coastal sanctuaries curated for discerning global
              travelers.
            </p>
            <div className="flex items-center gap-space-xs pt-space-xs">
              <a
                aria-label="Instagram"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed hover:bg-secondary hover:text-on-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  photo_camera
                </span>
              </a>
              <a
                aria-label="YouTube"
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed hover:bg-secondary hover:text-on-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  smart_display
                </span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-space-sm">
            <h2 className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
              Quick Links
            </h2>
            <ul className="flex flex-col gap-2 font-body-sm text-body-sm text-surface-container-highest">
              {[
                { id: 'home', label: 'Home' },
                { id: 'destinations', label: 'Destinations' },
                { id: 'tours', label: 'Tours' },
                { id: 'experiences', label: 'Experiences' },
                { id: 'about-us', label: 'About Us' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.id} className="list-none">
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-primary-fixed-dim transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Travel */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <h2 className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
              Travel
            </h2>
            <ul className="flex flex-col gap-2 font-body-sm text-body-sm text-surface-container-highest">
              <li className="list-none">
                <button
                  type="button"
                  onClick={() => onNavigate('tours')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer text-left"
                >
                  Sri Lanka Highlights
                </button>
              </li>
              <li className="list-none">
                <button
                  type="button"
                  onClick={() => onNavigate('custom-trip')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer text-left"
                >
                  Custom Trips
                </button>
              </li>
              <li className="list-none">
                <button
                  type="button"
                  onClick={() =>
                    onOpenPlanner('Private Chauffeur & VIP Airport Transfers')
                  }
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer text-left"
                >
                  Private Chauffeur &amp; Transfers
                </button>
              </li>
              <li className="list-none">
                <button
                  type="button"
                  onClick={() =>
                    onOpenPlanner('Luxury Tea Bungalows & Ocean Villas')
                  }
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer text-left"
                >
                  Luxury Stays
                </button>
              </li>
              <li className="list-none">
                <button
                  type="button"
                  onClick={() => onNavigate('travel-guide')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer text-left"
                >
                  Travel Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Concierge */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <h2 className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
              Contact &amp; Concierge
            </h2>
            <div className="flex flex-col gap-2.5 font-body-sm text-body-sm text-surface-container-highest">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  support_agent
                </span>
                <div>
                  <span className="block font-semibold text-surface-container-lowest">
                    24/7 WhatsApp Concierge
                  </span>
                  <a
                    href="https://wa.me/94743802818"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-fixed-dim transition-colors tabular-nums"
                  >
                    +94 743802818
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  call
                </span>
                <a
                  href="tel:+94112345678"
                  className="hover:text-primary-fixed-dim transition-colors tabular-nums"
                >
                  +94 11 234 5678
                </a>
              </div>

              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  mail
                </span>
                <a
                  href="mailto:pritravels@gmail.com"
                  className="hover:text-primary-fixed-dim transition-colors"
                >
                  pritravels@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-2 pt-1">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  location_on
                </span>
                <span>Ambalangoda, Galle, Sri Lanka.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Certification Bar */}
        <div className="pt-space-md border-t border-primary-container/60 flex flex-col md:flex-row items-center justify-between gap-space-md">
          <div className="flex flex-wrap items-center gap-space-sm">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container font-label-sm text-label-sm text-primary-fixed-dim">
              <span className="material-symbols-outlined text-[15px]">
                verified
              </span>
              SLTDA Licensed Agent (No. TA/2026/041)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container font-label-sm text-label-sm text-primary-fixed-dim">
              <span className="material-symbols-outlined text-[15px]">
                shield
              </span>
              Safe Travels Stamp Certified
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-surface-container-high text-center md:text-right">
            © 2026 PRI Travels (Pvt) Ltd. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
