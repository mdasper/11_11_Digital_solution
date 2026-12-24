import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PRICING_PACKAGES } from '@/data/packages';

export function WebsitePackages() {
  const webPackages = PRICING_PACKAGES.websites || [];

  return (
    <section data-theme="light" className="py-16 sm:py-24 bg-cloud">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal block mb-3">
            Packages
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            Transparent website pricing.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {webPackages.map((pkg) => (
            <article
              key={pkg.id}
              className={`rounded-3xl border p-7 sm:p-8 flex flex-col justify-between gap-6 ${
                pkg.isPopular
                  ? 'bg-navy text-white border-navy shadow-xl'
                  : 'bg-white text-navy border-navy/10 shadow-sm'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-2xl font-bold">{pkg.name}</h3>
                  {pkg.isPopular && (
                    <span className="rounded-full bg-teal px-3 py-1 text-xs font-semibold text-white">
                      Popular
                    </span>
                  )}
                </div>

                <div className="font-heading text-3xl font-extrabold">
                  ₹{pkg.priceINR.toLocaleString('en-IN')}
                </div>

                <p className={`font-body text-sm ${pkg.isPopular ? 'text-steel' : 'text-navy/75'}`}>
                  {pkg.tagline}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm font-body">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.isPopular ? 'text-steel' : 'text-teal'
                        }`}
                      />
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
  );
}
