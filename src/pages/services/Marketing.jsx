import React, { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { MARKETING_DATA } from '@/data/marketing';
import { SERVICES } from '@/data/services';
import { PRICING_PACKAGES } from '@/data/packages';
import { FAQS } from '@/data/faqs';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup';
import {
  DeliverablesBento,
  FaqAccordion,
  PackageCards,
  ProcessSteps,
  SectionHeader,
} from '@/components/services/ServiceDetailSections';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import marketingFlowCampaignImg from '@/assets/unique/c-marketing-flow-campaign.jpg';
import marketingHeroImg from '@/assets/unique/c-marketing-hero.jpg';
import marketingFlowAnalyticsImg from '@/assets/unique/c-marketing-flow-analytics.jpg';
import marketingAnalyticsImg from '@/assets/unique/c-marketing-analytics.jpg';
import marketingFlowConsultantImg from '@/assets/unique/c-marketing-flow-consultant.jpg';
import marketingCtaConsultantImg from '@/assets/unique/c-marketing-cta-consultant.jpg';
import marketingFlowHandshakeImg from '@/assets/unique/c-marketing-flow-handshake.jpg';
import ctaImg1 from '@/assets/unique/d-cta-marketing-1.jpg';
import ctaImg2 from '@/assets/unique/d-cta-marketing-2.jpg';
import ctaImg3 from '@/assets/unique/d-cta-marketing-3.jpg';

/* Photographic header per campaign-flow step, in flow order. */
const FLOW_IMAGERY = [
  { src: marketingFlowAnalyticsImg, alt: 'Audience research and campaign analytics on screen' },
  { src: marketingFlowCampaignImg, alt: 'Marketer setting up a digital ad campaign' },
  { src: marketingFlowConsultantImg, alt: 'Consultant optimising campaign performance on a laptop' },
  { src: marketingFlowHandshakeImg, alt: 'Handshake closing a new client enquiry' },
];

const Marketing = () => {
  const flowRef = useRef(null);
  const dotRef = useRef(null);
  const fillRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const service = SERVICES.find((s) => s.id === 'marketing');
  const faqs = FAQS.filter((f) => ['faq-7', 'faq-6', 'faq-2', 'faq-5'].includes(f.id));

  useEffect(() => {
    if (reducedMotion || !flowRef.current || !dotRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: flowRef.current,
          start: 'top 75%',
          end: 'bottom 45%',
          scrub: 0.5,
        },
      });
      tl.fromTo(dotRef.current, { left: '5%' }, { left: '95%', ease: 'none' }, 0);
      if (fillRef.current) {
        tl.fromTo(fillRef.current, { width: '5%' }, { width: '95%', ease: 'none' }, 0);
      }
    }, flowRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <>
      <Helmet>
        <title>Ads That Reach the Right People | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Facebook, Instagram and Google ads that bring real enquiries, not just clicks."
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
        image={marketingHeroImg}
        imageAlt="Marketer planning a digital campaign on a laptop"
        imageCaption="Facebook · Instagram · Google"
      />

      {/* Campaign flow */}
      <section
        ref={flowRef}
        data-theme="dark"
        className="relative overflow-hidden bg-midnight py-16 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 top-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl"
        />
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <SectionHeader eyebrow="How Ads Work" title="From seeing your ad to sending an enquiry." dark />

          <div className="relative">
            {/* Travelling dot + progress fill (desktop) */}
            <div className="relative mb-10 hidden h-1.5 rounded-full bg-white/15 md:block" aria-hidden="true">
              <div
                ref={fillRef}
                className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#1B9AAA,#A9CBDD)]"
                style={{ width: reducedMotion ? '100%' : '5%' }}
              />
              {!reducedMotion && (
                <div
                  ref={dotRef}
                  className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal shadow-[0_0_0_7px_rgba(27,154,170,0.2),0_12px_26px_-10px_rgba(29,53,80,0.8)] ring-2 ring-white"
                  style={{ left: '5%' }}
                />
              )}
            </div>

            <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:gap-5">
              {MARKETING_DATA.flow.map((item, idx) => (
                <StaggerItem key={item.step} className={`h-full ${idx % 2 === 1 ? 'md:mt-8' : ''}`}>
                  <article className="group relative h-full overflow-hidden rounded-[28px] border border-steel/20 bg-navy/60 p-6 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.7)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-steel/45 hover:bg-navy/80 hover:shadow-[0_34px_72px_-32px_rgba(0,0,0,0.8)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7">
                    {FLOW_IMAGERY[idx] && (
                      <span className="relative -mx-6 -mt-6 mb-6 block aspect-[16/9] overflow-hidden bg-midnight sm:-mx-7 sm:-mt-7">
                        <img
                          src={FLOW_IMAGERY[idx].src}
                          alt={FLOW_IMAGERY[idx].alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] motion-reduce:transform-none motion-reduce:transition-none"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(14,34,56,0.5)_100%)]"
                        />
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-3 -top-7 select-none font-display text-[5.5rem] font-extrabold leading-none text-white/[0.05] transition-colors duration-500 group-hover:text-steel/15 motion-reduce:transition-none"
                    >
                      {item.step}
                    </span>
                    <span className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 font-mono text-sm font-bold text-steel ring-1 ring-steel/25 shadow-[0_12px_28px_-14px_rgba(0,0,0,0.6)] transition-all duration-500 group-hover:bg-[linear-gradient(135deg,#146C7E,#1D3550)] group-hover:text-white motion-reduce:transition-none">
                      {item.step}
                    </span>
                    <h3 className="relative font-display text-xl font-bold tracking-[-0.02em] text-white">
                      {item.label}
                    </h3>
                    <p className="relative mt-2 font-body text-sm leading-relaxed text-steel/90">
                      {item.desc}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <DeliverablesBento
        items={service?.deliverables || []}
        eyebrow="What You Get"
        title="All of this comes with your ads."
        image={marketingAnalyticsImg}
        imageAlt="Real-time campaign analytics and ROI reporting"
      />

      <ProcessSteps
        steps={service?.process || []}
        eyebrow="How We Work"
        title={service?.tagline || 'Ads that reach the right people'}
        dark
        image={marketingCtaConsultantImg}
      />

      <PackageCards
        packages={PRICING_PACKAGES.marketing || []}
        eyebrow="Simple Pricing"
        title="Marketing plans and prices"
        popularLabel="Most Popular"
      />

      <FaqAccordion items={faqs} eyebrow="Good to Know" title="Questions? Answered." dark />

      <FreeAuditCTA images={[ctaImg1, ctaImg2, ctaImg3]} eyebrow="Reach The Right People" headline={<>Ads that find <span className="text-teal">your next customer.</span></>} copy="No wasted budget on the wrong audience. Tell us who you want to reach and we will plan the campaign." />
    </>
  );
};

export default Marketing;
