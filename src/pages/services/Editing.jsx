import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { MoveHorizontal, ArrowUpRight } from 'lucide-react';
import { EDITING_DATA } from '@/data/editing';
import { SERVICES } from '@/data/services';
import { FAQS } from '@/data/faqs';
import editingHeroCameraImg from '@/assets/unique/v19-edit-hero.jpg';
import editingOnsetImg from '@/assets/unique/c-editing-onset.jpg';
import editingGradedFrameImg from '@/assets/unique/v19-edit-grade.jpg';
import editingFrameDecorImg from '@/assets/unique/v19-edit-grade.jpg';
import editingCtaClapperImg from '@/assets/unique/c-editing-footage-bg.jpg';
import editingFilmingImg from '@/assets/unique/c-editing-filming.jpg';
import editingFootageBgImg from '@/assets/unique/v19-edit-timeline.jpg';
import editingDeskImg from '@/assets/unique/c-editing-desk.jpg';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { FadeUp } from '@/components/motion/FadeUp';
import { Magnetic } from '@/components/motion/Magnetic';
import {
  DeliverablesBento,
  FaqAccordion,
  ProcessSteps,
  SectionHeader,
} from '@/components/services/ServiceDetailSections';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import ctaImg1 from '@/assets/unique/v19-edit-cta.jpg';
import ctaImg2 from '@/assets/unique/d-cta-editing-2.jpg';
import ctaImg3 from '@/assets/unique/d-cta-editing-3.jpg';

const Editing = () => {
  const [gradePos, setGradePos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const timelineRef = useRef(null);
  const playheadRef = useRef(null);
  const gradeRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const service = SERVICES.find((s) => s.id === 'editing');
  const faqs = FAQS.filter((f) => ['faq-8', 'faq-6', 'faq-2', 'faq-5'].includes(f.id));

  useEffect(() => {
    if (reducedMotion || !timelineRef.current || !playheadRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        playheadRef.current,
        { left: '6%' },
        {
          left: '92%',
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 45%',
            scrub: 0.5,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const updateGrade = (clientX) => {
    const rect = gradeRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setGradePos(Math.round((x / rect.width) * 100));
  };

  return (
    <>
      <Helmet>
        <title>Video Editing, Finished Beautifully | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Send us your raw footage. We return a finished film with rich colour, clean cuts and clear sound."
        />
      </Helmet>

      <PageHero compact
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Video Editing' },
        ]}
        eyebrow={EDITING_DATA.hero.eyebrow}
        title={EDITING_DATA.hero.title}
        intro={EDITING_DATA.hero.intro}
        shape="ribbon"
        image={editingHeroCameraImg}
        imageAlt="Video editor working on a timeline with colour tools"
        imageCaption="Colour · Sound · Story"
      />

      {/* Colour grade comparison */}
      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 top-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl"
        />
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <SectionHeader eyebrow="See the Difference" title="Flat footage in. Rich film out." dark />

          <FadeUp y={36}>
            <div
              ref={gradeRef}
              role="slider"
              tabIndex={0}
              aria-label="Drag to compare the same footage before and after colour grading"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={gradePos}
              aria-valuetext={`${gradePos}%`}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') setGradePos((p) => Math.max(0, p - 5));
                if (e.key === 'ArrowRight') setGradePos((p) => Math.min(100, p + 5));
                if (e.key === 'Home') setGradePos(0);
                if (e.key === 'End') setGradePos(100);
              }}
              onPointerDown={(e) => {
                setDragging(true);
                e.currentTarget.setPointerCapture?.(e.pointerId);
                updateGrade(e.clientX);
              }}
              onPointerMove={(e) => {
                if (dragging) updateGrade(e.clientX);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              className={`group relative aspect-[16/9] touch-pan-y select-none overflow-hidden rounded-[32px] border border-steel/25 bg-navy shadow-[0_44px_92px_-40px_rgba(0,0,0,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight ${
                dragging ? 'cursor-grabbing' : 'cursor-ew-resize'
              }`}
            >
              <img
                src={editingGradedFrameImg}
                alt="Same footage after colour grading — rich and vibrant"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Clip (not width) so the LOG layer never squishes while dragging. */}
              <div
                style={{ clipPath: `inset(0 ${100 - gradePos}% 0 0)` }}
                className="absolute inset-0"
                aria-hidden="true"
              >
                <img
                  src={editingFrameDecorImg}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover brightness-110 contrast-[0.72] saturate-[0.18]"
                />
              </div>

              <span className="absolute left-5 top-5 rounded-full bg-midnight/65 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white ring-1 ring-white/25 backdrop-blur-md">
                Before · Dull
              </span>
              <span className="absolute right-5 top-5 rounded-full bg-teal/80 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white ring-1 ring-white/25 backdrop-blur-md">
                After · Rich
              </span>

              <div
                style={{ left: `${gradePos}%` }}
                className="pointer-events-none absolute inset-y-0 z-10 -translate-x-1/2"
                aria-hidden="true"
              >
                <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_18px_rgba(14,34,56,0.6)]" />
                <span
                  className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] text-white ring-4 ring-white/85 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    dragging
                      ? 'scale-110 shadow-[0_18px_40px_-12px_rgba(14,34,56,0.7)]'
                      : 'shadow-[0_14px_32px_-12px_rgba(14,34,56,0.65)] group-hover:scale-105'
                  }`}
                >
                  <MoveHorizontal className="h-5 w-5" />
                </span>
              </div>
            </div>
          </FadeUp>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              { src: editingOnsetImg, alt: 'Cinema camera capturing footage for the edit', label: 'On Set' },
              { src: editingFilmingImg, alt: 'Production crew filming footage for post-production', label: 'Filming' },
            ].map((frame) => (
              <FadeUp key={frame.label} y={24}>
                <div className="group relative aspect-[16/9] overflow-hidden rounded-[28px] border border-steel/25 bg-navy shadow-[0_32px_70px_-34px_rgba(0,0,0,0.8)]">
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(14,34,56,0.72)_100%)]"
                  />
                  <span className="absolute bottom-5 left-5 rounded-full bg-white/15 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-white ring-1 ring-white/30 backdrop-blur-md">
                    {frame.label}
                  </span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <DeliverablesBento
        items={service?.deliverables || []}
        eyebrow="What You Get"
        title="All of this comes with your edit."
        image={editingDeskImg}
        imageAlt="Post-production desk where edits are refined"
      />

      {/* Scroll-driven timeline */}
      <section
        ref={timelineRef}
        data-theme="dark"
        className="relative overflow-hidden bg-midnight py-16 text-white sm:py-24"
      >
        <img
          src={editingFootageBgImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,25,42,0.90)_0%,rgba(14,34,56,0.78)_55%,rgba(10,25,42,0.92)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-44 top-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl"
        />
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <SectionHeader eyebrow="What We Fix" title="We make your video easy to watch." dark />
          <p className="-mt-6 mb-10 max-w-2xl font-body text-base leading-relaxed text-steel sm:-mt-8">You send the raw video. We remove the boring parts, fix the colour and sound, add clear words on screen, and give it back ready to post.</p>

          <FadeUp y={32}>
            <div className="relative space-y-5 overflow-hidden rounded-[32px] border border-steel/25 bg-navy/70 p-6 shadow-[0_44px_100px_-44px_rgba(0,0,0,0.9)] sm:p-8">
              {/* Time ruler */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 font-body text-sm font-semibold text-steel">
                <span>Your raw video</span>
                <span aria-hidden="true" className="text-teal">→ we edit →</span>
                <span className="text-white">Finished video, ready to post</span>
              </div>

              {/* Playhead */}
              <div
                ref={playheadRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 top-4 z-10 w-[2px] bg-white shadow-[0_0_16px_rgba(255,255,255,0.75)]"
                style={{ left: '6%' }}
              >
                <div className="absolute -left-[5px] top-0 h-3 w-3 rounded-[4px] bg-white shadow-[0_6px_16px_rgba(0,0,0,0.5)]" />
              </div>

              {EDITING_DATA.timelineTracks.map((track) => (
                <div key={track.label} className="relative space-y-2.5">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-steel/90">
                    {track.label}
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {track.clips.map((clip, clipIdx) => (
                      <div
                        key={clip}
                        className={`truncate rounded-xl border px-3.5 py-3 font-body text-xs font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-steel/60 motion-reduce:transform-none motion-reduce:transition-none ${
                          clipIdx % 2 === 0
                            ? 'border-steel/25 bg-teal/35'
                            : 'border-steel/20 bg-steel/15'
                        }`}
                        title={clip}
                      >
                        {clip}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Quote CTA */}
          <FadeUp delay={0.08} className="mt-10">
            <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[32px] border border-steel/25 bg-[linear-gradient(140deg,rgba(29,53,80,0.85),rgba(14,34,56,0.9))] p-8 sm:flex-row sm:items-center sm:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-teal/30 blur-3xl"
              />
              <div className="relative">
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-white">
                  Need something custom?
                </h3>
                <p className="mt-2 max-w-md font-body text-sm leading-relaxed text-steel/90">
                  Tell us how much footage you have and when you need it. We will give you a clear price.
                </p>
              </div>
              <Magnetic className="relative shrink-0">
                <Link
                  to="/contact"
                  className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 py-3 font-body text-sm font-semibold text-navy shadow-[0_18px_40px_-16px_rgba(255,255,255,0.5)] transition-colors duration-300 hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight active:scale-[0.98] motion-reduce:transition-none"
                >
                  Get My Price
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                </Link>
              </Magnetic>
            </div>
          </FadeUp>
        </div>
      </section>

      <ProcessSteps
        steps={service?.process || []}
        eyebrow="How We Work"
        title={service?.tagline || 'Your footage, finished beautifully'}
        image={editingCtaClapperImg}
      />

      <FaqAccordion items={faqs} eyebrow="Good to Know" title="Questions? Answered." dark />

      <FreeAuditCTA images={[ctaImg1, ctaImg2, ctaImg3]} eyebrow="Send Footage, Get A Film" headline={<>Your footage, <span className="text-teal">finished beautifully.</span></>} copy="Send us your raw clips and get back a polished video with clean cuts, captions and sound." />
    </>
  );
};

export default Editing;
