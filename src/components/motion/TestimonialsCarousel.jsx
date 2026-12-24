import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';

export const TestimonialsCarousel = () => {
  const verified = TESTIMONIALS.filter((t) => !t.isPlaceholder);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const hasMultiple = verified.length > 1;
  const current = verified[activeIndex] || verified[0];

  useEffect(() => {
    if (!hasMultiple) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % verified.length);
      setExpanded(false);
    }, 7000);
    return () => clearInterval(timer);
  }, [hasMultiple, verified.length]);

  if (!current) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + verified.length) % verified.length);
    setExpanded(false);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % verified.length);
    setExpanded(false);
  };

  return (
    <section
      data-theme="light"
      className="py-20 sm:py-28 bg-cloud relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-steel/50 bg-white px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              Client Story
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy tracking-tight">
              Trusted by real founders.
            </h2>
          </div>

          {hasMultiple && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-navy/15 bg-white text-navy flex items-center justify-center hover:bg-navy hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-navy/15 bg-white text-navy flex items-center justify-center hover:bg-navy hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Editorial Quote Card */}
        <article className="rounded-3xl bg-white border border-navy/10 p-7 sm:p-10 md:p-12 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-6">
            <Quote className="w-9 h-9 text-teal/60" aria-hidden="true" />
            <span className="rounded-full bg-cloud border border-steel/40 px-3.5 py-1 font-body text-xs font-semibold uppercase tracking-wider text-teal">
              {current.serviceTag}
            </span>
          </div>

          <blockquote className="font-heading text-xl sm:text-2xl md:text-3xl font-semibold text-navy leading-snug tracking-tight mb-6">
            “{expanded ? current.quote : current.shortQuote}”
          </blockquote>

          {current.quote && current.quote !== current.shortQuote && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-teal hover:text-navy transition-colors mb-8"
            >
              <span>{expanded ? 'Show less' : 'Read full story'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  expanded ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}

          <div className="pt-6 border-t border-navy/10 flex items-center gap-4">
            {current.clientImage && (
              <img
                src={current.clientImage}
                alt={current.company}
                loading="lazy"
                className="w-12 h-12 rounded-full object-contain bg-cloud border border-steel/30 p-1"
              />
            )}
            <div>
              <div className="font-heading text-base sm:text-lg font-bold text-navy">
                {current.name}
              </div>
              <div className="font-body text-sm text-navy/70">
                {current.role}, {current.company}
              </div>
            </div>
          </div>
        </article>

        {hasMultiple && (
          <div className="flex justify-center gap-2 mt-6">
            {verified.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View testimonial ${idx + 1}`}
                onClick={() => {
                  setActiveIndex(idx);
                  setExpanded(false);
                }}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex ? 'w-6 bg-navy' : 'w-2 bg-steel'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
