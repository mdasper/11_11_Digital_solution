import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function SelectedWorkSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const cursorRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (!isDesktop || reducedMotion || !sectionRef.current || !trackRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      const indices = track.querySelectorAll('.work-index-parallax');
      indices.forEach((el) => {
        gsap.to(el, {
          x: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            containerAnimation: tween,
            start: 'left right',
            end: 'right left',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isDesktop, reducedMotion]);

  const handleImageMouseMove = (e) => {
    if (!isDesktop || reducedMotion || !cursorRef.current) return;
    cursorRef.current.style.transform = `translate3d(${e.clientX - 36}px, ${e.clientY - 36}px, 0)`;
  };

  return (
    <section
      ref={sectionRef}
      id="section-work"
      data-theme="dark"
      className="relative bg-midnight text-white overflow-hidden py-16 sm:py-24 lg:py-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center"
    >
      {/* Floating View Cursor (Desktop only) */}
      {isDesktop && !reducedMotion && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-50 w-[72px] h-[72px] rounded-full bg-teal text-white font-body text-xs font-semibold uppercase tracking-wider flex items-center justify-center shadow-lg transition-opacity duration-200 ${
            cursorVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          View
        </div>
      )}

      {/* Header */}
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 mb-10 lg:mb-8 lg:pt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-steel/30 bg-white/5 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-steel mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            Selected Work
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Built for real businesses.
          </h2>
        </div>

        {isDesktop && !reducedMotion && (
          <div className="w-48">
            <div className="flex justify-between text-[11px] font-mono text-steel/80 mb-1.5">
              <span>SCROLL</span>
              <span>01 — 0{PROJECTS.length + 1}</span>
            </div>
            <div className="h-1 w-full bg-white/15 rounded-full overflow-hidden">
              <div
                ref={progressRef}
                className="h-full w-full bg-gradient-to-r from-teal to-steel origin-left scale-x-0"
              />
            </div>
          </div>
        )}
      </div>

      {/* Gallery Track */}
      <div
        ref={trackRef}
        className={
          isDesktop && !reducedMotion
            ? 'flex items-center gap-8 px-12 w-max will-change-transform'
            : 'grid grid-cols-1 gap-8 px-5 sm:px-8 max-w-4xl mx-auto w-full'
        }
      >
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            className="relative w-full lg:w-[76vw] xl:w-[68vw] max-w-5xl shrink-0 rounded-3xl border border-steel/20 bg-navy/60 p-6 sm:p-8 lg:p-10 shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Browser Mockup */}
              <div
                className="lg:col-span-7 relative group"
                onMouseEnter={() => setCursorVisible(true)}
                onMouseLeave={() => setCursorVisible(false)}
                onMouseMove={handleImageMouseMove}
              >
                <div className="rounded-2xl border border-steel/25 bg-midnight overflow-hidden shadow-2xl">
                  <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/10 bg-midnight/90">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="ml-3 text-[11px] font-mono text-steel/70 truncate">
                      {project.liveUrl?.replace(/^https?:\/\//, '')}
                    </span>
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-midnight">
                    <img
                      src={project.featuredImage || project.mockupImage || project.image}
                      alt={project.title}
                      loading="lazy"
                      onLoad={() => ScrollTrigger.refresh()}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="lg:col-span-5 space-y-4 relative">
                <div
                  aria-hidden="true"
                  className="work-index-parallax font-heading text-6xl sm:text-7xl font-bold text-white/10 select-none leading-none"
                >
                  0{idx + 1}
                </div>

                <span className="inline-block font-body text-xs font-semibold uppercase tracking-widest text-steel">
                  {project.industry}
                </span>

                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {project.title}
                </h3>

                <p className="font-body text-base text-steel/90 leading-relaxed">
                  {project.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white text-navy px-5 py-2.5 font-body text-sm font-semibold hover:bg-cloud transition-colors"
                  >
                    Case Study
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-steel/40 px-5 py-2.5 font-body text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                    >
                      Visit Site
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Final CTA Panel */}
        <article className="w-full lg:w-[50vw] max-w-2xl shrink-0 rounded-3xl border border-teal/40 bg-gradient-to-br from-navy to-midnight p-8 sm:p-12 flex flex-col justify-center items-start space-y-6 shadow-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-teal/20 border border-teal/40 px-3.5 py-1 font-body text-xs font-semibold uppercase tracking-widest text-steel">
            Next Project
          </span>
          <h3 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Your business could be next.
          </h3>
          <p className="font-body text-base sm:text-lg text-steel/90 max-w-md">
            Ready to build a website, campaign, or video system that represents your brand properly?
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-teal text-white px-6 py-3 font-body text-sm font-semibold hover:bg-teal/90 transition-colors"
          >
            Start a Project
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </article>
      </div>
    </section>
  );
}
