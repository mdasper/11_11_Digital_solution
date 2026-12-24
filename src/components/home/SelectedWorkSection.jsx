import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AmbientBackground, Eyebrow, GLASS_DARK, GRADIENT_TEXT_LIGHT, ShineSweep } from '@/components/home/premium';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import handshake from '@/assets/stock/handshake.jpg';

export default function SelectedWorkSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const cursorRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  const horizontal = isDesktop && !reducedMotion;

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (!horizontal || !sectionRef.current || !trackRef.current) return;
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
      track.querySelectorAll('.work-index-parallax').forEach((el) => {
        gsap.to(el, {
          x: -44,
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
      track.querySelectorAll('.work-image-parallax').forEach((el) => {
        gsap.fromTo(
          el,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [horizontal]);

  const handleImageMouseMove = (e) => {
    if (!horizontal || !cursorRef.current) return;
    cursorRef.current.style.transform = `translate3d(${e.clientX - 38}px, ${e.clientY - 38}px, 0)`;
  };

  return (
    <section
      ref={sectionRef}
      id="section-work"
      data-theme="dark"
      className="relative overflow-hidden bg-gradient-to-b from-midnight via-[#1D3550] to-midnight py-20 text-white sm:py-24 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-0"
    >
      <AmbientBackground variant="dark" />

      {horizontal && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-50 flex h-[76px] w-[76px] items-center justify-center rounded-full bg-teal/95 font-body text-xs font-bold uppercase tracking-wider text-white shadow-[0_16px_40px_-10px_rgba(27,154,170,0.9)] backdrop-blur-sm transition-opacity duration-200 ${
            cursorVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          View
        </div>
      )}

      <div className="relative z-10 mb-10 flex w-full flex-col justify-between gap-5 px-[clamp(1.25rem,4vw,4.5rem)] sm:flex-row sm:items-end lg:mb-10 lg:pt-14">
        <FadeUp>
          <Eyebrow dark className="mb-4">Our Work</Eyebrow>
          <LetterStream as="h2" className="font-display text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-5xl">
            Made for <span className={GRADIENT_TEXT_LIGHT}>real businesses like yours.</span>
          </LetterStream>
        </FadeUp>

        {horizontal && (
          <div className="w-52 shrink-0">
            <div className="mb-2 flex justify-between font-body text-[11px] font-bold tracking-[0.2em] text-steel/80">
              <span>SCROLL</span>
              <span>01 — 0{PROJECTS.length + 1}</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
              <div
                ref={progressRef}
                className="h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-teal to-steel"
              />
            </div>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        className={
          horizontal
            ? 'relative z-10 flex w-max items-stretch gap-8 px-[clamp(1.25rem,4vw,4.5rem)] pb-14 will-change-transform'
            : 'relative z-10 grid w-full grid-cols-1 gap-8 px-[clamp(1.25rem,4vw,4.5rem)]'
        }
      >
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            className={`group relative w-full shrink-0 overflow-hidden rounded-[28px] p-5 transition-colors duration-500 hover:border-steel/30 sm:p-7 lg:w-[84vw] lg:p-8 xl:w-[78vw] ${GLASS_DARK}`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal/20 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
            <div className="relative grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">
              <div
                className="relative min-w-0 lg:col-span-8"
                onMouseEnter={() => setCursorVisible(true)}
                onMouseLeave={() => setCursorVisible(false)}
                onMouseMove={handleImageMouseMove}
              >
                <Link
                  to={`/work/${project.slug}`}
                  aria-label={`${project.title} case study`}
                  className="block overflow-hidden rounded-[22px] bg-midnight ring-1 ring-white/15 shadow-[0_36px_72px_-28px_rgba(0,0,0,0.8)]"
                >
                  <div className="flex items-center gap-1.5 border-b border-white/10 bg-midnight/90 px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="ml-3 truncate font-body text-[11px] font-medium text-steel/80">
                      {project.liveUrl?.replace(/^https?:\/\//, '')}
                    </span>
                    <span className="ml-auto hidden shrink-0 rounded-full bg-teal/25 px-2.5 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider text-steel sm:inline">
                      {project.category}
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-midnight lg:aspect-[16/9]">
                    <img
                      src={project.featuredImage || project.mockupImage || project.image}
                      alt={`${project.title} website preview`}
                      loading="lazy"
                      decoding="async"
                      onLoad={() => ScrollTrigger.refresh()}
                      className="work-image-parallax h-full w-full scale-[1.12] object-cover transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.18]"
                    />
                    {project.galleryImages?.[1] && (
                      <img
                        src={project.galleryImages[1]}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="absolute right-4 top-4 z-10 hidden aspect-[16/10] w-[30%] rotate-2 rounded-xl object-cover shadow-[0_20px_40px_-16px_rgba(0,0,0,0.8)] ring-2 ring-white/50 transition-transform duration-700 ease-out motion-safe:group-hover:rotate-0 motion-safe:group-hover:scale-105 sm:block"
                      />
                    )}
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                    <ShineSweep />
                    {/* Overlay meta */}
                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4 sm:p-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={project.clientLogo}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="h-11 w-11 rounded-full bg-white object-contain p-1 ring-1 ring-white/40"
                        />
                        <div>
                          <div className="font-display text-sm font-bold leading-tight text-white sm:text-base">
                            {project.title}
                          </div>
                          <div className="font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                            {project.industry}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 font-body text-[11px] font-bold text-white backdrop-blur-md">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>

              <div className="relative min-w-0 space-y-4 lg:col-span-4">
                <div
                  aria-hidden="true"
                  className="work-index-parallax select-none font-display text-6xl font-extrabold leading-none tracking-tighter text-transparent sm:text-7xl"
                  style={{ WebkitTextStroke: '1.5px rgba(159,179,200,0.35)' }}
                >
                  0{idx + 1}
                </div>
                <span className="inline-block font-body text-xs font-bold uppercase tracking-[0.2em] text-steel">
                  {project.industry}
                </span>
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {project.title}
                </h3>
                <p className="font-body text-base leading-relaxed text-steel/90">
                  {project.tagline}
                </p>
                {project.deliverables?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.deliverables.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-body text-[11px] font-semibold text-steel backdrop-blur-sm transition-colors duration-300 group-hover:border-teal/40"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <Link
                    to={`/work/${project.slug}`}
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-body text-sm font-bold text-navy shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-cloud hover:shadow-xl"
                  >
                    See the Story
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-steel/40 px-5 py-2.5 font-body text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-steel hover:bg-white/10"
                    >
                      Visit Website
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}

        <article className="relative flex w-full max-w-2xl shrink-0 flex-col items-start justify-center space-y-6 overflow-hidden rounded-[28px] border border-teal/40 bg-gradient-to-br from-navy via-[#24466B] to-midnight p-8 shadow-[0_36px_72px_-28px_rgba(0,0,0,0.8)] sm:p-12 lg:w-[50vw]">
          <img
            src={handshake}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-midnight/90 via-navy/85 to-midnight/75" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal/30 blur-3xl" />
          <span className="relative inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/20 px-3.5 py-1 font-body text-xs font-bold uppercase tracking-[0.18em] text-steel">
            Next Story
          </span>
          <h3 className="relative font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your business could be <span className={GRADIENT_TEXT_LIGHT}>next.</span>
          </h3>
          <p className="relative max-w-md font-body text-base leading-relaxed text-steel/90 sm:text-lg">
            Want a website, ads or videos that truly show how good your business is?
          </p>
          <Link
            to="/contact"
            className="group/btn relative inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 font-body text-sm font-bold text-white shadow-[0_16px_36px_-12px_rgba(27,154,170,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1B9AAA]"
          >
            Start Your Project
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>
        </article>
      </div>
    </section>
  );
}
