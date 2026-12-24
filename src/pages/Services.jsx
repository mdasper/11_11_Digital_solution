import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { FAQS } from '@/data/faqs';
import { PageHero } from '@/components/layout/PageHero';
import { Accordion } from '@/components/ui/Accordion';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';

const Services = () => {
  const [activeId, setActiveId] = useState(SERVICES[0]?.id || 'websites');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-service-section');
            if (id) setActiveId(id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    const sections = document.querySelectorAll('[data-service-section]');
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToService = (id) => {
    const el = document.getElementById(`service-${id}`);
    if (!el) return;
    if (window.lenis && typeof window.lenis.scrollTo === 'function') {
      window.lenis.scrollTo(el, { offset: -120 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Helmet>
        <title>Services | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Website development, digital marketing, reels production, and video editing tailored for growing businesses."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services' },
        ]}
        eyebrow="Our Services"
        title="Four disciplines built to work together."
        intro="From custom websites to targeted campaigns, reels production, and post-production—everything is planned and delivered by one team."
        shape="ribbon"
      />

      {/* Sticky Tab Row */}
      <div className="sticky top-16 sm:top-20 z-30 bg-surface/95 backdrop-blur-md border-y border-navy/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {SERVICES.map((service) => {
            const isActive = activeId === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                className={`shrink-0 min-h-[40px] rounded-full px-4 py-1.5 font-body text-xs sm:text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-navy text-white'
                    : 'bg-cloud text-navy/80 hover:bg-steel/30'
                }`}
              >
                {service.number} · {service.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternating Service Blocks */}
      <div className="bg-surface divide-y divide-navy/10">
        {SERVICES.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={`service-${service.id}`}
              data-service-section={service.id}
              data-theme="light"
              className="py-16 sm:py-24"
            >
              <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Image */}
                  <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-navy/10 bg-cloud shadow-md">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-7 space-y-6 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-teal">
                        {service.number}
                      </span>
                      <span className="h-px w-8 bg-navy/20" />
                      <span className="font-body text-xs font-semibold uppercase tracking-widest text-navy/70">
                        {service.tagline}
                      </span>
                    </div>

                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight">
                      {service.title}
                    </h2>

                    <p className="font-body text-base sm:text-lg text-navy/80 leading-relaxed">
                      {service.fullDescription}
                    </p>

                    {/* Deliverables */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.deliverables.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-sm font-body text-navy/85">
                          <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* 4-Step Workflow */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {service.process.map((step) => (
                        <div
                          key={step.step}
                          className="rounded-2xl bg-cloud border border-steel/40 p-3.5"
                        >
                          <span className="font-mono text-[11px] font-bold text-teal block mb-1">
                            {step.step}
                          </span>
                          <div className="font-heading text-sm font-bold text-navy">
                            {step.title}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        to={service.href}
                        className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-5 py-2.5 font-body text-sm font-semibold hover:bg-midnight transition-colors"
                      >
                        Explore {service.title}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 rounded-full border border-navy/20 px-5 py-2.5 font-body text-sm font-semibold text-navy hover:bg-cloud transition-colors"
                      >
                        Start a Project
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* FAQs */}
      <section data-theme="light" className="py-16 sm:py-24 bg-cloud border-t border-navy/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion items={FAQS} />
        </div>
      </section>

      <FreeAuditCTA />
    </>
  );
};

export default Services;
