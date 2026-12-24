import React, { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { MARKETING_DATA } from '@/data/marketing';
import { PRICING_PACKAGES } from '@/data/packages';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const Marketing = () => {
  const flowRef = useRef(null);
  const dotRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const marketingPackages = PRICING_PACKAGES.marketing || [];

  useEffect(() => {
    if (reducedMotion || !flowRef.current || !dotRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        dotRef.current,
        { left: '5%' },
        {
          left: '95%',
          ease: 'none',
          scrollTrigger: {
            trigger: flowRef.current,
            start: 'top 75%',
            end: 'bottom 45%',
            scrub: 0.5,
          },
        }
      );
    }, flowRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <>
      <Helmet>
        <title>Digital Marketing | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Meta and Google ad campaigns paired with focused landing pages."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Digital Marketing' },
        ]}
        eyebrow={MARKETING_DATA.hero.eyebrow}
        title={MARKETING_DATA.hero.title}
        intro={MARKETING_DATA.hero.intro}
        shape="ribbon"
      />

      {/* Campaign Flow */}
      <section ref={flowRef} data-theme="light" className="py-16 sm:py-24 bg-surface border-b border-navy/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal block mb-3">
              Campaign Flow
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              From audience to enquiry.
            </h2>
          </div>

          <div className="relative">
            {/* Travelling dot track (desktop) */}
            <div className="hidden md:block relative h-1 bg-steel/40 rounded-full mb-8">
              <div
                ref={dotRef}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-teal shadow-md"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {MARKETING_DATA.flow.map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-navy/10 bg-cloud p-6 space-y-2"
                >
                  <span className="font-mono text-xs font-bold text-teal block">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-navy">
                    {item.label}
                  </h3>
                  <p className="font-body text-sm text-navy/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section data-theme="light" className="py-16 sm:py-24 bg-cloud">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight mb-10">
            Marketing Packages
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketingPackages.map((pkg) => (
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

export default Marketing;
