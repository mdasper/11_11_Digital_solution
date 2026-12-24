import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Plus } from 'lucide-react';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup';
import { Magnetic } from '@/components/motion/Magnetic';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/* Shared premium building blocks for the four service detail pages.
   All copy is passed in from the existing data files — nothing is invented here. */

export const EASE_CLASS = 'ease-[cubic-bezier(0.16,1,0.3,1)]';
export const CARD_SHADOW =
  'shadow-[0_18px_50px_-24px_rgba(14,34,56,0.35)] hover:shadow-[0_34px_72px_-28px_rgba(14,34,56,0.45)]';

export function Eyebrow({ children, dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.18em] ${
        dark
          ? 'border-steel/30 bg-white/5 text-steel'
          : 'border-steel/50 bg-white/80 text-teal shadow-[0_6px_20px_-10px_rgba(29,53,80,0.45)]'
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)]" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeader({ eyebrow, title, dark = false, center = false }) {
  return (
    <FadeUp className={`mb-10 sm:mb-14 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <LetterStream as="h2"
        className={`mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-white' : 'text-navy'
        }`}>
        {title}
      </LetterStream>
    </FadeUp>
  );
}

/* Deliverables as a bento: first item is the hero tile — photographic
   (navy-washed) when `image` is passed, gradient otherwise. */
export function DeliverablesBento({ items = [], eyebrow = "What You Get", title, image, imageAlt = '', dark = false }) {
  if (!items.length) return null;
  return (
    <section data-theme={dark ? 'dark' : 'light'} className={`relative overflow-hidden py-16 sm:py-24 ${dark ? 'bg-midnight text-white' : 'border-b border-navy/10 bg-surface'}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-steel/25 blur-3xl"
      />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <SectionHeader eyebrow={eyebrow} title={title} dark={dark} />
        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) =>
            idx === 0 ? (
              <StaggerItem key={item} className="sm:col-span-2 lg:row-span-2">
                <div
                  className={`group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[28px] bg-[linear-gradient(140deg,#146C7E_0%,#1D3550_55%,#0E2238_100%)] p-7 text-white transition-all duration-500 ${EASE_CLASS} hover:-translate-y-1.5 sm:p-9 ${CARD_SHADOW} motion-reduce:transform-none motion-reduce:transition-none`}
                >
                  {image && (
                    <>
                      <img
                        src={image}
                        alt={imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] motion-reduce:transform-none motion-reduce:transition-none"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(20,108,126,0.32)_0%,rgba(29,53,80,0.52)_52%,rgba(14,34,56,0.88)_100%)]"
                      />
                    </>
                  )}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/15 transition-transform duration-700 group-hover:scale-125 motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full border border-white/20 transition-transform duration-700 group-hover:scale-125 motion-reduce:transition-none"
                  />
                  <span className="relative font-mono text-xs font-bold tracking-[0.2em] text-steel">01</span>
                  <p className="relative mt-10 font-display text-2xl font-bold leading-snug tracking-[-0.02em] [text-shadow:0_2px_18px_rgba(14,34,56,0.55)] sm:text-3xl">
                    {item}
                  </p>
                </div>
              </StaggerItem>
            ) : (
              <StaggerItem key={item}>
                <div
                  className={`group flex h-full items-start gap-3.5 rounded-[28px] border p-6 transition-all duration-500 ${EASE_CLASS} hover:-translate-y-1.5 hover:border-teal/40 motion-reduce:transform-none motion-reduce:transition-none ${dark ? 'border-steel/20 bg-navy/60 hover:bg-navy/80' : `border-navy/10 bg-cloud/70 hover:bg-white ${CARD_SHADOW}`}`}
                >
                  <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full shadow-[0_8px_20px_-10px_rgba(29,53,80,0.5)] transition-all duration-500 group-hover:bg-[linear-gradient(135deg,#146C7E,#1D3550)] group-hover:text-white motion-reduce:transition-none ${dark ? 'bg-white/10 text-steel ring-1 ring-steel/30' : 'bg-white text-teal'}`}>
                    <CheckCircle2 className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <span className={`mb-1 block font-mono text-[11px] font-bold tracking-[0.2em] ${dark ? 'text-steel' : 'text-teal/80'}`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className={`font-body text-[15px] font-medium leading-relaxed ${dark ? 'text-white/90' : 'text-navy/90'}`}>{item}</p>
                  </div>
                </div>
              </StaggerItem>
            )
          )}
        </StaggerGroup>
      </div>
    </section>
  );
}

/* Process steps on a connected rail with numbered nodes. Optional
   `image` lays a faint photographic wash behind the section (heavily
   navy/icy overlaid, so card and heading contrast is preserved). */
export function ProcessSteps({ steps = [], eyebrow = 'How We Work', title, dark = false, image }) {
  if (!steps.length) return null;
  return (
    <section
      data-theme={dark ? 'dark' : 'light'}
      className={`relative overflow-hidden py-16 sm:py-24 ${dark ? 'bg-midnight text-white' : 'border-b border-navy/10 bg-cloud/60'}`}
    >
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${dark ? 'opacity-45' : 'opacity-35'}`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${
              dark
                ? 'bg-[linear-gradient(180deg,rgba(10,25,42,0.88)_0%,rgba(14,34,56,0.74)_55%,rgba(10,25,42,0.90)_100%)]'
                : 'bg-[linear-gradient(180deg,rgba(237,243,247,0.90)_0%,rgba(255,255,255,0.78)_55%,rgba(237,243,247,0.92)_100%)]'
            }`}
          />
        </>
      )}
      {dark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl"
        />
      )}
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <SectionHeader eyebrow={eyebrow} title={title} dark={dark} />
        <div className="relative">
          <span
            aria-hidden="true"
            className={`absolute left-[27px] top-2 hidden h-[calc(100%-2rem)] w-px sm:block lg:left-0 lg:top-[27px] lg:h-px lg:w-full ${
              dark
                ? 'bg-[linear-gradient(180deg,transparent,rgba(159,179,200,0.45),transparent)] lg:bg-[linear-gradient(90deg,transparent,rgba(159,179,200,0.45),transparent)]'
                : 'bg-[linear-gradient(180deg,transparent,rgba(27,154,170,0.4),transparent)] lg:bg-[linear-gradient(90deg,transparent,rgba(27,154,170,0.4),transparent)]'
            }`}
          />
          <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {steps.map((step) => (
              <StaggerItem key={step.step} className="h-full">
                <article
                  className={`group relative h-full rounded-[28px] border p-6 transition-all duration-500 ${EASE_CLASS} hover:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none sm:p-7 ${
                    dark
                      ? 'border-steel/20 bg-navy/60 hover:border-steel/45 hover:bg-navy/80'
                      : `border-navy/10 bg-white hover:border-teal/40 ${CARD_SHADOW}`
                  }`}
                >
                  <span
                    className={`relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl font-mono text-sm font-bold transition-all duration-500 group-hover:scale-105 motion-reduce:transition-none ${
                      dark
                        ? 'bg-[linear-gradient(135deg,#146C7E,#1D3550)] text-white shadow-[0_14px_30px_-12px_rgba(27,154,170,0.8)]'
                        : 'bg-cloud text-teal group-hover:bg-[linear-gradient(135deg,#146C7E,#1D3550)] group-hover:text-white'
                    }`}
                  >
                    {step.step}
                  </span>
                  <h3 className={`font-display text-lg font-bold tracking-[-0.02em] ${dark ? 'text-white' : 'text-navy'}`}>
                    {step.title || step.label}
                  </h3>
                  {(step.desc || step.description) && (
                    <p className={`mt-2 font-body text-sm leading-relaxed ${dark ? 'text-steel/90' : 'text-navy/75'}`}>
                      {step.desc || step.description}
                    </p>
                  )}
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

/* Package cards with a scaled, glowing popular tier. Prices come from data only. */
export function PackageCards({ packages = [], eyebrow = 'Simple Pricing', title, popularLabel = 'Most Popular', dark = false }) {
  if (!packages.length) return null;
  return (
    <section data-theme={dark ? 'dark' : 'light'} className={`relative overflow-hidden py-16 sm:py-24 ${dark ? 'bg-midnight text-white' : 'bg-cloud'}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-80 w-[42rem] max-w-none -translate-x-1/2 rounded-full bg-steel/30 blur-3xl"
      />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <SectionHeader eyebrow={eyebrow} title={title} dark={dark} />
        <StaggerGroup className="grid grid-cols-1 items-stretch gap-5 pt-2 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {packages.map((pkg) => {
            const popular = Boolean(pkg.isPopular);
            return (
              <StaggerItem key={pkg.id} className="h-full">
                <article
                  className={`group relative flex h-full flex-col justify-between gap-7 overflow-hidden rounded-[28px] p-7 transition-all duration-500 ${EASE_CLASS} hover:-translate-y-2 motion-reduce:transform-none motion-reduce:transition-none sm:p-8 ${
                    popular
                      ? 'bg-[linear-gradient(160deg,#1D3550_0%,#0E2238_100%)] text-white shadow-[0_40px_80px_-32px_rgba(14,34,56,0.75)] ring-2 ring-teal/70 lg:-translate-y-3 lg:scale-[1.03] lg:hover:-translate-y-5'
                      : dark
                        ? 'border border-steel/20 bg-navy/60 text-white hover:border-steel/45 hover:bg-navy/80'
                        : `border border-navy/10 bg-white text-navy hover:border-teal/40 ${CARD_SHADOW}`
                  }`}
                >
                  {popular && (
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
                      <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">{pkg.name}</h3>
                      {popular && (
                        <span className="shrink-0 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] px-3 py-1 font-body text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_10px_24px_-10px_rgba(27,154,170,0.9)] ring-1 ring-white/30">
                          {popularLabel}
                        </span>
                      )}
                    </div>
                    <div className="font-display text-4xl font-extrabold tabular-nums tracking-[-0.03em]">
                      ₹{pkg.priceINR.toLocaleString('en-IN')}
                      {pkg.period && (
                        <span className={`ml-1.5 text-sm font-medium tracking-normal ${popular || dark ? 'text-steel' : 'text-navy/60'}`}>
                          {pkg.period}
                        </span>
                      )}
                    </div>
                    <p className={`font-body text-sm leading-relaxed ${popular || dark ? 'text-steel' : 'text-navy/75'}`}>
                      {pkg.tagline}
                    </p>
                    <ul className={`space-y-2.5 border-t pt-5 ${popular || dark ? 'border-white/15' : 'border-navy/10'}`}>
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 font-body text-sm leading-relaxed">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${popular || dark ? 'text-steel' : 'text-teal'}`}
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
                      className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-body text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none ${
                        popular
                          ? 'bg-white text-navy shadow-[0_16px_36px_-16px_rgba(255,255,255,0.55)] hover:bg-cloud'
                          : 'bg-[linear-gradient(135deg,#146C7E,#1D3550)] text-white shadow-[0_16px_36px_-16px_rgba(29,53,80,0.8)] hover:shadow-[0_22px_44px_-16px_rgba(29,53,80,0.9)]'
                      }`}
                    >
                      {pkg.ctaText || `Choose ${pkg.name}`}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                    </Link>
                  </Magnetic>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

/* Animated FAQ accordion (height + icon motion, reduced-motion safe). */
export function FaqAccordion({ items = [], eyebrow = 'Good to Know', title = 'Questions? Answered.', dark = false }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);
  const reduced = useReducedMotion();
  if (!items.length) return null;
  return (
    <section data-theme={dark ? 'dark' : 'light'} className={`relative overflow-hidden py-16 sm:py-24 ${dark ? 'bg-midnight text-white' : 'border-t border-navy/10 bg-surface'}`}>
      <div className="w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <SectionHeader eyebrow={eyebrow} title={title} center dark={dark} />
        <StaggerGroup className="space-y-3.5">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <StaggerItem key={item.id}>
                <div
                  className={`overflow-hidden rounded-[24px] border transition-all duration-500 ${EASE_CLASS} motion-reduce:transition-none ${
                    dark
                      ? isOpen
                        ? 'border-teal/60 bg-navy/80 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.8)]'
                        : 'border-steel/20 bg-navy/60 hover:border-steel/45 hover:bg-navy/80'
                      : isOpen
                        ? 'border-teal/45 bg-white shadow-[0_24px_50px_-28px_rgba(29,53,80,0.5)]'
                        : 'border-navy/10 bg-white shadow-[0_10px_30px_-22px_rgba(14,34,56,0.4)] hover:border-teal/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal sm:px-7 sm:py-5"
                  >
                    <span className={`font-display text-base font-semibold tracking-[-0.01em] sm:text-lg ${dark ? 'text-white' : 'text-navy'}`}>
                      {item.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${EASE_CLASS} motion-reduce:transition-none ${
                        isOpen
                          ? 'rotate-45 bg-[linear-gradient(135deg,#146C7E,#1D3550)] text-white ring-1 ring-steel/40'
                          : dark
                            ? 'bg-white/10 text-steel ring-1 ring-steel/25'
                            : 'bg-cloud text-teal'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.45, ease: EASE.out }}
                        className="overflow-hidden"
                      >
                        <p className={`max-w-3xl border-t px-5 pb-6 pt-4 font-body text-sm leading-relaxed sm:px-7 sm:text-base ${dark ? 'border-white/10 text-steel/95' : 'border-navy/[0.07] text-navy/80'}`}>
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
