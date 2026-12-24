import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { WEBSITES_DATA } from '@/data/websites';
import { SectionHeader } from '@/components/services/ServiceDetailSections';
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import typesBusinessImg from '@/assets/unique/c-types-business.jpg';
import typesPortfolioImg from '@/assets/unique/c-types-portfolio.jpg';
import typesEcommerceImg from '@/assets/unique/c-types-ecommerce.jpg';
import typesWebappImg from '@/assets/unique/c-types-webapp.jpg';

const TYPE_IMAGERY = {
  business: { src: typesBusinessImg, alt: 'Business owner reviewing her company website on a laptop' },
  portfolio: { src: typesPortfolioImg, alt: 'Creative studio desk with design work in progress' },
  ecommerce: { src: typesEcommerceImg, alt: 'Online storefront campaign being planned on a laptop' },
  webapp: { src: typesWebappImg, alt: 'Developer engineering a custom web application' },
};

export function WebsiteTypesGrid() {
  const [activeId, setActiveId] = useState(WEBSITES_DATA.types[0].id);
  const reduced = useReducedMotion();

  return (
    <section data-theme="dark" className="relative overflow-hidden bg-midnight py-16 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl"
      />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <SectionHeader eyebrow="What We Build" title="A website for every goal." dark />

        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {WEBSITES_DATA.types.map((type, idx) => {
            const isExpanded = activeId === type.id;
            return (
              <StaggerItem key={type.id} className="h-full">
                <button
                  type="button"
                  onClick={() => setActiveId(type.id)}
                  onMouseEnter={() => setActiveId(type.id)}
                  onFocus={() => setActiveId(type.id)}
                  aria-expanded={isExpanded}
                  className={`group relative flex h-full min-h-[220px] w-full flex-col justify-between gap-5 overflow-hidden rounded-[28px] border p-6 text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight motion-reduce:transform-none motion-reduce:transition-none ${
                    isExpanded
                      ? '-translate-y-1.5 border-teal/60 bg-[linear-gradient(155deg,#146C7E_0%,#1D3550_55%,#0E2238_100%)] text-white shadow-[0_38px_76px_-34px_rgba(0,0,0,0.85)] ring-1 ring-steel/30'
                      : 'border-steel/20 bg-navy/60 text-white shadow-[0_16px_44px_-30px_rgba(0,0,0,0.7)] hover:-translate-y-1 hover:border-steel/45 hover:bg-navy/80'
                  }`}
                >
                  {isExpanded && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-teal/35 blur-2xl"
                    />
                  )}
                  {TYPE_IMAGERY[type.id] && (
                    <span className="relative -mx-6 -mt-6 block aspect-[16/9] overflow-hidden bg-midnight">
                      <img
                        src={TYPE_IMAGERY[type.id].src}
                        alt={TYPE_IMAGERY[type.id].alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] motion-reduce:transform-none motion-reduce:transition-none"
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
                          isExpanded
                            ? 'bg-[linear-gradient(180deg,rgba(14,34,56,0.05)_0%,transparent_45%,rgba(14,34,56,0.88)_100%)]'
                            : 'bg-[linear-gradient(180deg,transparent_50%,rgba(14,34,56,0.42)_100%)]'
                        }`}
                      />
                    </span>
                  )}
                  <span className="relative">
                    <span className="mb-5 flex items-center justify-between gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl font-mono text-xs font-bold transition-all duration-300 motion-reduce:transition-none ${
                          isExpanded
                            ? 'bg-white/15 text-white ring-1 ring-white/25'
                            : 'bg-white/10 text-steel ring-1 ring-steel/25'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <ArrowUpRight
                        className={`h-5 w-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                          isExpanded ? 'rotate-45 text-steel' : 'text-steel/60 group-hover:text-steel'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="block font-display text-xl font-bold tracking-[-0.02em]">
                      {type.title}
                    </span>
                    <span
                      className={`mt-2 block font-body text-sm leading-relaxed ${
                        isExpanded ? 'text-steel' : 'text-steel/90'
                      }`}
                    >
                      {type.summary}
                    </span>
                  </span>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.span
                        initial={reduced ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: reduced ? 0 : 0.45, ease: EASE.out }}
                        className="relative block overflow-hidden"
                      >
                        <span className="block border-t border-white/15 pt-4 font-body text-sm leading-relaxed text-white/90">
                          {type.details}
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
