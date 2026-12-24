import React from 'react';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';
import { SectionHeader } from '@/components/services/ServiceDetailSections';
import { FadeUp } from '@/components/motion/FadeUp';
import beforeafterDeskImg from '@/assets/unique/c-beforeafter-desk.jpg';

export function WebsiteBeforeAfter() {
  return (
    <section data-theme="dark" className="relative overflow-hidden bg-midnight py-16 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 bottom-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl"
      />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <SectionHeader eyebrow="See the Difference" title="A basic template vs. a website made for you." dark />

        <FadeUp y={36}>
          <BeforeAfterSlider
            ariaLabel="Compare basic layout and 11 11 custom design"
            after={
              <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(145deg,#1D3550_0%,#0E2238_100%)] p-6 text-white sm:p-10">
                <img
                  src={beforeafterDeskImg}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(14,34,56,0.94)_0%,rgba(29,53,80,0.82)_52%,rgba(20,108,126,0.55)_100%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-teal/35 blur-3xl"
                />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="font-display text-sm font-bold tracking-[0.14em] text-steel">
                    11 11 CUSTOM
                  </span>
                  <span className="rounded-full bg-teal/30 px-3 py-1 font-body text-xs font-semibold ring-1 ring-steel/40">
                    Made for You
                  </span>
                </div>
                <div className="relative max-w-md space-y-4">
                  <span
                    aria-hidden="true"
                    className="block h-1 w-16 rounded-full bg-[linear-gradient(90deg,#146C7E,#A9CBDD)]"
                  />
                  <div className="font-display text-2xl font-bold leading-tight tracking-[-0.025em] sm:text-4xl">
                    Clear hierarchy &amp; purposeful motion.
                  </div>
                  <div className="inline-flex rounded-full bg-white px-5 py-2 font-body text-xs font-semibold text-navy shadow-[0_14px_30px_-14px_rgba(255,255,255,0.6)]">
                    Start Your Project
                  </div>
                </div>
              </div>
            }
            before={
              <div className="flex h-full w-full flex-col justify-between bg-gray-100 p-6 text-gray-600 sm:p-10">
                <span className="font-mono text-xs uppercase tracking-wider text-gray-500">
                  Basic Template
                </span>
                <div className="max-w-sm space-y-2.5">
                  <div className="h-6 w-48 max-w-full rounded bg-gray-300" />
                  <div className="h-3 w-64 max-w-full rounded bg-gray-200" />
                  <div className="h-3 w-52 max-w-full rounded bg-gray-200" />
                  <div className="mt-3 h-8 w-28 rounded bg-gray-300" />
                </div>
              </div>
            }
          />
        </FadeUp>
      </div>
    </section>
  );
}
