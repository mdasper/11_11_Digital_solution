import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { FAQS } from '@/data/faqs';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup';
import { Magnetic } from '@/components/motion/Magnetic';
import { TiltCard } from '@/components/motion/TiltCard';
import { FaqAccordion } from '@/components/services/ServiceDetailSections';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import servicesTeamImg from '@/assets/unique/c-services-team.jpg';
import servicesWebsitesHeroImg from '@/assets/unique/c-services-websites-hero.jpg';
import servicesWebsitesCodeImg from '@/assets/unique/c-services-websites-code.jpg';
import servicesWebsitesDeskImg from '@/assets/unique/c-services-websites-desk.jpg';
import servicesMarketingHeroImg from '@/assets/unique/c-services-marketing-hero.jpg';
import servicesMarketingAnalyticsImg from '@/assets/unique/c-services-marketing-analytics.jpg';
import servicesMarketingConsultantImg from '@/assets/unique/c-services-marketing-consultant.jpg';
import servicesReelsHeroImg from '@/assets/unique/c-services-reels-hero.jpg';
import servicesEditingFootageImg from '@/assets/unique/c-services-editing-footage.jpg';
import servicesReelsPodcastImg from '@/assets/unique/c-services-reels-podcast.jpg';
import servicesReelsClapperImg from '@/assets/unique/c-services-reels-clapper.jpg';
import servicesEditingClapperImg from '@/assets/unique/c-services-editing-clapper.jpg';
import servicesEditingHeroImg from '@/assets/unique/c-services-editing-hero.jpg';
import ctaImg1 from '@/assets/unique/d-cta-services-1.jpg';
import ctaImg2 from '@/assets/unique/d-cta-services-2.jpg';
import ctaImg3 from '@/assets/unique/d-cta-services-3.jpg';

/* Real photography per discipline (hero header + supporting duo).
   The original craft artwork stays as the second supporting frame. */
const SERVICE_IMAGERY = {
  websites: {
    hero: servicesWebsitesHeroImg,
    heroAlt: 'Designer sketching website wireframes at a desk',
    duo: [
      { src: servicesWebsitesCodeImg, alt: 'Developer writing website code on a laptop' },
      { src: servicesWebsitesDeskImg, alt: 'Designer workspace with colour swatches and sketches' },
    ],
  },
  marketing: {
    hero: servicesMarketingHeroImg,
    heroAlt: 'Marketer planning a digital campaign on a laptop',
    duo: [
      { src: servicesMarketingAnalyticsImg, alt: 'Campaign analytics and growth charts on screen' },
      { src: servicesMarketingConsultantImg, alt: 'Consultant reviewing campaign results on a laptop' },
    ],
  },
  reels: {
    hero: servicesReelsHeroImg,
    heroAlt: 'Smartphone on a tripod recording a vertical reel',
    duo: [
      { src: servicesReelsPodcastImg, alt: 'Creator filming a reel on a smartphone with a ring light' },
      { src: servicesReelsClapperImg, alt: 'Hands filming vertical video on a smartphone' },
    ],
  },
  editing: {
    hero: servicesEditingHeroImg,
    heroAlt: 'Video editor working on a timeline and colour grading monitors',
    duo: [
      { src: servicesEditingClapperImg, alt: 'Editor at a dual-monitor video editing workstation' },
      { src: servicesEditingFootageImg, alt: 'Close-up of a video editing timeline and audio waveform' },
    ],
  },
};

const Services = () => {
  const [activeId, setActiveId] = useState(SERVICES[0]?.id || 'websites');
  const reduced = useReducedMotion();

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
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Helmet>
        <title>Our Services | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Websites, digital marketing, reels and video editing, all from one team, made simple for growing businesses."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services' },
        ]}
        eyebrow="What We Do"
        title="Four services. One team. Zero confusion."
        intro="Your website, your ads, your reels and your videos, planned together and made by one team, so everything looks and sounds like you."
        shape="ribbon"
        image={servicesTeamImg}
        imageAlt="The 11 11 Digital Solutions team collaborating around a table"
        imageCaption="One team · Four services"
      />

      {/* Sticky tab row */}
      <div className="sticky top-[4.75rem] z-30 border-y border-navy/10 bg-surface/90 shadow-[0_18px_40px_-30px_rgba(14,34,56,0.55)] backdrop-blur-xl sm:top-[5.5rem]">
        <div className="flex w-full items-center gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4.5rem)] py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SERVICES.map((service) => {
            const isActive = activeId === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative min-h-[44px] shrink-0 rounded-full px-4 py-2 font-body text-xs font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 sm:text-sm ${
                  isActive ? 'text-white' : 'bg-cloud text-navy/80 hover:bg-steel/30 hover:text-navy'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="servicesTabPill"
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] shadow-[0_14px_30px_-14px_rgba(29,53,80,0.85)]"
                  />
                )}
                <span className="relative z-10">
                  <span className={isActive ? 'text-steel' : 'text-teal'}>{service.number}</span>
                  {' · '}
                  {service.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Alternating service blocks */}
      <div>
        {SERVICES.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          const isDark = idx % 2 === 0;
          const imagery = SERVICE_IMAGERY[service.id];
          return (
            <section
              key={service.id}
              id={`service-${service.id}`}
              data-service-section={service.id}
              data-theme={isDark ? 'dark' : 'light'}
              className={`relative scroll-mt-36 overflow-hidden py-16 sm:py-24 ${
                isDark ? 'bg-midnight text-white' : 'bg-cloud/60 text-navy'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-8 select-none font-display text-[10rem] font-extrabold leading-none tracking-tighter ${isDark ? 'text-white/[0.05]' : 'text-navy/[0.045]'} ${
                  isReversed ? 'left-2' : 'right-2'
                }`}
              >
                {service.number}
              </span>
              <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <FadeUp className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                    <TiltCard maxTilt={4}>
                      <Link
                        to={service.href}
                        aria-label={`Explore ${service.title}`}
                        className={`group relative block aspect-[16/11] overflow-hidden rounded-[32px] border bg-midnight shadow-[0_40px_80px_-38px_rgba(14,34,56,0.7)] ring-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 lg:aspect-[10/9] ${isDark ? 'border-steel/25 ring-white/10 focus-visible:ring-offset-midnight' : 'border-navy/10 ring-white/50'}`}
                      >
                        <img
                          src={imagery?.hero || service.image}
                          alt={imagery?.heroAlt || service.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] motion-reduce:transform-none motion-reduce:transition-none"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(14,34,56,0.78)_100%)] opacity-90 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
                        />
                        <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.18em] text-white ring-1 ring-white/30 backdrop-blur-md">
                          {service.number}
                        </span>
                        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-white">
                          <span>
                            <span className="block font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-steel">
                              {service.tagline}
                            </span>
                            <span className="mt-1 block font-display text-2xl font-bold tracking-[-0.02em]">
                              {service.title}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-navy transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:bg-teal group-hover:text-white motion-reduce:transform-none motion-reduce:transition-none"
                          >
                            <ArrowUpRight className="h-5 w-5" />
                          </span>
                        </span>
                      </Link>
                    </TiltCard>

                    {imagery && (
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        {imagery.duo.map((frame) => (
                          <div
                            key={frame.alt}
                            className={`group relative aspect-[16/10] overflow-hidden rounded-[22px] border bg-midnight shadow-[0_24px_48px_-28px_rgba(14,34,56,0.65)] ${isDark ? 'border-steel/25' : 'border-navy/10'}`}
                          >
                            <img
                              src={frame.src}
                              alt={frame.alt}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] motion-reduce:transform-none motion-reduce:transition-none"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(14,34,56,0.45)_100%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </FadeUp>

                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}>
                    <FadeUp>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`font-mono text-sm font-bold tracking-[0.18em] ${isDark ? 'text-steel' : 'text-teal'}`}>
                          {service.number}
                        </span>
                        <span className="h-px w-10 bg-[linear-gradient(90deg,#146C7E,#A9CBDD)]" aria-hidden="true" />
                        <span className={`font-body text-xs font-semibold uppercase tracking-[0.18em] ${isDark ? 'text-steel/90' : 'text-navy/70'}`}>
                          {service.tagline}
                        </span>
                      </div>
                      <LetterStream as="h2" className={`mt-4 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem] ${isDark ? 'text-white' : 'text-navy'}`}>
                        {service.title}
                      </LetterStream>
                      <p className={`mt-4 max-w-2xl font-body text-base leading-relaxed sm:text-lg ${isDark ? 'text-steel/95' : 'text-navy/80'}`}>
                        {service.fullDescription}
                      </p>
                    </FadeUp>

                    <StaggerGroup className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <StaggerItem key={item} className="h-full">
                          <div className={`group flex h-full items-start gap-2.5 rounded-2xl border px-4 py-3 font-body text-sm font-medium shadow-[0_10px_28px_-22px_rgba(14,34,56,0.5)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-teal/40 motion-reduce:transform-none motion-reduce:transition-none ${isDark ? 'border-steel/20 bg-navy/60 text-white/90 hover:bg-navy/80' : 'border-navy/[0.08] bg-white/80 text-navy/90'}`}>
                            <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none ${isDark ? 'text-steel' : 'text-teal'}`} aria-hidden="true" />
                            <span>{item}</span>
                          </div>
                        </StaggerItem>
                      ))}
                    </StaggerGroup>

                    <StaggerGroup className="relative mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {service.process.map((step) => (
                        <StaggerItem key={step.step} className="h-full">
                          <div className={`group h-full rounded-[20px] border p-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_20px_40px_-26px_rgba(29,53,80,0.6)] motion-reduce:transform-none motion-reduce:transition-none ${isDark ? 'border-steel/20 bg-navy/60 hover:bg-navy/80' : 'border-steel/40 bg-cloud/80 hover:bg-white'}`}>
                            <span className={`mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[11px] font-bold shadow-[0_8px_18px_-10px_rgba(29,53,80,0.6)] transition-all duration-300 group-hover:bg-[linear-gradient(135deg,#146C7E,#1D3550)] group-hover:text-white motion-reduce:transition-none ${isDark ? 'bg-white/10 text-steel ring-1 ring-steel/25' : 'bg-white text-teal'}`}>
                              {step.step}
                            </span>
                            <div className={`font-display text-sm font-bold tracking-[-0.01em] ${isDark ? 'text-white' : 'text-navy'}`}>
                              {step.title}
                            </div>
                          </div>
                        </StaggerItem>
                      ))}
                    </StaggerGroup>

                    <FadeUp delay={0.08} className="mt-8 flex flex-wrap items-center gap-3">
                      <Magnetic>
                        <Link
                          to={service.href}
                          className={`group inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 font-body text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none ${isDark ? 'bg-white text-navy shadow-[0_18px_40px_-18px_rgba(255,255,255,0.5)] hover:bg-cloud focus-visible:ring-offset-midnight' : 'bg-[linear-gradient(135deg,#146C7E,#1D3550)] text-white shadow-[0_18px_40px_-18px_rgba(29,53,80,0.9)] hover:shadow-[0_24px_48px_-18px_rgba(29,53,80,0.95)]'}`}
                        >
                          Explore {service.title}
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                        </Link>
                      </Magnetic>
                      <Magnetic>
                        <Link
                          to="/contact"
                          className={`group inline-flex min-h-[48px] items-center gap-2 rounded-full border px-6 py-3 font-body text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none ${isDark ? 'border-steel/35 bg-white/[0.06] text-white hover:border-steel/60 hover:bg-white/10 focus-visible:ring-offset-midnight' : 'border-navy/20 bg-white/80 text-navy hover:border-teal/60 hover:bg-cloud'}`}
                        >
                          Start Your Project
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                        </Link>
                      </Magnetic>
                    </FadeUp>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <FaqAccordion items={FAQS} eyebrow="Good to Know" title="Questions? Answered." dark />

      <FreeAuditCTA images={[ctaImg1, ctaImg2, ctaImg3]} eyebrow="One Team, Four Services" headline={<>Pick a service. <span className="text-teal">We will connect the rest.</span></>} copy="Start with a website, ads, reels or editing — one team keeps your brand looking the same everywhere." />
    </>
  );
};

export default Services;
