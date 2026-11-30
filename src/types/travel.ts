export type CurrencyCode = 'USD' | 'LKR' | 'EUR';

export type TourCategory =
  | 'All Expeditions'
  | 'Heritage & Culture'
  | 'Wildlife Safari'
  | 'Scenic Highlands';

export interface TourDay {
  day: number;
  title: string;
  location: string;
  description: string;
  stay: string;
}

export interface TourPackage {
  id: string;
  title: string;
  badge: string;
  badgeVariant: 'secondary' | 'tertiary' | 'primary' | 'neutral';
  duration: string;
  days: number;
  rating: number;
  reviewsCount: number;
  routeSummary: string;
  highlights: string[];
  priceUsd: number;
  image: string;
  imageAlt: string;
  category: Exclude<TourCategory, 'All Expeditions'>;
  region: 'all' | 'highlands' | 'coast' | 'triangle' | 'wildlife';
  experienceFocus: 'bespoke' | 'safari' | 'honeymoon' | 'heritage';
  overview: string;
  inclusions: string[];
  itinerary: TourDay[];
}

export interface Destination {
  id: string;
  name: string;
  kicker: string;
  elevationOrTag?: string;
  shortDescription: string;
  fullDescription: string;
  bestTime: string;
  signatureStays: string[];
  highlights: string[];
  regionKey: 'highlands' | 'coast' | 'triangle' | 'wildlife';
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  emoji: string;
  iconBgClass: string;
  description: string;
  locations: string;
  detailCopy: string;
  rhythmKey: string;
  durationNote: string;
}

export interface GuideArticle {
  id: string;
  tag: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: string;
  sections: { heading: string; body: string }[];
  keyTakeaways: string[];
}

export interface TripInquiryPrefill {
  tourTitle?: string;
  region?: string;
  dates?: string;
  guests?: string;
  experience?: string;
  days?: number;
  rhythm?: string;
}
