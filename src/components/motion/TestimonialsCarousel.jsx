import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronDown, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AmbientBackground, Eyebrow, GRADIENT_TEXT_LIGHT } from '@/components/home/premium';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { EASE } from '@/lib/motion';

export const TestimonialsCarousel = () => {
  // All five clients get a slide. Only JB Healthcare is verified so far;
  // the rest render as clearly labelled "Review coming soon" placeholders.
  const slides = TESTIMONIALS;
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion();

  const hasMultiple = slides.length > 1;
  const current = slides[activeIndex] || slides[0];

  const goTo = useCallback(
    (next, dir = 1) => {
      setDirection(dir);
      setActiveIndex(((next % slides.length) + slides.length) % slides.length);
      setExpanded(false);
    },
    [slides.length]
  );

  useEffect(() => {
    if (!hasMultiple || paused || expanded || reducedMotion) return;
    const timer = setInterval(() => goTo(activeIndex + 1, 1), 7000);
    return () => clearInterval(timer);
  }, [hasMultiple, paused, expanded, reducedMotion, activeIndex, goTo]);

  if (!current) return null;

  return (
    <section
      data-theme="dark"
      className="mesh-dark noise relative overflow-x-clip border-b border-white/10 bg-gradient-to-b from-midnight via-navy to-navy-deep py-20 text-white sm:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <AmbientBackground variant="dark" />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
          <FadeUp>
            <Eyebrow dark className="mb-4">Client Stories</Eyebrow>
            <LetterStream as="h2" className="font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl md:text-5xl">
              Client stories, <span className={GRADIENT_TEXT_LIGHT}>honestly told.</span>
            </LetterStream>
          </FadeUp>

          {hasMultiple && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1, -1)}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-navy"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1, 1)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-navy"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-6">
          {/* Review object panel — stars + phone review card, no random person */}
          <FadeUp y={32} className="h-full">
            <figure aria-label="Five-star client reviews" className="relative flex h-full min-h-[300px] items-center justify-center overflow-hidden rounded-[30px] bg-[linear-gradient(150deg,#146C7E_0%,#1D3550_55%,#0E2238_100%)] p-7 shadow-[0_36px_80px_-36px_rgba(0,0,0,0.75)] ring-1 ring-white/15 sm:p-9">
              <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#57C4CE]/25 blur-3xl" />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-[#C9A24B]/25 blur-3xl" />
              <div className="relative w-full max-w-[320px] rotate-[-2deg] rounded-[28px] bg-white p-6 text-navy shadow-[0_36px_70px_-28px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:rotate-0 motion-reduce:transform-none">
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-teal">Client Review</span>
                  <Quote className="h-5 w-5 fill-[#C9A24B] text-[#C9A24B]" aria-hidden="true" />
                </div>
                <div className="flex gap-1" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-7 w-7 fill-[#F5B301] text-[#F5B301]" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-4 font-display text-xl font-extrabold leading-snug">Real words from real businesses.</p>
                <div aria-hidden="true" className="mt-4 space-y-2">
                  <span className="block h-2.5 w-full rounded-full bg-navy/10" />
                  <span className="block h-2.5 w-4/5 rounded-full bg-navy/10" />
                  <span className="block h-2.5 w-3/5 rounded-full bg-teal/25" />
                </div>
                <div className="mt-5 flex items-center gap-3 border-t border-navy/10 pt-4">
                  <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] font-display text-sm font-extrabold text-white">5.0</span>
                  <span className="font-body text-sm font-semibold text-navy/75">Honest stories,<br />told by our clients</span>
                </div>
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-2 p-5 sm:p-6">
                {['5-Star Reviews', 'Happy Clients', 'Real Stories'].map((label) => (
                  <span key={label} className="rounded-full border border-white/35 bg-midnight/45 px-3 py-1 font-body text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">{label}</span>
                ))}
              </figcaption>
            </figure>
          </FadeUp>

        <FadeUp y={32} className="h-full">
          {/* Gradient border shell */}
          <div className="relative h-full rounded-[30px] bg-gradient-to-br from-teal/60 via-white/20 to-steel/40 p-px shadow-[0_36px_80px_-36px_rgba(0,0,0,0.75)]">
            <article className="relative h-full overflow-hidden rounded-[29px] bg-white/[0.06] p-7 backdrop-blur-md sm:p-10 md:p-12">
              <Quote
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 rotate-12 text-white/[0.06]"
              />
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  initial={reducedMotion ? false : { opacity: 0, x: 44 * direction, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={reducedMotion ? undefined : { opacity: 0, x: -44 * direction, filter: 'blur(4px)' }}
                  transition={{ duration: 0.5, ease: EASE.out }}
                  className="relative"
                >
                  <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1B9AAA] to-[#146C7E] text-white shadow-[0_14px_30px_-10px_rgba(29,53,80,0.7)]">
                      <Quote className="h-5 w-5 fill-white" aria-hidden="true" />
                    </span>
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-[#8FD8E2]">
                        {current.serviceTag}
                      </span>
                      {current.isPlaceholder && (
                        <span className="rounded-full border border-amber-300/40 bg-amber-300/15 px-3.5 py-1 font-body text-[11px] font-bold uppercase tracking-[0.16em] text-amber-200">
                          Review coming soon
                        </span>
                      )}
                    </span>
                  </div>

                  {!current.isPlaceholder && current.rating > 0 && (
                    <div className="mb-5 flex gap-1" aria-label={`Rated ${current.rating} out of 5`}>
                      {Array.from({ length: current.rating }).map((_, i) => (
                        <Star key={i} className="h-[18px] w-[18px] fill-[#57C4CE] text-[#57C4CE]" aria-hidden="true" />
                      ))}
                    </div>
                  )}

                  {current.isPlaceholder ? (
                    <div className="mb-6">
                      <p className="mb-3 font-body text-xs font-bold uppercase tracking-[0.18em] text-amber-200">
                        Review coming soon
                      </p>
                      <p className="font-display text-xl font-bold leading-snug tracking-tight text-white/85 sm:text-2xl md:text-[1.85rem] md:leading-[1.35]">
                        {current.shortQuote}
                      </p>
                      <p className="mt-4 font-body text-sm leading-relaxed text-steel">
                        We built for {current.company} ({current.industry}). Their own
                        words will replace this sample as soon as their review arrives.
                      </p>
                    </div>
                  ) : (
                    <blockquote className="mb-6 font-display text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl md:text-[1.85rem] md:leading-[1.35]">
                      “{expanded ? current.quote : current.shortQuote}”
                    </blockquote>
                  )}

                  {!current.isPlaceholder && current.quote && current.quote !== current.shortQuote && (
                    <button
                      type="button"
                      onClick={() => setExpanded((prev) => !prev)}
                      aria-expanded={expanded}
                      className="group mb-8 inline-flex items-center gap-1.5 font-body text-sm font-bold text-[#57C4CE] transition-colors hover:text-white"
                    >
                      <span>{expanded ? 'Show less' : 'Read the full story'}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5 ${expanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                  )}

                  <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                    {current.clientImage && (
                      <img
                        src={current.clientImage}
                        alt={current.company}
                        loading="lazy"
                        className="h-14 w-14 rounded-full border border-white/25 bg-white object-contain p-1.5 shadow-sm"
                      />
                    )}
                    <div>
                      <div className="font-display text-base font-extrabold text-white sm:text-lg">
                        {current.isPlaceholder ? current.company : current.name}
                      </div>
                      <div className="font-body text-sm text-steel">
                        {current.isPlaceholder
                          ? `${current.industry} · Review coming soon`
                          : `${current.role}, ${current.company}`}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </article>
          </div>
        </FadeUp>
        </div>

        {hasMultiple && (
          <div className="mt-7 flex justify-center gap-2">
            {slides.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View ${item.company} testimonial`}
                aria-current={idx === activeIndex}
                onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
                className="py-1.5"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-500 ${
                    idx === activeIndex ? 'w-8 bg-gradient-to-r from-teal-vivid to-steel' : 'w-2 bg-white/25 hover:bg-teal-vivid/70'
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
