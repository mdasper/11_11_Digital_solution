import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { MoveHorizontal, ArrowUpRight } from 'lucide-react';
import { EDITING_DATA } from '@/data/editing';
import craftEditing from '@/assets/crafts/craft-editing.jpg';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const Editing = () => {
  const [gradePos, setGradePos] = useState(50);
  const timelineRef = useRef(null);
  const playheadRef = useRef(null);
  const reducedMotion = useReducedMotion();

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

  const handleMove = (clientX, rect) => {
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setGradePos(Math.round((x / rect.width) * 100));
  };

  return (
    <>
      <Helmet>
        <title>Video Editing | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="DaVinci Resolve colour grading, pacing, and sound design for brand films and commercials."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Video Editing' },
        ]}
        eyebrow={EDITING_DATA.hero.eyebrow}
        title={EDITING_DATA.hero.title}
        intro={EDITING_DATA.hero.intro}
        shape="ribbon"
      />

      {/* Colour Grade Slider */}
      <section data-theme="light" className="py-16 sm:py-24 bg-surface border-b border-navy/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal block mb-3">
              Colour Grading
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Raw LOG vs. final cinema grade.
            </h2>
          </div>

          <div
            role="slider"
            tabIndex={0}
            aria-label="Compare raw LOG footage and graded footage"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={gradePos}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setGradePos((p) => Math.max(0, p - 5));
              if (e.key === 'ArrowRight') setGradePos((p) => Math.min(100, p + 5));
            }}
            onMouseMove={(e) => {
              if (e.buttons !== 1) return;
              handleMove(e.clientX, e.currentTarget.getBoundingClientRect());
            }}
            onTouchMove={(e) => {
              if (!e.touches[0]) return;
              handleMove(e.touches[0].clientX, e.currentTarget.getBoundingClientRect());
            }}
            className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-navy/15 bg-midnight select-none cursor-ew-resize shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
          >
            <img
              src={craftEditing}
              alt="Graded cinema frame"
              className="w-full h-full object-cover"
            />
            <div
              style={{ width: `${gradePos}%` }}
              className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white"
            >
              <img
                src={craftEditing}
                alt="Raw LOG frame"
                className="w-full h-full object-cover saturate-[0.35] contrast-[0.78] brightness-105"
                style={{ maxWidth: 'none', width: '100%' }}
              />
            </div>
            <div
              style={{ left: `${gradePos}%` }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-teal text-white shadow-lg flex items-center justify-center pointer-events-none"
            >
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Timeline */}
      <section ref={timelineRef} data-theme="dark" className="py-16 sm:py-24 bg-midnight text-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-steel block mb-3">
              Post-Production
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
              Precision editing timeline.
            </h2>
          </div>

          <div className="relative rounded-3xl border border-steel/25 bg-navy/70 p-6 sm:p-8 space-y-4 overflow-hidden">
            {/* Playhead */}
            <div
              ref={playheadRef}
              aria-hidden="true"
              className="absolute top-4 bottom-4 w-0.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.6)] z-10 pointer-events-none"
              style={{ left: '6%' }}
            >
              <div className="w-3 h-3 -ml-[5px] rounded-sm bg-white" />
            </div>

            {EDITING_DATA.timelineTracks.map((track) => (
              <div key={track.label} className="space-y-2">
                <div className="text-xs font-mono text-steel/80">{track.label}</div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {track.clips.map((clip) => (
                    <div
                      key={clip}
                      className="rounded-xl bg-teal/35 border border-steel/25 px-3 py-2.5 text-xs font-body font-medium text-white truncate"
                    >
                      {clip}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Get a quote CTA */}
          <div className="mt-12 rounded-3xl border border-steel/25 bg-navy/50 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl font-bold text-white mb-1">
                Custom editing scope?
              </h3>
              <p className="font-body text-sm text-steel/85">
                Share your footage length and turnaround needs for a tailored quote.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white text-navy px-6 py-3 font-body text-sm font-semibold hover:bg-cloud transition-colors shrink-0"
            >
              Get a quote
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <FreeAuditCTA />
    </>
  );
};

export default Editing;
