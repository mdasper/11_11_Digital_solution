import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, X } from 'lucide-react';
import { REELS_DATA } from '@/data/reels';
import { PRICING_PACKAGES } from '@/data/packages';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';

const Reels = () => {
  const [selectedSample, setSelectedSample] = useState(null);
  const reelsPackages = PRICING_PACKAGES.reels || [];

  return (
    <>
      <Helmet>
        <title>Reels Production | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Short-form 9:16 vertical reels production for brands."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Reels Production' },
        ]}
        eyebrow={REELS_DATA.hero.eyebrow}
        title={REELS_DATA.hero.title}
        intro={REELS_DATA.hero.intro}
        shape="orbit"
      />

      {/* Phone Frames Row */}
      <section data-theme="dark" className="py-16 sm:py-24 bg-midnight text-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-steel block mb-3">
              Vertical Formats
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
              Tap any frame to preview.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {REELS_DATA.samples.map((sample, idx) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => setSelectedSample(sample)}
                className={`group text-left rounded-[2rem] border border-steel/25 bg-navy/60 p-3 shadow-xl transition-transform duration-300 hover:-translate-y-2 ${
                  idx === 1 ? 'sm:translate-y-4' : ''
                }`}
              >
                <div className="aspect-[9/16] rounded-[1.5rem] overflow-hidden bg-midnight relative">
                  <img
                    src={sample.poster}
                    alt={sample.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-transparent flex flex-col justify-end p-5">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-steel">
                      {sample.format}
                    </span>
                    <span className="font-heading text-xl font-bold text-white">
                      {sample.title}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Enlarged Modal */}
      {selectedSample && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedSample.title}
          className="fixed inset-0 z-50 bg-midnight/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedSample(null)}
        >
          <div
            className="relative max-w-sm w-full rounded-[2rem] bg-navy border border-steel/30 p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSample(null)}
              aria-label="Close preview"
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-midnight/80 text-white flex items-center justify-center hover:bg-teal transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[9/16] rounded-[1.5rem] overflow-hidden bg-midnight">
              <img
                src={selectedSample.poster}
                alt={selectedSample.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-4 px-2">
              <div className="text-xs font-mono text-steel">{selectedSample.format}</div>
              <div className="font-heading text-xl font-bold text-white">{selectedSample.title}</div>
            </div>
          </div>
        </div>
      )}

      {/* Packages */}
      <section data-theme="light" className="py-16 sm:py-24 bg-cloud">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight mb-10">
            Reels Packages
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reelsPackages.map((pkg) => (
              <article
                key={pkg.id}
                className={`rounded-3xl border p-7 flex flex-col justify-between gap-6 ${
                  pkg.isPopular
                    ? 'bg-navy text-white border-navy shadow-xl'
                    : 'bg-white text-navy border-navy/10 shadow-sm'
                }`}
              >
                <div className="space-y-4">
                  <h3 className="font-heading text-2xl font-bold">{pkg.name}</h3>
                  <div className="font-heading text-3xl font-extrabold">
                    ₹{pkg.priceINR.toLocaleString('en-IN')}
                    {pkg.period ? <span className="text-sm font-normal opacity-75"> / {pkg.period}</span> : null}
                  </div>
                  <p className={`font-body text-sm ${pkg.isPopular ? 'text-steel' : 'text-navy/75'}`}>
                    {pkg.tagline}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm font-body">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.isPopular ? 'text-steel' : 'text-teal'}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/contact?package=${pkg.id}`}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-body text-sm font-semibold transition-colors ${
                    pkg.isPopular
                      ? 'bg-white text-navy hover:bg-cloud'
                      : 'bg-navy text-white hover:bg-midnight'
                  }`}
                >
                  {pkg.ctaText || `Choose ${pkg.name}`}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FreeAuditCTA />
    </>
  );
};

export default Reels;
