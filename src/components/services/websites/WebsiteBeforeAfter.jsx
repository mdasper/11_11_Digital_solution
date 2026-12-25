import React from 'react';
import { SectionHeader } from '@/components/services/ServiceDetailSections';
import { FadeUp } from '@/components/motion/FadeUp';
import customImg from '@/assets/unique/v20-madeforyou-desk.jpg';
import tabletImg from '@/assets/unique/v20-madeforyou-tablet.jpg';

const BrowserDots = ({ dark = false }) => (
  <span className="flex gap-1.5" aria-hidden="true">
    {[0,1,2].map(i => <span key={i} className={`h-2.5 w-2.5 rounded-full ${dark ? 'bg-white/35' : 'bg-gray-300'}`} />)}
  </span>
);

export function WebsiteBeforeAfter() {
  return (
    <section data-theme="dark" className="relative overflow-hidden bg-midnight py-16 text-white sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-44 bottom-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl" />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <SectionHeader eyebrow="See the Difference" title="A basic template vs. a website made for you." dark />
        <FadeUp y={36}>
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="min-h-[380px] overflow-hidden rounded-[28px] ring-1 ring-white/15">
              <div className="flex h-full w-full flex-col bg-[#E8E8E6] p-4 text-gray-500 sm:p-7">
                <div className="mb-4 flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-gray-300">
                  <BrowserDots />
                  <span className="rounded bg-gray-100 px-3 py-1 font-mono text-[10px] text-gray-400">your-business.template-site.com</span>
                  <span className="rounded-full bg-gray-200 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">Basic Template</span>
                </div>
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <p className="font-serif text-2xl text-gray-500 sm:text-4xl">Welcome to Our Website</p>
                  <p className="mt-3 max-w-sm text-xs leading-relaxed text-gray-400 sm:text-sm">Lorem ipsum dolor sit amet. Same layout, same words and same grey boxes as thousands of other businesses.</p>
                  <div className="mt-5 grid w-full max-w-md grid-cols-3 gap-2">
                    {['bg-gray-300/80','bg-gray-300/60','bg-gray-300/80'].map((c,i) => <div key={i} className={`h-16 rounded sm:h-20 ${c}`} />)}
                  </div>
                  <span className="mt-5 rounded border border-gray-400 px-4 py-1.5 text-xs text-gray-500">Click Here</span>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Looks like everyone else · Hard to trust · Easy to forget</p>
                </div>
              </div>
            </div>
            <div className="min-h-[380px] overflow-hidden rounded-[28px] shadow-[0_30px_70px_-30px_rgba(20,108,126,0.8)] ring-1 ring-teal/50">
              <div className="relative flex h-full w-full flex-col overflow-hidden bg-[linear-gradient(145deg,#0E2238_0%,#146C7E_55%,#1B9AAA_100%)] p-4 text-white sm:p-7">
                <img src={customImg} alt="" aria-hidden="true" loading="eager" decoding="async" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40" />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(10,26,44,0.94)_0%,rgba(14,34,56,0.78)_55%,rgba(20,108,126,0.35)_100%)]" />
                <div className="relative mb-4 flex items-center justify-between rounded-lg bg-white/10 px-3 py-2 ring-1 ring-white/25 backdrop-blur-md">
                  <BrowserDots dark />
                  <span className="rounded bg-white/15 px-3 py-1 font-mono text-[10px] text-white">yourbusiness.com</span>
                  <span className="rounded-full bg-[linear-gradient(90deg,#F5B301,#FF7A59)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Made for You</span>
                </div>
                <div className="relative flex flex-1 flex-col justify-center">
                  <span className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8FD8E2]">Your brand · Your story · Your customers</span>
                  <p className="max-w-xl font-display text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">A website people remember, trust and act on.</p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">Clear words, beautiful design and one easy next step — made only for your business.</p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <span className="rounded-full bg-white px-5 py-2.5 text-xs font-bold text-navy">Get a Free Quote</span>
                    <span className="rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-md">WhatsApp Us</span>
                  </div>
                  <div aria-hidden="true" className="mt-6 grid grid-cols-3 gap-2.5">
                    <span className="overflow-hidden rounded-xl ring-1 ring-white/40"><img src={tabletImg} alt="" loading="lazy" decoding="async" className="h-16 w-full object-cover sm:h-20" /></span>
                    <span className="flex h-16 flex-col justify-center rounded-xl bg-[linear-gradient(135deg,#FF7A59,#F5B301)] p-3 sm:h-20"><b className="font-display text-sm leading-tight">Your Colours</b><i className="text-[10px] not-italic opacity-90">Your brand, everywhere</i></span>
                    <span className="flex h-16 flex-col justify-center rounded-xl bg-white p-3 text-navy sm:h-20"><b className="font-display text-sm leading-tight">Easy Enquiry</b><i className="text-[10px] not-italic text-teal">One tap to contact</i></span>
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#A9E6EE]">Fast on phones · Clear prices · Easy to contact</p>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
        <p className="mt-5 text-center font-body text-sm text-steel">Left: a dull basic template anyone can copy. Right: a premium website made only for your business.</p>
      </div>
    </section>
  );
}
