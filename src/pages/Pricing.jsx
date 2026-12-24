import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Check } from 'lucide-react';
import { PRICING_PACKAGES } from '@/data/packages';
import { FAQS } from '@/data/faqs';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { Magnetic } from '@/components/motion/Magnetic';
import { FaqAccordion, Eyebrow } from '@/components/services/ServiceDetailSections';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import pricingHeroImg from '@/assets/unique/b-pricing-hero.jpg';
import catWebsitesImg from '@/assets/unique/b-pricing-cat-websites.jpg';
import catMarketingImg from '@/assets/unique/b-pricing-cat-marketing.jpg';
import catReelsImg from '@/assets/unique/b-pricing-cat-reels.jpg';
import pricingBandImg from '@/assets/unique/b-pricing-band.jpg';
import pricingBandInsetImg from '@/assets/unique/b-pricing-band-inset.jpg';
import ctaImg1 from '@/assets/unique/d-cta-pricing-1.jpg';
import ctaImg2 from '@/assets/unique/d-cta-pricing-2.jpg';
import ctaImg3 from '@/assets/unique/d-cta-pricing-3.jpg';

const CATEGORIES = [
  { id: 'websites', label: 'Website', image: catWebsitesImg, imageAlt: 'Developer building a website with code and a live preview side by side' },
  { id: 'marketing', label: 'Marketing', image: catMarketingImg, imageAlt: 'Hand holding a phone with social media apps for marketing' },
  { id: 'reels', label: 'Reels', image: catReelsImg, imageAlt: 'Cameraman filming short-form video content on set' },
];

const Pricing = () => {
  const [activeCat, setActiveCat] = useState('websites');
  const reduced = useReducedMotion();

  const packages = PRICING_PACKAGES[activeCat] || [];
  const allFeatures = useMemo(() => {
    const set = new Set();
    packages.forEach((p) => p.features.forEach((f) => set.add(f)));
    return Array.from(set);
  }, [packages]);

  return (
    <>
      <Helmet>
        <title>Prices | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Clear package prices for websites, marketing and reels. No hidden fees — know the price before we start."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Pricing' },
        ]}
        eyebrow="Our Prices"
        title="Clear prices. No hidden fees."
        intro="Pick a ready package for your website, marketing or reels. You will know the full price before we start."
        shape="ribbon"
        image={pricingHeroImg}
        imageAlt="Growth analytics and pricing planning on a laptop"
        imageCaption="Honest, package-based prices"
      />

      {/* Segmented control & packages */}
      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-28 h-80 w-[44rem] max-w-none -translate-x-1/2 rounded-full bg-teal/20 blur-3xl"
        />
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <div className="mb-10 sm:mb-12">
            <Eyebrow dark>Our Packages</Eyebrow>
            <LetterStream as="h2" className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-4xl">
              Pick a package. Know the price.
            </LetterStream>
          </div>
          {/* Category imagery — doubles as a visual selector for the packages below */}
          <FadeUp className="mb-8 sm:mb-10">
            <div className="grid grid-cols-3 gap-3 sm:gap-5" role="group" aria-label="Choose a service to view its packages">
              {CATEGORIES.map((cat) => {
                const isActive = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCat(cat.id)}
                    aria-pressed={isActive}
                    className={`group relative overflow-hidden rounded-[22px] text-left shadow-[0_28px_60px_-32px_rgba(14,34,56,0.65)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none sm:rounded-[28px] ${
                      isActive ? 'ring-2 ring-teal-vivid ring-offset-2 ring-offset-midnight' : 'ring-1 ring-steel/25 hover:-translate-y-1'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className={`aspect-[3/4] w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none sm:aspect-[16/10] `}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
                        isActive
                          ? 'bg-[linear-gradient(180deg,transparent_52%,rgba(10,26,44,0.72)_100%)]'
                          : 'bg-[linear-gradient(180deg,transparent_52%,rgba(10,26,44,0.66)_100%)]'
                      }`}
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 sm:p-5">
                      <span className="font-display text-sm font-bold tracking-[-0.01em] text-white sm:text-xl">
                        {cat.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`hidden shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-body text-[11px] font-bold uppercase tracking-[0.12em] backdrop-blur-md sm:inline-flex ${
                          isActive ? 'bg-teal text-white' : 'border border-white/35 bg-midnight/40 text-white'
                        }`}
                      >
                        {isActive ? 'Viewing' : 'View'}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </FadeUp>

          <FadeUp className="mb-12 flex justify-center">
            <div
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-steel/30 bg-white/[0.06] p-1.5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.35)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="group"
              aria-label="Package category"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCat(cat.id)}
                    aria-pressed={isActive}
                    className={`relative min-h-[44px] shrink-0 rounded-full px-5 py-2 font-body text-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal sm:px-7 ${
                      isActive ? 'text-white' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pricingTabPill"
                        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] shadow-[0_14px_30px_-14px_rgba(29,53,80,0.85)]"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </FadeUp>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCat}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={{ duration: reduced ? 0 : 0.45, ease: EASE.out }}
              className="grid grid-cols-1 items-stretch gap-5 pt-2 lg:grid-cols-3 lg:gap-6"
            >
              {packages.map((pkg, idx) => {
                const isHighlighted = pkg.isPopular || idx === 1;
                return (
                  <motion.article
                    key={pkg.id}
                    initial={reduced ? false : { opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : idx * 0.09, ease: EASE.out }}
                    className={`group relative flex flex-col justify-between gap-7 overflow-hidden rounded-[28px] p-7 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 motion-reduce:transform-none motion-reduce:transition-none sm:p-8 ${
                      isHighlighted
                        ? 'bg-[linear-gradient(160deg,#146C7E_0%,#1D3550_55%,#0E2238_100%)] text-white shadow-[0_44px_88px_-34px_rgba(0,0,0,0.85)] ring-2 ring-teal-vivid/70 lg:-translate-y-3 lg:scale-[1.04] lg:hover:-translate-y-5'
                        : 'border border-steel/20 bg-navy/60 text-white shadow-[0_18px_50px_-26px_rgba(0,0,0,0.7)] hover:border-steel/45 hover:bg-navy/80 hover:shadow-[0_34px_72px_-30px_rgba(0,0,0,0.8)]'
                    }`}
                  >
                    {isHighlighted && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-teal/35 blur-3xl"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#146C7E,#A9CBDD,#146C7E)]"
                        />
                      </>
                    )}
                    <div className="relative space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">{pkg.name}</h2>
                        {isHighlighted && (
                          <span className="shrink-0 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] px-3 py-1 font-body text-[11px] font-bold uppercase tracking-wider text-white ring-1 ring-white/30">
                            Most Popular
                          </span>
                        )}
                      </div>

                      <div className="font-display text-4xl font-extrabold tabular-nums tracking-[-0.03em] sm:text-[2.6rem]">
                        ₹{pkg.priceINR.toLocaleString('en-IN')}
                        {pkg.period && (
                          <span className="ml-1.5 text-sm font-medium tracking-normal text-steel">
                            {pkg.period}
                          </span>
                        )}
                      </div>

                      <p className="font-body text-sm leading-relaxed text-steel">
                        {pkg.tagline}
                      </p>

                      <ul className="space-y-2.5 border-t border-white/15 pt-5">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 font-body text-sm leading-relaxed">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-steel"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Magnetic className="relative w-full">
                      <Link
                        to={`/contact?package=${pkg.id}`}
                        className={`inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-body text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight active:scale-[0.98] motion-reduce:transition-none ${
                          isHighlighted
                            ? 'bg-white text-navy shadow-[0_16px_36px_-16px_rgba(255,255,255,0.55)] hover:bg-cloud'
                            : 'border border-steel/35 bg-white/[0.06] text-white hover:border-steel/60 hover:bg-white/10'
                        }`}
                      >
                        {pkg.ctaText || `Choose ${pkg.name}`}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                      </Link>
                    </Magnetic>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* Comparison table */}
      <section data-theme="light" className="relative overflow-hidden bg-cloud py-16 text-navy sm:py-24">
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <div className="mb-10 sm:mb-12">
            <Eyebrow>Compare Packages</Eyebrow>
            <LetterStream as="h2" className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-navy sm:text-4xl">
              What each package includes.
            </LetterStream>
          </div>
          <FadeUp>
            <div className="table-scroll rounded-[28px] border border-navy/10 bg-white shadow-[0_28px_64px_-36px_rgba(14,34,56,0.55)]">
              <table className="w-full min-w-[540px] table-fixed border-collapse text-left sm:min-w-[640px]">
                <colgroup>
                  <col className="w-[34%]" />
                  {packages.map((pkg) => (
                    <col key={pkg.id} className="w-[22%]" />
                  ))}
                </colgroup>
                <caption className="sr-only">What each package includes</caption>
                <thead className="bg-cloud">
                  <tr>
                    <th
                      scope="col"
                      className="sticky left-0 z-10 bg-cloud px-3.5 py-4 align-middle font-display text-[13px] font-bold text-navy shadow-[8px_0_16px_-12px_rgba(14,34,56,0.35)] sm:p-5 sm:text-sm"
                    >
                      Feature
                    </th>
                    {packages.map((pkg, idx) => {
                      const isHighlighted = pkg.isPopular || idx === 1;
                      return (
                        <th
                          key={pkg.id}
                          scope="col"
                          className={`border-l border-navy/[0.06] px-2 py-4 text-center align-middle font-display text-[13px] font-bold leading-tight sm:p-5 sm:text-sm ${
                            isHighlighted ? 'bg-navy text-white' : 'text-navy'
                          }`}
                        >
                          {pkg.name}
                          <span className={`mt-1 block font-body text-[11px] font-semibold leading-snug tabular-nums sm:text-xs ${isHighlighted ? 'text-steel' : 'text-teal'}`}>
                            ₹{pkg.priceINR.toLocaleString('en-IN')}
                            {pkg.period ? ` ${pkg.period}` : ''}
                          </span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/[0.07] font-body text-[13px] sm:text-sm">
                  {allFeatures.map((feat) => (
                    <tr key={feat} className="group transition-colors duration-200 hover:bg-cloud motion-reduce:transition-none">
                      <th
                        scope="row"
                        className="sticky left-0 bg-white px-3.5 py-3.5 align-middle font-medium leading-snug text-navy/85 shadow-[8px_0_16px_-12px_rgba(14,34,56,0.3)] transition-colors duration-200 group-hover:bg-cloud motion-reduce:transition-none sm:p-5"
                      >
                        {feat}
                      </th>
                      {packages.map((pkg, idx) => {
                        const isHighlighted = pkg.isPopular || idx === 1;
                        const included = pkg.features.includes(feat);
                        return (
                          <td
                            key={pkg.id}
                            className={`border-l border-navy/[0.06] px-2 py-3.5 text-center align-middle sm:p-5 ${isHighlighted ? 'bg-navy/[0.045]' : ''}`}
                          >
                            {included ? (
                              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal/15 text-teal">
                                <Check className="h-3.5 w-3.5" aria-label="Included" />
                              </span>
                            ) : (
                              <span className="inline-flex h-6 w-6 items-center justify-center text-navy/25" aria-label="Not included">
                                —
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Imagery band leading into the FAQ */}
      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-16 sm:py-20">
        <div className="w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <FadeUp>
            <figure className="group relative overflow-hidden rounded-[32px] shadow-[0_44px_100px_-44px_rgba(14,34,56,0.75)] ring-1 ring-navy/10">
              <img
                src={pricingBandImg}
                alt="A team reviewing a project together around a table"
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none sm:aspect-[21/9]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(95deg,rgba(10,26,44,0.84)_0%,rgba(29,53,80,0.42)_46%,transparent_74%)]"
              />
              <img
                src={pricingBandInsetImg}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute bottom-6 right-6 hidden aspect-[4/3] w-52 rotate-2 rounded-[20px] border-2 border-white/85 object-cover shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)] md:block lg:w-60"
              />
              <figcaption className="absolute inset-0 flex max-w-xl flex-col justify-center p-6 sm:p-10 lg:p-12">
                <span className="mb-3 inline-flex w-fit rounded-full border border-white/35 bg-midnight/45 px-3 py-1 font-body text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                  Before You Decide
                </span>
                <LetterStream as="span" className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-4xl">
                  Still deciding? Read this first.
                </LetterStream>
                <span className="mt-3 max-w-md font-body text-sm leading-relaxed text-steel sm:text-base">
                  Simple answers about prices, timelines and what happens next.
                </span>
              </figcaption>
            </figure>
          </FadeUp>
        </div>
      </section>

      <FaqAccordion items={FAQS} eyebrow="Good to Know" title="Questions? Answered." />

      <FreeAuditCTA images={[ctaImg1, ctaImg2, ctaImg3]}
        eyebrow="No Hidden Fees"
        headline={
          <>
            Pick a package. <span className="text-teal">We will handle the rest.</span>
          </>
        }
        copy="Not sure which package fits? Tell us your goal and we will point you to the right one — honestly, even if it is the smallest."
      />
    </>
  );
};

export default Pricing;
