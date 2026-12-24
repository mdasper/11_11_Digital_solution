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

const SectionFallback = ({ minHeight = 'min-h-[320px]' }) => (
  <div className={`${minHeight} w-full bg-surface`} aria-hidden="true" />
);

const Home = () => {
  return (
    <>
      <Helmet>
        <title>11 11 Digital Solutions | Websites, Marketing and Reels</title>
        <meta
          name="description"
          content="11 11 Digital Solutions builds custom websites, targeted digital marketing, and short-form reels for growing businesses."
        />
      </Helmet>

      <div className="relative">
        {/* 02 Hero Section (Eager) */}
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
