import React, { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '@/components/home/HeroSection';

const DualMarquee = lazy(() => import('@/components/motion/DualMarquee'));
const ManifestoSection = lazy(() => import('@/components/motion/ManifestoSection'));
const ServicesBento = lazy(() => import('@/components/motion/ServicesBento'));
const IdeaToOnlineStory = lazy(() => import('@/components/home/IdeaToOnlineStory'));
const SelectedWorkSection = lazy(() => import('@/components/home/SelectedWorkSection'));
const StatsBand = lazy(() => import('@/components/motion/StatsBand'));
const WhyUsSection = lazy(() => import('@/components/motion/WhyUsSection'));
const ProcessSection = lazy(() => import('@/components/motion/ProcessSection'));
const TestimonialsCarousel = lazy(() => import('@/components/motion/TestimonialsCarousel'));
const FreeAuditCTA = lazy(() => import('@/components/motion/FreeAuditCTA'));

/* Reserved-height placeholder with a soft brand shimmer while a section loads. */
const SectionFallback = ({ minHeight = 'min-h-[320px]' }) => (
  <div
    className={`${minHeight} relative w-full overflow-hidden bg-gradient-to-b from-cloud to-white`}
    aria-hidden="true"
  >
    <div className="absolute inset-0 animate-pulse bg-[radial-gradient(ellipse_55%_60%_at_50%_40%,rgba(159,179,200,0.35),transparent_70%)]" />
  </div>
);

const Home = () => {
  return (
    <>
      <Helmet>
        <title>11 11 Digital Solutions | Websites, Ads and Videos That Grow Your Business</title>
        <meta
          name="description"
          content="We build websites that bring you customers, run ads that reach the right people, and make short videos people actually watch."
        />
      </Helmet>

      <div className="relative overflow-x-clip">
        {/* Hero (eager) */}
        <section id="section-hero">
          <HeroSection />
        </section>

        {/* Below-the-fold sections lazy-loaded with reserved height */}
        <Suspense fallback={<SectionFallback minHeight="min-h-[160px]" />}>
          <DualMarquee />
        </Suspense>

        <section id="section-manifesto">
          <Suspense fallback={<SectionFallback minHeight="min-h-[320px]" />}>
            <ManifestoSection />
          </Suspense>
        </section>

        <section id="section-services">
          <Suspense fallback={<SectionFallback minHeight="min-h-[600px]" />}>
            <ServicesBento />
          </Suspense>
        </section>

        <Suspense fallback={<SectionFallback minHeight="min-h-[500px]" />}>
          <IdeaToOnlineStory />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="min-h-[500px]" />}>
          <SelectedWorkSection />
        </Suspense>

        <section id="section-stats">
          <Suspense fallback={<SectionFallback minHeight="min-h-[320px]" />}>
            <StatsBand />
          </Suspense>
        </section>

        <section id="section-why">
          <Suspense fallback={<SectionFallback minHeight="min-h-[420px]" />}>
            <WhyUsSection />
          </Suspense>
        </section>

        <section id="section-process">
          <Suspense fallback={<SectionFallback minHeight="min-h-[420px]" />}>
            <ProcessSection />
          </Suspense>
        </section>

        <section id="section-testimonials">
          <Suspense fallback={<SectionFallback minHeight="min-h-[360px]" />}>
            <TestimonialsCarousel />
          </Suspense>
        </section>

        <Suspense fallback={<SectionFallback minHeight="min-h-[320px]" />}>
          <FreeAuditCTA />
        </Suspense>
      </div>
    </>
  );
};

export default Home;
