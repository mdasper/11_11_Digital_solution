import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { REELS_DATA } from '@/data/reels';
import { SERVICES } from '@/data/services';
import { PRICING_PACKAGES } from '@/data/packages';
import { FAQS } from '@/data/faqs';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup';
import { TiltCard } from '@/components/motion/TiltCard';
import {
  DeliverablesBento,
  FaqAccordion,
  PackageCards,
  ProcessSteps,
  SectionHeader,
} from '@/components/services/ServiceDetailSections';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import reelsPosterFilmingImg from '@/assets/unique/v19-reels-product.jpg';
import reelsHeroImg from '@/assets/unique/v19-reels-hero.jpg';
import reelsPosterPodcastImg from '@/assets/unique/v19-reels-story.jpg';
import reelsPodcastImg from '@/assets/unique/v19-reels-setup.jpg';
import reelsPosterCameraImg from '@/assets/unique/v19-reels-behind.jpg';
import reelsCtaCameraImg from '@/assets/unique/c-reels-cta-camera.jpg';
import reelsBgClapperImg from '@/assets/unique/v19-reels-studio.jpg';
import ctaImg1 from '@/assets/unique/d-cta-reels-1.jpg';
import ctaImg2 from '@/assets/unique/d-cta-reels-2.jpg';
import ctaImg3 from '@/assets/unique/d-cta-reels-3.jpg';

/* Real production photography for the phone frames, in sample order. */
const SAMPLE_POSTERS = [reelsPosterPodcastImg, reelsPosterFilmingImg, reelsPosterCameraImg];
const samplePoster = (sample, idx) => SAMPLE_POSTERS[idx % SAMPLE_POSTERS.length] || sample.poster;

const Reels = () => {
  const [selectedSample, setSelectedSample] = useState(null);
  const reduced = useReducedMotion();
  const service = SERVICES.find((s) => s.id === 'reels');
  const faqs = FAQS.filter((f) => ['faq-8', 'faq-7', 'faq-6', 'faq-2'].includes(f.id));

  useEffect(() => {
    if (!selectedSample) return;
    if (window.lenis && typeof window.lenis.stop === 'function') window.lenis.stop();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedSample(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (window.lenis && typeof window.lenis.start === 'function') window.lenis.start();
    };
  }, [selectedSample]);

  return (
    <>
      <Helmet>
        <title>Short Videos People Actually Watch | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="We plan, film and edit reels with a strong start, so people stop, watch and remember your brand."
        />
      </Helmet>

      <PageHero compact
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Reels Production' },
        ]}
        eyebrow={REELS_DATA.hero.eyebrow}
        title={REELS_DATA.hero.title}
        intro={REELS_DATA.hero.intro}
        shape="orbit"
        image={reelsHeroImg}
        imageAlt="Creator filming a vertical reel with a phone and ring light"
        imageCaption="Plan · Film · Post"
      />

      {/* Phone frames */}
      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-14 text-white sm:py-20">
        <img
          src={reelsBgClapperImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,25,42,0.90)_0%,rgba(14,34,56,0.76)_55%,rgba(10,25,42,0.92)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] max-w-none -translate-x-1/2 rounded-full bg-teal/20 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-10 select-none font-display text-[9rem] font-extrabold leading-none tracking-tighter text-white/[0.04]"
        >
          9:16
        </span>
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <SectionHeader eyebrow="Made for Phones" title="Tap any video to see it bigger." dark />

          <StaggerGroup className="mx-auto grid max-w-3xl grid-cols-3 gap-3 sm:gap-5">
            {REELS_DATA.samples.map((sample, idx) => (
              <StaggerItem key={sample.id}>
                <TiltCard maxTilt={5}>
                  <button
                    type="button"
                    onClick={() => setSelectedSample(sample)}
                    aria-label={`Preview ${sample.title}`}
                    aria-haspopup="dialog"
                    className="group block w-full rounded-[1.6rem] border border-steel/25 bg-navy/60 p-2 text-left shadow-[0_40px_84px_-38px_rgba(0,0,0,0.9)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-steel/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    <span className="relative block aspect-[9/14] overflow-hidden rounded-[1.25rem] bg-midnight">
                      <img
                        src={samplePoster(sample, idx)}
                        alt={sample.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] motion-reduce:transform-none motion-reduce:transition-none"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(14,34,56,0.25)_0%,transparent_35%,transparent_50%,rgba(14,34,56,0.92)_100%)]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-3 h-[16px] w-16 -translate-x-1/2 rounded-full bg-black/85 ring-1 ring-white/15"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center rounded-full bg-white/15 text-white opacity-0 ring-1 ring-white/40 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
                      >
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                      <span className="absolute inset-x-0 bottom-0 flex flex-col p-3 sm:p-4">
                        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-steel sm:text-[10px]">
                          {sample.format}
                        </span>
                        <span className="mt-1 font-display text-sm font-bold leading-tight tracking-[-0.02em] text-white sm:text-base">
                          {sample.title}
                        </span>
                      </span>
                    </span>
                  </button>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Enlarged preview */}
      <AnimatePresence>
        {selectedSample && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedSample.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/90 p-4 backdrop-blur-md"
            onClick={() => setSelectedSample(null)}
          >
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 }}
              transition={{ duration: reduced ? 0 : 0.45, ease: EASE.out }}
              className="relative w-full max-w-sm rounded-[2.2rem] border border-steel/30 bg-navy p-4 shadow-[0_48px_100px_-40px_rgba(0,0,0,0.95)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedSample(null)}
                aria-label="Close preview"
                className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-midnight/80 text-white ring-1 ring-white/25 backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-95 motion-reduce:transform-none motion-reduce:transition-none"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="relative aspect-[9/16] overflow-hidden rounded-[1.7rem] bg-midnight">
                <img
                  src={samplePoster(
                    selectedSample,
                    Math.max(0, REELS_DATA.samples.findIndex((item) => item.id === selectedSample.id))
                  )}
                  alt={selectedSample.title}
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(14,34,56,0.85)_100%)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-3 h-[22px] w-24 -translate-x-1/2 rounded-full bg-black/85 ring-1 ring-white/15"
                />
              </div>
              <div className="px-2 pb-1 pt-4">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-steel">
                  {selectedSample.format}
                </div>
                <div className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-white">
                  {selectedSample.title}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <DeliverablesBento
        items={service?.deliverables || []}
        eyebrow="What You Get"
        title="All of this comes with your reels."
        image={reelsPodcastImg}
        imageAlt="Ring light and phone filming setup for reels"
      />

      <ProcessSteps
        steps={service?.process || []}
        eyebrow="How We Work"
        title={service?.tagline || 'Short videos people actually watch'}
        dark
        image={reelsCtaCameraImg}
      />

      <PackageCards
        packages={PRICING_PACKAGES.reels || []}
        eyebrow="Simple Pricing"
        title="Reels plans and prices"
        popularLabel="Most Popular"
      />

      <FaqAccordion items={faqs} eyebrow="Good to Know" title="Questions? Answered." dark />

      <FreeAuditCTA images={[ctaImg1, ctaImg2, ctaImg3]} eyebrow="Stop The Scroll" headline={<>Reels people <span className="text-teal">actually watch.</span></>} copy="Short videos with a hook in the first seconds. Tell us your idea and we will shoot and edit it for you." />
    </>
  );
};

export default Reels;
