import React, { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import discoverSvg from '@/assets/process/discover.svg';
import designSvg from '@/assets/process/design.svg';
import buildSvg from '@/assets/process/build.svg';
import launchSvg from '@/assets/process/launch.svg';

const STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We learn your business, audience, and goals so every design and technical decision has a clear purpose.',
    icon: discoverSvg,
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We craft the visual system, layout hierarchy, and motion direction tailored to your brand.',
    icon: designSvg,
  },
  {
    number: '03',
    title: 'Build',
    description:
      'We engineer responsive, accessible code and produce cohesive video and marketing assets.',
    icon: buildSvg,
  },
  {
    number: '04',
    title: 'Launch',
    description:
      'We test across devices, deploy cleanly, and support you as your business grows.',
    icon: launchSvg,
  },
];

export const ProcessSection = () => {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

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

      const cards = sectionRef.current.querySelectorAll('.process-card');
      cards.forEach((card, idx) => {
        const fromX = idx % 2 === 0 ? -24 : 24;
        gsap.from(card, {
          x: fromX,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className="py-20 sm:py-28 bg-surface relative overflow-hidden border-b border-navy/10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 relative">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-steel/50 bg-cloud px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            How We Work
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy tracking-tight">
            From idea to launch, step by step.
          </h2>
        </div>

        <div className="relative">
          {/* Mobile straight vertical line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute left-5 top-4 bottom-4 w-0.5 bg-steel/40"
          />

          {/* Desktop flowing ribbon SVG path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 800"
            preserveAspectRatio="none"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-28 h-full pointer-events-none"
          >
            <path
              d="M60 0 C105 130, 15 260, 60 400 C105 540, 15 670, 60 800"
              fill="none"
              stroke="#A8C4DB"
              strokeOpacity="0.35"
              strokeWidth="3"
            />
            <path
              ref={pathRef}
              d="M60 0 C105 130, 15 260, 60 400 C105 540, 15 670, 60 800"
              fill="none"
              stroke="#507F91"
              strokeWidth="3"
              strokeLinecap="round"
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
                  {/* Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-navy text-white border-4 border-surface shadow-md flex items-center justify-center font-heading text-xs font-bold z-10">
                    {step.number}
                  </div>

                  {/* Card */}
                  <div
                    className={`process-card ml-14 md:ml-0 w-full md:w-[43%] rounded-3xl border border-navy/10 bg-cloud/70 p-6 sm:p-7 shadow-sm`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={step.icon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="w-8 h-8 object-contain"
                      />
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                        {step.title}
                      </h3>
                    </div>
                    <p className="font-body text-sm sm:text-base text-navy/80 leading-relaxed">
                      {step.description}
                    </p>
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
