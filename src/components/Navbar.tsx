import React, { useState } from 'react';
import { BRAND_IMAGES } from '../data/travelData';
import { CurrencyCode } from '../types/travel';
import { ImageWithFallback } from './ImageWithFallback';

interface NavbarProps {
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenPlanner: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'tours', label: 'Tours' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'about-us', label: 'About Us' },
  { id: 'travel-guide', label: 'Travel Guide' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currency,
  onCurrencyChange,
  activeSection,
  onNavigate,
  onOpenPlanner,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(13,59,46,0.04)]">
      <div className="h-20 max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop flex items-center justify-between gap-space-md">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-space-sm flex-shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary rounded-lg"
        >
          <ImageWithFallback
            src={BRAND_IMAGES.logo}
            alt="PRI Travels Logo"
            className="h-8 w-auto object-contain"
            fallbackTitle="PRI"
          />
          <span className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-semibold whitespace-nowrap">
              PRI Travels
            </span>
            <span className="font-label-sm text-label-sm tracking-widest uppercase text-secondary whitespace-nowrap">
              Ceylon Sanctuary
            </span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-space-xs" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-space-sm py-space-xs transition-colors rounded-full whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-space-sm flex-shrink-0">
          <a
            href="https://wa.me/94743802818"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-space-xs px-space-sm py-1.5 rounded-full bg-surface-container text-secondary font-label-md text-label-md hover:bg-secondary-container hover:text-on-secondary-container transition-all whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            <span>WhatsApp</span>
          </a>

          <div className="relative inline-flex items-center bg-surface-container rounded-full px-2.5 py-1.5 shrink-0">
            <label htmlFor="currency-select" className="sr-only">
              Select Currency
            </label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
              className="bg-transparent font-label-sm text-label-sm text-on-surface-variant focus:outline-none cursor-pointer pr-1 appearance-none font-bold"
            >
              <option value="USD">USD</option>
              <option value="LKR">LKR</option>
              <option value="EUR">EUR</option>
            </select>
            <span className="material-symbols-outlined text-sm text-on-surface-variant pointer-events-none">
              expand_more
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenPlanner}
            className="inline-flex items-center justify-center px-space-md py-2.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg font-bold shadow-[0_8px_24px_-4px_rgba(224,135,38,0.25)] hover:bg-tertiary-fixed-dim hover:text-on-tertiary-fixed transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Plan Your Trip
          </button>

          <button
            type="button"
            onClick={onOpenPlanner}
            aria-label="Open Trip Concierge Profile"
            className="hidden md:flex items-center pl-1 cursor-pointer"
          >
            <ImageWithFallback
              src={BRAND_IMAGES.profile}
              alt="Ceylon Travel Concierge"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container-high"
              fallbackTitle="PT"
            />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-outline-variant/40 px-margin py-4 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-label-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-secondary-container text-on-secondary-container font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href="https://wa.me/94743802818"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-secondary text-on-secondary font-label-lg font-semibold"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>Chat on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
