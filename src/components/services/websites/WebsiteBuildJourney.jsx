import React, { useEffect, useRef } from 'react';
import { WEBSITES_DATA } from '@/data/websites';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function WebsiteBuildJourney() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const blocks = sectionRef.current.querySelectorAll('.journey-block');
      gsap.from(blocks, {
        y: 24,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="py-16 sm:py-24 bg-midnight text-white"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-steel block mb-3">
            Build Journey
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
            How your website comes together.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WEBSITES_DATA.journey.map((item) => (
            <div
              key={item.step}
              className="journey-block rounded-3xl border border-steel/20 bg-navy/60 p-6 space-y-3"
            >
              <span className="font-mono text-xs font-bold text-teal block">
                {item.step}
              </span>
              <h3 className="font-heading text-xl font-bold text-white">
                {item.title}
              </h3>
              <p className="font-body text-sm text-steel/85 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
