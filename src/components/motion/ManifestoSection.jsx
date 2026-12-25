import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MANIFESTO_DATA } from '@/data/manifesto';
import { AmbientBackground, Eyebrow } from '@/components/home/premium';
import { LetterStream } from '@/components/motion/LetterStream';
import manifestoPillWebImg from '@/assets/unique/c-manifesto-pill-web.jpg';
import manifestoPillReelsImg from '@/assets/unique/c-manifesto-pill-reels.jpg';
import manifestoPillCameraImg from '@/assets/unique/c-manifesto-pill-camera.jpg';
import manifestoStripPlanningImg from '@/assets/unique/c-manifesto-strip-planning.jpg';
import manifestoStripDesignImg from '@/assets/unique/c-manifesto-strip-design.jpg';
import manifestoStripAdsImg from '@/assets/unique/c-manifesto-strip-ads.jpg';

/* Real photography in the inline pills, in segment order, replacing the
   flat craft/SVG-style artwork that came from the data file. */
const PILL_IMAGES = [manifestoPillWebImg, manifestoPillReelsImg, manifestoPillCameraImg];

const STRIP_PHOTOS = [
  {
    src: manifestoStripPlanningImg,
    label: 'Planning together',
    alt: 'Team planning a project around a table with laptops, seen from above',
  },
  {
    src: manifestoStripDesignImg,
    label: 'Design with care',
    alt: 'Designer desk seen from above with sketches, colour swatches and tools',
  },
  {
    src: manifestoStripAdsImg,
    label: 'Ads that work',
    alt: 'Marketing team reviewing colourful campaign dashboards, charts and laptops around a table',
  },
];

const HIGHLIGHT_WORDS = new Set(['great', 'noticed,', 'customers.']);

export default function ManifestoSection() {
  const sectionRef = useRef(null);
  const statementRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !statementRef.current) return;

    const ctx = gsap.context(() => {
      const words = statementRef.current.querySelectorAll('.manifesto-word');
      const highlights = statementRef.current.querySelectorAll('.manifesto-word-highlight');
      const pills = statementRef.current.querySelectorAll('.manifesto-pill');

      gsap.set(words, { color: 'rgba(159,179,200,0.55)' });
      gsap.set(pills, { width: '1.4rem', opacity: 0.5, rotate: -4 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          end: 'bottom 55%',
          scrub: 0.8,
        },
      });

      tl.to(words, { color: '#0E2238', stagger: 0.035, ease: 'none' }, 0);
      tl.to(highlights, { color: '#146C7E', stagger: 0.035, ease: 'none' }, 0.02);
      tl.to(
        pills,
        {
          width: window.innerWidth < 640 ? '5rem' : '7.5rem',
          opacity: 1,
          rotate: 0,
          stagger: 0.15,
          ease: 'power2.out',
        },
        0.06
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className="relative overflow-x-clip bg-gradient-to-b from-white via-cloud/60 to-white pb-24 pt-20 sm:pb-32 sm:pt-28 md:pb-36"
    >
      <AmbientBackground variant="light" />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <div className="mb-8 sm:mb-10">
          <Eyebrow>{MANIFESTO_DATA.eyebrow}</Eyebrow>
          <LetterStream as="h2" className="mt-5 font-display text-3xl font-extrabold tracking-[-0.025em] text-midnight sm:text-4xl md:text-5xl">
            Good businesses deserve to be seen.
          </LetterStream>
        </div>

        <p className="sr-only">{MANIFESTO_DATA.fullSentence}</p>

        <div
          ref={statementRef}
          aria-hidden="true"
          className="font-display text-[1.7rem] font-extrabold leading-[1.28] tracking-[-0.02em] sm:text-4xl sm:leading-[1.24] md:text-5xl lg:text-[3.6rem]"
        >
          {MANIFESTO_DATA.segments.map((segment, segIdx) => {
            if (segment.type === 'pill') {
              const pillIdx = MANIFESTO_DATA.segments
                .slice(0, segIdx)
                .filter((seg) => seg.type === 'pill').length;
              return (
                <span
                  key={`pill-${segIdx}`}
                  className="manifesto-pill mx-2 inline-flex h-10 w-20 align-middle overflow-hidden rounded-full bg-cloud shadow-[0_14px_32px_-12px_rgba(29,53,80,0.55)] ring-1 ring-navy/10 sm:mx-3 sm:h-14 sm:w-[7.5rem] md:h-16"
                >
                  <img
                    src={PILL_IMAGES[pillIdx] || segment.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </span>
              );
            }
            return (
              <span key={`text-${segIdx}`}>
                {segment.value.split(' ').map((word, wordIdx) => {
                  const isHighlight = HIGHLIGHT_WORDS.has(word.toLowerCase());
                  return (
                    <span key={`${segIdx}-${wordIdx}`}>
                      <span
                        className={`manifesto-word inline-block ${
                          isHighlight ? 'manifesto-word-highlight' : ''
                        } ${reducedMotion ? (isHighlight ? 'text-teal' : 'text-midnight') : ''}`}
                      >
                        {word}
                      </span>{' '}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </div>

        {/* Supporting photo strip */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-3 sm:gap-5">
          {STRIP_PHOTOS.map((photo, i) => (
            <figure
              key={photo.label}
              className={`group relative aspect-[16/10] overflow-hidden rounded-[24px] bg-midnight ring-1 ring-navy/10 shadow-[0_26px_52px_-24px_rgba(14,34,56,0.55)] sm:aspect-[4/3] ${
                i === 1 ? 'sm:-translate-y-4' : ''
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-110"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(16,42,68,0.68)_100%)]" />
              <figcaption className="absolute bottom-3.5 left-3.5 rounded-full bg-midnight/55 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.18em] text-steel backdrop-blur-md">
                {photo.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
