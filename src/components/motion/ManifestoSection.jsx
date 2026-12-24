import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MANIFESTO_DATA } from '@/data/manifesto';

export default function ManifestoSection() {
  const sectionRef = useRef(null);
  const statementRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !statementRef.current) return;

    const ctx = gsap.context(() => {
      const words = statementRef.current.querySelectorAll('.manifesto-word');
      const pills = statementRef.current.querySelectorAll('.manifesto-pill');

      gsap.set(words, { color: '#A8C4DB' });
      gsap.set(pills, { width: '1.2rem', opacity: 0.65 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: 0.8,
        },
      });

      tl.to(words, {
        color: '#2C3E5D',
        stagger: 0.04,
        ease: 'none',
      }, 0);

      tl.to(pills, {
        width: '4.5rem',
        opacity: 1,
        stagger: 0.15,
        ease: 'power2.out',
      }, 0.08);
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className="relative bg-surface pt-16 pb-20 sm:pt-24 sm:pb-28 md:pt-28 md:pb-32 overflow-x-clip"
    >
      {/* Curved top transition edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-0 right-0 h-8 rounded-t-[2rem] sm:rounded-t-[3rem] bg-surface"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-6 sm:mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-steel/40 bg-cloud px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            {MANIFESTO_DATA.eyebrow}
          </span>
        </div>

        {/* Accessible single sentence for screen readers */}
        <p className="sr-only">{MANIFESTO_DATA.fullSentence}</p>

        {/* Visual scrubbed statement */}
        <div
          ref={statementRef}
          aria-hidden="true"
          className="font-heading text-2xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold leading-[1.22] tracking-tight"
        >
          {MANIFESTO_DATA.segments.map((segment, segIdx) => {
            if (segment.type === 'pill') {
              return (
                <span
                  key={`pill-${segIdx}`}
                  className="manifesto-pill inline-flex align-middle mx-2 sm:mx-3 h-7 sm:h-10 md:h-12 w-12 sm:w-18 rounded-full overflow-hidden border border-steel/40 shadow-sm bg-cloud"
                >
                  <img
                    src={segment.src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </span>
              );
            }

            const words = segment.value.split(' ');
            return (
              <span key={`text-${segIdx}`}>
                {words.map((word, wordIdx) => (
                  <span key={`${segIdx}-${wordIdx}`}>
                    <span
                      className={`manifesto-word inline-block transition-colors duration-150 ${
                        reducedMotion ? 'text-navy' : 'text-steel'
                      }`}
                    >
                      {word}
                    </span>{' '}
                  </span>
                ))}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
