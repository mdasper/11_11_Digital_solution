import React, { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AmbientBackground, Eyebrow, CARD_SHADOW } from '@/components/home/premium';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import discoverSvg from '@/assets/process/discover.svg';
import designSvg from '@/assets/process/design.svg';
import buildSvg from '@/assets/process/build.svg';
import launchSvg from '@/assets/process/launch.svg';
import processListenImg from '@/assets/unique/v20-process-listen.jpg';
import processDesignImg from '@/assets/unique/v20-process-design.jpg';
import processBuildImg from '@/assets/unique/v20-process-build.jpg';
import processLaunchImg from '@/assets/unique/v20-process-launch.jpg';

const STEPS = [
  {
    number: '01',
    title: 'Listen',
    photo: processListenImg,
    photoAlt: 'Team around a table with laptops and notebooks, listening and planning together',
    description:
      'We listen first. We learn about your business, your customers and your goals.',
    icon: discoverSvg,
  },
  {
    number: '02',
    title: 'Design',
    photo: processDesignImg,
    photoAlt: 'Hand-drawn website wireframe sketches in a notebook beside a phone',
    description:
      'We design the look, the words and the movement, made to fit your brand.',
    icon: designSvg,
  },
  {
    number: '03',
    title: 'Build',
    photo: processBuildImg,
    photoAlt: 'Developer building a website with code across a laptop and large monitors',
    description:
      'We build your website, videos and ads, all in one consistent style.',
    icon: buildSvg,
  },
  {
    number: '04',
    title: 'Launch and Grow',
    photo: processLaunchImg,
    photoAlt: 'Team shaking hands around the table on launch day',
    description:
      'We test everything, go live, and stay with you as you grow.',
    icon: launchSvg,
  },
];

export const ProcessSection = () => {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const mobileLineRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        });
      }
      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: 0.6,
            },
          }
        );
      }
      sectionRef.current.querySelectorAll('.process-card').forEach((card, idx) => {
        gsap.from(card, {
          x: idx % 2 === 0 ? -36 : 36,
          y: 16,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 86%', once: true },
        });
      });
      sectionRef.current.querySelectorAll('.process-node').forEach((node) => {
        gsap.from(node, {
          scale: 0.4,
          opacity: 0,
          duration: 0.55,
          ease: 'back.out(2.2)',
          scrollTrigger: { trigger: node, start: 'top 86%', once: true },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className="noise relative overflow-x-clip border-b border-navy/10 bg-gradient-to-b from-white via-cloud to-white py-20 text-navy sm:py-28"
    >
      <AmbientBackground variant="light" />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <FadeUp className="mx-auto mb-14 max-w-2xl text-center sm:mb-20">
          <Eyebrow className="mb-5">How We Work</Eyebrow>
          <LetterStream as="h2" className="font-display text-3xl font-extrabold tracking-[-0.025em] text-midnight sm:text-4xl md:text-5xl">
            From first call to launch day, <span className="serif-accent bg-gradient-to-r from-[#146C7E] to-[#1D3550] bg-clip-text text-[1.08em] text-transparent">simple and clear.</span>
          </LetterStream>
        </FadeUp>

        <div className="relative">
          {/* Mobile line: track + scrubbed progress */}
          <div aria-hidden="true" className="absolute bottom-4 left-5 top-4 w-0.5 rounded-full bg-navy/15 md:hidden" />
          <div
            ref={mobileLineRef}
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-0.5 origin-top rounded-full bg-gradient-to-b from-teal to-navy md:hidden"
            style={reducedMotion ? undefined : { transform: 'scaleY(0)' }}
          />

          {/* Desktop flowing ribbon */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 800"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden h-full w-28 -translate-x-1/2 md:block"
          >
            <defs>
              <linearGradient id="processLineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#146C7E" />
                <stop offset="100%" stopColor="#1D3550" />
              </linearGradient>
            </defs>
            <path
              d="M60 0 C105 130, 15 260, 60 400 C105 540, 15 670, 60 800"
              fill="none"
              stroke="#146C7E"
              strokeOpacity="0.22"
              strokeWidth="3"
            />
            <path
              ref={pathRef}
              d="M60 0 C105 130, 15 260, 60 400 C105 540, 15 670, 60 800"
              fill="none"
              stroke="url(#processLineGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 2px 6px rgba(27,154,170,0.45))' }}
            />
          </svg>

          <div className="space-y-8 sm:space-y-12">
            {STEPS.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={step.number}
                  className={`relative flex items-center md:justify-between ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="process-node absolute left-5 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-teal to-navy font-display text-xs font-extrabold text-white shadow-[0_12px_28px_-8px_rgba(29,53,80,0.65)] ring-4 ring-white md:left-1/2">
                    {step.number}
                    <span aria-hidden="true" className="absolute inset-0 -z-10 animate-ping rounded-full bg-teal/30" />
                  </div>

                  <div
                    className={`process-card group relative ml-14 w-full overflow-hidden rounded-[24px] border border-navy/15 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-teal/35 sm:p-7 md:ml-0 md:w-[43%] ${CARD_SHADOW}`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-1 -top-5 select-none font-display text-7xl font-extrabold leading-none tracking-tighter text-navy/[0.05] transition-colors duration-500 group-hover:text-teal/10"
                    >
                      {step.number}
                    </span>
                    <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl bg-midnight ring-1 ring-navy/10">
                      <img
                        src={step.photo}
                        alt={step.photoAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover saturate-[1.12] contrast-[1.04] transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-105"
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/65 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-midnight/55 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.18em] text-steel backdrop-blur-md">
                        Step {step.number} — {step.title}
                      </span>
                    </div>
                    <div className="relative mb-3.5 flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-steel/50 bg-gradient-to-br from-cloud to-steel/40 shadow-inner transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                        <img src={step.icon} alt="" aria-hidden="true" loading="lazy" className="h-7 w-7 object-contain" />
                      </span>
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
                        {step.title}
                      </h3>
                    </div>
                    <p className="relative font-body text-sm leading-relaxed text-navy/80 sm:text-base">
                      {step.description}
                    </p>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-6 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-teal to-navy transition-transform duration-500 group-hover:scale-x-100"
                    />
                  </div>

                  <div className="hidden md:block md:w-[43%]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
