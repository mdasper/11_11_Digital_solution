import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, ArrowLeft, MessageCircle, Minus, Plus, Check } from 'lucide-react';
import { PRICING_PACKAGES, ESTIMATOR_SERVICES, ESTIMATOR_ADDONS } from '@/data/packages';
import { FAQS } from '@/data/faqs';
import { CONTACT_INFO } from '@/data/navigation';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { Magnetic } from '@/components/motion/Magnetic';
import { Eyebrow, FaqAccordion } from '@/components/services/ServiceDetailSections';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import webCodeImg from '@/assets/stock/web-code.jpg';
import marketingAnalyticsImg from '@/assets/stock/marketing-analytics.jpg';
import reelsFilmingImg from '@/assets/stock/reels-filming.jpg';
import teamMeetingImg from '@/assets/stock/team-meeting.jpg';
import handshakeImg from '@/assets/stock/handshake.jpg';

const CATEGORIES = [
  { id: 'websites', label: 'Website', image: webCodeImg, imageAlt: 'Code on a screen while a website is being built' },
  { id: 'marketing', label: 'Marketing', image: marketingAnalyticsImg, imageAlt: 'Marketing analytics and growth charts on a laptop' },
  { id: 'reels', label: 'Reels', image: reelsFilmingImg, imageAlt: 'Filming short-form video content with a camera' },
];

const ESTIMATOR_STEPS = ['Service', 'How Much', 'Extras', 'Review'];

const Pricing = () => {
  const [activeCat, setActiveCat] = useState('websites');
  const reduced = useReducedMotion();

  // Estimator state
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState(ESTIMATOR_SERVICES[0].id);
  const [quantities, setQuantities] = useState(() =>
    Object.fromEntries(ESTIMATOR_SERVICES.map((s) => [s.id, s.defaultUnits]))
  );
  const [selectedAddons, setSelectedAddons] = useState({
    website: [],
    marketing: [],
    reels: [],
  });

  const packages = PRICING_PACKAGES[activeCat] || [];
  const allFeatures = useMemo(() => {
    const set = new Set();
    packages.forEach((p) => p.features.forEach((f) => set.add(f)));
    return Array.from(set);
  }, [packages]);

  const activeService =
    ESTIMATOR_SERVICES.find((s) => s.id === selectedServiceId) || ESTIMATOR_SERVICES[0];
  const currentQty = quantities[activeService.id] ?? activeService.defaultUnits;
  const availableAddons = ESTIMATOR_ADDONS[activeService.id] || [];
  const activeAddonIds = selectedAddons[activeService.id] || [];

  const addonsTotal = availableAddons
    .filter((a) => activeAddonIds.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const estimatedTotal =
    activeService.basePrice + currentQty * activeService.unitPrice + addonsTotal;

  const setQty = (value) =>
    setQuantities((q) => ({
      ...q,
      [activeService.id]: Math.max(
        activeService.minUnits,
        Math.min(activeService.maxUnits, value)
      ),
    }));

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) => {
      const list = prev[activeService.id] || [];
      const next = list.includes(addonId)
        ? list.filter((id) => id !== addonId)
        : [...list, addonId];
      return { ...prev, [activeService.id]: next };
    });
  };

  const goToStep = (next) => {
    setDirection(next >= step ? 1 : -1);
    setStep(next);
  };

  const selectedAddonLabels = availableAddons
    .filter((a) => activeAddonIds.includes(a.id))
    .map((a) => a.label);

  const summaryText = `Estimate Request:\n• Service: ${activeService.name}\n• ${activeService.unitName}: ${currentQty}\n• Add-ons: ${selectedAddonLabels.length > 0 ? selectedAddonLabels.join(', ') : 'None'}\n• Your Estimate: ₹${estimatedTotal.toLocaleString('en-IN')}`;

  const whatsappEstimateUrl = `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(summaryText)}`;

  const stepMotion = {
    initial: reduced ? false : { opacity: 0, x: 36 * direction },
    animate: { opacity: 1, x: 0 },
    exit: reduced ? { opacity: 0 } : { opacity: 0, x: -36 * direction },
    transition: { duration: reduced ? 0 : 0.4, ease: EASE.out },
  };

  return (
    <>
      <Helmet>
        <title>Prices | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Clear prices for websites, marketing and reels. No hidden fees. Build your own estimate in a minute."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Pricing' },
        ]}
        eyebrow="Our Prices"
        title="Clear prices. No hidden fees."
        intro="Pick a ready package, or build your own estimate below. Either way, you will know the price before we start."
        shape="ribbon"
        image={marketingAnalyticsImg}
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
                      className={`aspect-[3/4] w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none sm:aspect-[16/10] ${
                        isActive ? '' : 'saturate-[0.75]'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
                        isActive
                          ? 'bg-[linear-gradient(180deg,transparent_42%,rgba(10,26,44,0.82)_100%)]'
                          : 'bg-[linear-gradient(180deg,rgba(29,53,80,0.28)_0%,rgba(10,26,44,0.78)_100%)]'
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
          <FadeUp>
            <div className="overflow-x-auto rounded-[28px] border border-navy/10 bg-white shadow-[0_28px_64px_-36px_rgba(14,34,56,0.55)]">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">What each package includes</caption>
                <thead className="bg-cloud">
                  <tr>
                    <th
                      scope="col"
                      className="sticky left-0 z-10 bg-cloud p-4 font-display text-sm font-bold text-navy shadow-[8px_0_16px_-12px_rgba(14,34,56,0.35)] sm:p-5"
                    >
                      Feature
                    </th>
                    {packages.map((pkg, idx) => {
                      const isHighlighted = pkg.isPopular || idx === 1;
                      return (
                        <th
                          key={pkg.id}
                          scope="col"
                          className={`p-4 font-display text-sm font-bold sm:p-5 ${
                            isHighlighted ? 'bg-navy text-white' : 'text-navy'
                          }`}
                        >
                          {pkg.name}
                          <span className={`mt-0.5 block font-body text-xs font-semibold tabular-nums ${isHighlighted ? 'text-steel' : 'text-teal'}`}>
                            ₹{pkg.priceINR.toLocaleString('en-IN')}
                            {pkg.period ? ` ${pkg.period}` : ''}
                          </span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/[0.07] font-body text-sm">
                  {allFeatures.map((feat) => (
                    <tr key={feat} className="transition-colors duration-200 hover:bg-cloud/70 motion-reduce:transition-none">
                      <th
                        scope="row"
                        className="sticky left-0 bg-white p-4 font-medium text-navy/85 shadow-[8px_0_16px_-12px_rgba(14,34,56,0.3)] sm:p-5"
                      >
                        {feat}
                      </th>
                      {packages.map((pkg, idx) => {
                        const isHighlighted = pkg.isPopular || idx === 1;
                        const included = pkg.features.includes(feat);
                        return (
                          <td
                            key={pkg.id}
                            className={`p-4 sm:p-5 ${isHighlighted ? 'bg-navy/[0.045]' : ''}`}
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

      {/* Estimator */}
      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-44 top-10 h-96 w-96 rounded-full bg-teal/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 bottom-0 h-96 w-96 rounded-full bg-navy/80 blur-3xl"
        />
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <FadeUp className="mb-10">
            <Eyebrow dark>Price Calculator</Eyebrow>
            <LetterStream as="h2" className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
              Build your own estimate.
            </LetterStream>
            <p className="mt-3 font-body text-sm text-steel/90">
              This gives you a good idea of the price. Your final quote may differ a little.
            </p>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="space-y-8 overflow-hidden rounded-[32px] border border-steel/25 bg-navy/70 p-6 shadow-[0_44px_100px_-44px_rgba(0,0,0,0.85)] backdrop-blur-sm sm:p-9">
              {/* Stepper + live total */}
              <div className="border-b border-white/10 pb-7">
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Estimator steps">
                    {ESTIMATOR_STEPS.map((label, idx) => {
                      const sNum = idx + 1;
                      const isActive = step === sNum;
                      const isDone = step > sNum;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => goToStep(sNum)}
                          aria-current={isActive ? 'step' : undefined}
                          className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 font-body text-xs font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel active:scale-[0.97] motion-reduce:transition-none ${
                            isActive
                              ? 'bg-[linear-gradient(135deg,#146C7E,#1D3550)] text-white shadow-[0_14px_30px_-14px_rgba(27,154,170,0.9)] ring-1 ring-steel/50'
                              : isDone
                                ? 'bg-teal/25 text-white ring-1 ring-teal/40 hover:bg-teal/35'
                                : 'bg-white/10 text-steel hover:bg-white/15 hover:text-white'
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                              isActive || isDone ? 'bg-white/20 text-white' : 'bg-white/10 text-steel'
                            }`}
                            aria-hidden="true"
                          >
                            {isDone ? <Check className="h-3 w-3" /> : sNum}
                          </span>
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="text-left sm:text-right" aria-live="polite">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-steel/90">
                      Your Estimate
                    </div>
                    <div className="relative mt-1 h-10 overflow-hidden font-display text-3xl font-extrabold tabular-nums tracking-[-0.03em] sm:text-4xl">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={estimatedTotal}
                          initial={reduced ? false : { y: 22, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={reduced ? { opacity: 0 } : { y: -22, opacity: 0 }}
                          transition={{ duration: reduced ? 0 : 0.35, ease: EASE.out }}
                          className="block"
                        >
                          ₹{estimatedTotal.toLocaleString('en-IN')}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div
                  className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10"
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={4}
                  aria-valuenow={step}
                  aria-label="Estimator progress"
                >
                  <motion.div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#146C7E,#A9CBDD)]"
                    initial={false}
                    animate={{ width: `${(step / ESTIMATOR_STEPS.length) * 100}%` }}
                    transition={{ duration: reduced ? 0 : 0.55, ease: EASE.out }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait" custom={direction} initial={false}>
                {step === 1 && (
                  <motion.div key="step-1" {...stepMotion} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {ESTIMATOR_SERVICES.map((srv) => {
                      const selected = selectedServiceId === srv.id;
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => setSelectedServiceId(srv.id)}
                          aria-pressed={selected}
                          className={`group relative overflow-hidden rounded-[24px] border p-5 text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none ${
                            selected
                              ? 'border-teal bg-teal/30 text-white shadow-[0_24px_50px_-26px_rgba(27,154,170,0.9)] ring-1 ring-teal/60'
                              : 'border-steel/20 bg-midnight/50 text-steel hover:-translate-y-1 hover:border-steel/50 hover:bg-midnight/70'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full transition-all duration-300 motion-reduce:transition-none ${
                              selected ? 'bg-teal text-white' : 'bg-white/10 text-transparent ring-1 ring-white/20 group-hover:text-steel'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span className="block pr-8 font-display text-lg font-bold tracking-[-0.02em] text-white">
                            {srv.name}
                          </span>
                          <span className="mt-2 block font-body text-xs">
                            Base: ₹{srv.basePrice.toLocaleString('en-IN')}
                          </span>
                        </button>
                      );
                    })}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step-2" {...stepMotion} className="space-y-6">
                    <div className="font-display text-xl font-bold tracking-[-0.02em]">
                      How many {activeService.unitName.toLowerCase()}?
                    </div>
                    <div className="flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        disabled={currentQty <= activeService.minUnits}
                        onClick={() => setQty(currentQty - 1)}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-all duration-300 hover:bg-teal hover:ring-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white/10 motion-reduce:transition-none"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="relative h-12 w-20 overflow-hidden text-center font-display text-4xl font-extrabold tabular-nums">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={currentQty}
                            initial={reduced ? false : { y: 18, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={reduced ? { opacity: 0 } : { y: -18, opacity: 0 }}
                            transition={{ duration: reduced ? 0 : 0.3, ease: EASE.out }}
                            className="block"
                          >
                            {currentQty}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        disabled={currentQty >= activeService.maxUnits}
                        onClick={() => setQty(currentQty + 1)}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-all duration-300 hover:bg-teal hover:ring-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white/10 motion-reduce:transition-none"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="font-body text-sm text-steel">
                        {activeService.minUnits}–{activeService.maxUnits} {activeService.unitName.toLowerCase()}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={activeService.minUnits}
                      max={activeService.maxUnits}
                      step={1}
                      value={currentQty}
                      onChange={(e) => setQty(Number(e.target.value))}
                      aria-label={`Number of ${activeService.unitName.toLowerCase()}`}
                      className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#146C7E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_8px_20px_rgba(0,0,0,0.45)] [&::-webkit-slider-thumb]:ring-4 [&::-webkit-slider-thumb]:ring-teal/60"
                    />
                    <p className="font-body text-xs text-steel/90">
                      ₹{activeService.unitPrice.toLocaleString('en-IN')} per {activeService.unitName.slice(0, -1)}
                    </p>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step-3" {...stepMotion} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {availableAddons.map((addon) => {
                      const checked = activeAddonIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.id)}
                          aria-pressed={checked}
                          className={`group relative rounded-[24px] border p-5 text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none ${
                            checked
                              ? 'border-teal bg-teal/30 text-white shadow-[0_24px_50px_-28px_rgba(27,154,170,0.9)] ring-1 ring-teal/60'
                              : 'border-steel/20 bg-midnight/50 text-steel hover:-translate-y-1 hover:border-steel/50 hover:bg-midnight/70'
                          }`}
                        >
                          <span className="mb-2 flex items-start justify-between gap-3">
                            <span className="flex items-center gap-2.5 font-display font-bold tracking-[-0.01em] text-white">
                              <span
                                aria-hidden="true"
                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-all duration-300 motion-reduce:transition-none ${
                                  checked ? 'bg-teal text-white' : 'bg-white/10 text-transparent ring-1 ring-white/20 group-hover:text-steel'
                                }`}
                              >
                                <Check className="h-3.5 w-3.5" />
                              </span>
                              {addon.label}
                            </span>
                            <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 font-mono text-xs font-bold text-steel">
                              +₹{addon.price.toLocaleString('en-IN')}
                            </span>
                          </span>
                          <span className="block pl-[2.125rem] font-body text-xs leading-relaxed opacity-85">
                            {addon.description}
                          </span>
                        </button>
                      );
                    })}
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div key="step-4" {...stepMotion} className="space-y-6">
                    <dl className="divide-y divide-white/10 rounded-[24px] border border-steel/20 bg-midnight/60 px-5 py-2 font-body text-sm sm:px-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                        <dt className="text-steel">Service</dt>
                        <dd className="font-semibold text-white">{activeService.name}</dd>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                        <dt className="text-steel">{activeService.unitName}</dt>
                        <dd className="font-semibold tabular-nums text-white">{currentQty}</dd>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                        <dt className="text-steel">Add-ons</dt>
                        <dd className="max-w-[65%] text-right font-semibold text-white">
                          {selectedAddonLabels.length > 0 ? selectedAddonLabels.join(', ') : 'None'}
                        </dd>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 py-4">
                        <dt className="font-display font-bold text-white">Your Estimate</dt>
                        <dd className="font-display text-2xl font-extrabold tabular-nums tracking-[-0.02em] text-white">
                          ₹{estimatedTotal.toLocaleString('en-IN')}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap gap-3">
                      <Magnetic>
                        <a
                          href={whatsappEstimateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-body text-sm font-semibold text-midnight shadow-[0_18px_40px_-16px_rgba(37,211,102,0.75)] transition-all duration-300 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight active:scale-[0.98] motion-reduce:transition-none"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          Send This on WhatsApp
                        </a>
                      </Magnetic>
                      <Magnetic>
                        <Link
                          to={`/contact?estimate=${encodeURIComponent(summaryText)}`}
                          className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-6 py-3 font-body text-sm font-semibold text-navy shadow-[0_18px_40px_-18px_rgba(255,255,255,0.5)] transition-colors duration-300 hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight active:scale-[0.98] motion-reduce:transition-none"
                        >
                          Continue to Contact Page
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                        </Link>
                      </Magnetic>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-6">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => goToStep(Math.max(1, step - 1))}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-steel/30 px-5 py-2.5 font-body text-sm font-semibold text-white transition-all duration-300 hover:border-steel/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent motion-reduce:transition-none"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </button>
                {step < 4 && (
                  <button
                    type="button"
                    onClick={() => goToStep(Math.min(4, step + 1))}
                    className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 py-2.5 font-body text-sm font-semibold text-navy shadow-[0_16px_36px_-16px_rgba(255,255,255,0.5)] transition-colors duration-300 hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight active:scale-[0.98] motion-reduce:transition-none"
                  >
                    Next
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Imagery band leading into the FAQ */}
      <section data-theme="light" className="bg-surface py-16 sm:py-20">
        <div className="w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <FadeUp>
            <figure className="group relative overflow-hidden rounded-[32px] shadow-[0_44px_100px_-44px_rgba(14,34,56,0.75)] ring-1 ring-navy/10">
              <img
                src={teamMeetingImg}
                alt="A team reviewing a project together around a table"
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none sm:aspect-[21/9]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(95deg,rgba(10,26,44,0.88)_0%,rgba(29,53,80,0.62)_48%,rgba(20,108,126,0.18)_100%)]"
              />
              <img
                src={handshakeImg}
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

      <FaqAccordion items={FAQS} eyebrow="Good to Know" title="Questions? Answered." dark />

      <FreeAuditCTA />
    </>
  );
};

export default Pricing;
