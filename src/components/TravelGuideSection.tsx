import React, { useState } from 'react';
import { GUIDE_ARTICLES } from '../data/travelData';
import { GuideArticle } from '../types/travel';
import { ImageWithFallback } from './ImageWithFallback';

interface TravelGuideSectionProps {
  onPlanFromArticle: (articleTitle: string) => void;
}

export const TravelGuideSection: React.FC<TravelGuideSectionProps> = ({
  onPlanFromArticle,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<GuideArticle | null>(
    null
  );
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [showFilters, setShowFilters] = useState(false);

  const tags = ['All', ...Array.from(new Set(GUIDE_ARTICLES.map((a) => a.tag)))];

  const visibleArticles =
    selectedTag === 'All'
      ? GUIDE_ARTICLES
      : GUIDE_ARTICLES.filter((a) => a.tag === selectedTag);

  return (
    <section
      id="travel-guide"
      className="w-full py-space-xl bg-surface-container-low"
    >
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
              Ceylon Travel Journal
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              Curated Insights &amp; Travel Guides
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            className="inline-flex items-center gap-1 font-label-lg text-label-lg text-secondary font-bold hover:text-primary transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>
              {showFilters
                ? 'Hide Editorial Categories'
                : 'Browse All Editorial Articles'}
            </span>
            <span className="material-symbols-outlined text-[18px]">
              {showFilters ? 'expand_less' : 'arrow_forward'}
            </span>
          </button>
        </div>

        {/* Optional Category Filter Bar */}
        {showFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 rounded-full font-label-md text-label-md font-semibold transition-colors cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* 6 Guide Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedArticle(article);
                }
              }}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
            >
              <div className="h-48 w-full overflow-hidden relative">
                <ImageWithFallback
                  src={article.image}
                  alt={article.imageAlt}
                  fallbackTitle={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-label-sm font-bold">
                  {article.tag}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant mb-2">
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-primary mb-2 group-hover:text-secondary transition-colors">
                    {article.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mb-4">
                    {article.excerpt}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary font-bold">
                  <span>Read Guide</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Editorial Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-surface-container-lowest text-on-surface rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full shrink-0">
              <ImageWithFallback
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                fallbackTitle={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article reader"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary flex items-center justify-center hover:bg-surface-container-lowest transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-surface-bright">
                <div className="font-label-sm uppercase tracking-wider text-primary-fixed-dim mb-1">
                  {selectedArticle.tag} · {selectedArticle.readTime}
                </div>
                <h3 className="font-headline-md text-headline-md leading-snug">
                  {selectedArticle.title}
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              <div className="flex items-center justify-between text-body-sm text-on-surface-variant border-b border-surface-container pb-3">
                <span>By {selectedArticle.author}</span>
                <span>{selectedArticle.date}</span>
              </div>

              <div className="space-y-5">
                {selectedArticle.sections.map((section) => (
                  <div key={section.heading}>
                    <h4 className="font-headline-sm text-primary mb-1.5">
                      {section.heading}
                    </h4>
                    <p className="font-body-md text-on-surface-variant leading-relaxed">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-surface-container-low rounded-2xl p-5">
                <h4 className="font-label-lg text-primary font-bold mb-2.5">
                  Designer Field Notes
                </h4>
                <ul className="space-y-2">
                  {selectedArticle.keyTakeaways.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2 font-body-sm text-on-surface"
                    >
                      <span className="material-symbols-outlined text-secondary text-[16px] mt-0.5 shrink-0">
                        check_circle
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2.5 rounded-full bg-surface-container text-on-surface font-label-md font-semibold cursor-pointer hover:bg-surface-container-high"
                >
                  Back to Journal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedArticle.title;
                    setSelectedArticle(null);
                    onPlanFromArticle(title);
                  }}
                  className="px-6 py-2.5 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-md font-bold cursor-pointer transition-colors"
                >
                  Plan a Journey Inspired by This Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
