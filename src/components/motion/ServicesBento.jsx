import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const CARD_THEMES = [
  {
    bg: 'bg-white',
    text: 'text-navy',
    muted: 'text-navy/75',
    border: 'border-navy/10',
    tagBg: 'bg-cloud text-navy border-steel/40',
    btn: 'bg-navy text-white hover:bg-midnight',
    accent: 'text-teal',
    visualBg: 'bg-cloud border-steel/35',
  },
  {
    bg: 'bg-steel',
    text: 'text-navy',
    muted: 'text-navy/80',
    border: 'border-navy/15',
    tagBg: 'bg-white/80 text-navy border-navy/15',
    btn: 'bg-navy text-white hover:bg-midnight',
    accent: 'text-navy',
    visualBg: 'bg-white/75 border-navy/15',
  },
  {
    bg: 'bg-teal',
    text: 'text-white',
    muted: 'text-white/85',
    border: 'border-white/20',
    tagBg: 'bg-white/15 text-white border-white/25',
    btn: 'bg-white text-navy hover:bg-cloud',
    accent: 'text-steel',
    visualBg: 'bg-midnight/35 border-white/20',
  },
  {
    bg: 'bg-navy',
    text: 'text-white',
    muted: 'text-steel',
    border: 'border-steel/20',
    tagBg: 'bg-white/10 text-white border-steel/25',
    btn: 'bg-steel text-navy hover:bg-white',
    accent: 'text-steel',
    visualBg: 'bg-midnight/70 border-steel/25',
  },
];

function WebsitesVisual({ active }) {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none">
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 pb-3 border-b border-current/10">
        <span className="w-2.5 h-2.5 rounded-full bg-current/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-current/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-current/25" />
        <div className="ml-2 h-3.5 flex-1 max-w-[140px] rounded-full bg-current/10" />
      </div>

      {/* Assembling page blocks */}
      <div className="grid grid-cols-12 gap-2.5 pt-3 flex-1 items-center">
        <div
          className={`col-span-12 h-10 rounded-lg bg-teal/25 border border-teal/30 transition-all duration-700 ${
            active ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-40'
          }`}
        />
        <div
          className={`col-span-7 h-16 rounded-lg bg-current/10 transition-all duration-700 delay-150 ${
            active ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-40'
          }`}
        />
        <div
          className={`col-span-5 h-16 rounded-lg bg-steel/40 border border-steel/50 transition-all duration-700 delay-300 ${
            active ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-40'
          }`}
        />
        <div
          className={`col-span-4 h-8 rounded-md bg-current/10 transition-all duration-700 delay-300 ${
            active ? 'scale-100 opacity-100' : 'scale-95 opacity-40'
          }`}
        />
        <div
          className={`col-span-4 h-8 rounded-md bg-current/10 transition-all duration-700 delay-500 ${
            active ? 'scale-100 opacity-100' : 'scale-95 opacity-40'
          }`}
        />
        <div
          className={`col-span-4 h-8 rounded-md bg-teal/30 transition-all duration-700 delay-500 ${
            active ? 'scale-100 opacity-100' : 'scale-95 opacity-40'
          }`}
        />
      </div>
    </div>
  );
}

function MarketingVisual({ active }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 sm:p-5 select-none overflow-hidden">
      <svg viewBox="0 0 260 130" className="w-full h-full overflow-visible" aria-hidden="true">
        <path
          d="M10 110 H250"
          stroke="currentColor"
          strokeOpacity="0.15"
          strokeWidth="1.5"
        />
        <path
          d="M10 75 H250"
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeDasharray="4 4"
          strokeWidth="1"
        />
        <path
          d="M10 40 H250"
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeDasharray="4 4"
          strokeWidth="1"
        />
        <path
          d="M16 102 C56 96, 76 68, 112 72 C148 76, 174 38, 242 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="280"
          strokeDashoffset={active ? '0' : '280'}
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
        <circle
          cx="242"
          cy="22"
          r="5"
          fill="currentColor"
          className={active ? 'opacity-100 transition-opacity duration-500 delay-700' : 'opacity-0'}
        />
      </svg>

      {/* Floating notification chips without figures */}
      <div
        className={`absolute top-4 left-4 rounded-full bg-white/90 text-navy px-3 py-1 text-[11px] font-semibold shadow-sm transition-all duration-700 ${
          active ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        Campaign Active
      </div>
      <div
        className={`absolute bottom-4 right-4 rounded-full bg-midnight text-white px-3 py-1 text-[11px] font-semibold shadow-sm transition-all duration-700 delay-300 ${
          active ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        New Lead Qualified
      </div>
    </div>
  );
}

function ReelsVisual({ active }) {
  return (
    <div className="w-full h-full flex items-center justify-center p-4 select-none">
      <div className="relative w-28 sm:w-32 h-44 sm:h-48 rounded-[1.5rem] border-2 border-current/30 bg-midnight/40 p-2 overflow-hidden shadow-inner">
        <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-current/30" />
        <div
          className={`space-y-2 transition-transform duration-1000 ease-out ${
            active ? '-translate-y-6' : 'translate-y-0'
          }`}
        >
          <div className="h-20 rounded-xl bg-white/20 border border-white/20 flex items-end p-2">
            <span className="h-1.5 w-10 rounded-full bg-white/70" />
          </div>
          <div className="h-20 rounded-xl bg-steel/35 border border-steel/40 flex items-end p-2">
            <span className="h-1.5 w-12 rounded-full bg-white/80" />
          </div>
          <div className="h-20 rounded-xl bg-white/15 border border-white/20 flex items-end p-2">
            <span className="h-1.5 w-8 rounded-full bg-white/70" />
          </div>
        </div>
      </div>
    </div>
  );
}

function EditingVisual({ active }) {
  return (
    <div className="w-full h-full flex flex-col justify-center gap-3 p-4 sm:p-5 select-none relative overflow-hidden">
      {/* Moving playhead */}
      <div
        className={`absolute top-3 bottom-3 w-0.5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-all duration-1000 ease-in-out ${
          active ? 'left-[72%]' : 'left-[18%]'
        }`}
      >
        <div className="w-2.5 h-2.5 -ml-[4px] rounded-sm bg-white" />
      </div>

      {/* Track 1 */}
      <div className="flex items-center gap-2">
        <div
          className={`h-7 rounded-md bg-teal/70 border border-white/20 transition-all duration-700 ${
            active ? 'w-20 translate-x-0' : 'w-16 -translate-x-2'
          }`}
        />
        <div
          className={`h-7 rounded-md bg-steel/60 border border-white/20 transition-all duration-700 delay-150 ${
            active ? 'w-24 translate-x-0' : 'w-20 translate-x-2'
          }`}
        />
      </div>

      {/* Track 2 */}
      <div className="flex items-center gap-2 pl-6">
        <div
          className={`h-6 rounded-md bg-white/25 border border-white/20 transition-all duration-700 delay-200 ${
            active ? 'w-28 translate-x-0' : 'w-20 translate-x-3'
          }`}
        />
        <div
          className={`h-6 rounded-md bg-teal/50 border border-white/20 transition-all duration-700 delay-300 ${
            active ? 'w-14 translate-x-0' : 'w-12 -translate-x-2'
          }`}
        />
      </div>

      {/* Audio waveform bar */}
      <div className="h-4 rounded bg-white/10 flex items-center gap-1 px-2">
        {[40, 75, 55, 90, 60, 80, 45, 70, 85, 50, 65, 40].map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-full bg-steel/70"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function ServiceVisual({ id, active }) {
  switch (id) {
    case 'websites':
      return <WebsitesVisual active={active} />;
    case 'marketing':
      return <MarketingVisual active={active} />;
    case 'reels':
      return <ReelsVisual active={active} />;
    case 'editing':
    default:
      return <EditingVisual active={active} />;
  }
}

export const ServicesBento = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [visibleCards, setVisibleCards] = useState({});
  const [canStick, setCanStick] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const checkViewport = () => {
      setCanStick(window.innerWidth >= 768 && window.innerHeight >= 700);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-service-id');
          if (!id) return;
          setVisibleCards((prev) => ({
            ...prev,
            [id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.25 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !canStick || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        const nextCard = cards[index + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.94,
          opacity: 0.82,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 80%',
            end: 'top 25%',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [canStick, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="section-services"
      data-theme="light"
      className="py-20 sm:py-28 bg-cloud relative border-b border-navy/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-steel/50 bg-white px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            Our Services
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy tracking-tight">
            Four disciplines built to work together.
          </h2>
        </div>

        <div className="space-y-6 sm:space-y-8">
          {SERVICES.map((service, index) => {
            const theme = CARD_THEMES[index % CARD_THEMES.length];
            const isVisualActive = reducedMotion || Boolean(visibleCards[service.id]);
            const stickyTop = canStick ? `${88 + index * 20}px` : undefined;

            return (
              <article
                key={service.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-service-id={service.id}
                style={canStick ? { position: 'sticky', top: stickyTop } : undefined}
                className={`rounded-3xl border ${theme.bg} ${theme.text} ${theme.border} shadow-lg transition-shadow duration-300 overflow-hidden will-change-transform`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8 lg:p-10 items-center">
                  {/* Left: Content */}
                  <div className="md:col-span-7 space-y-5">
                    <div className="flex items-center gap-3">
                      <span className={`font-heading text-sm font-bold tracking-widest ${theme.accent}`}>
                        {service.number}
                      </span>
                      <span className="h-px w-8 bg-current/25" />
                      <span className={`font-body text-xs font-semibold uppercase tracking-wider ${theme.muted}`}>
                        {service.tagline}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                      {service.title}
                    </h3>

                    <p className={`font-body text-base sm:text-lg leading-relaxed max-w-xl ${theme.muted}`}>
                      {service.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {service.deliverables.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className={`inline-flex items-center rounded-full border px-3 py-1 font-body text-xs font-medium ${theme.tagBg}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        to={service.href}
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-body text-sm font-semibold transition-colors ${theme.btn}`}
                      >
                        Explore {service.title}
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right: Distinct Animated Visual */}
                  <div className="md:col-span-5">
                    <div
                      className={`h-52 sm:h-60 rounded-2xl border ${theme.visualBg} overflow-hidden`}
                    >
                      <ServiceVisual id={service.id} active={isVisualActive} />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesBento;
