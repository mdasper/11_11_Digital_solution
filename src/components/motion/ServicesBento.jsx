import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AmbientBackground, Eyebrow, GRADIENT_TEXT, ShineSweep } from '@/components/home/premium';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import bentoWebsitesMainImg from '@/assets/unique/c-bento-websites-main.jpg';
import bentoWebsitesInsetImg from '@/assets/unique/c-bento-websites-inset.jpg';
import bentoMarketingMainImg from '@/assets/unique/c-bento-marketing-main.jpg';
import bentoMarketingInsetImg from '@/assets/unique/c-bento-marketing-inset.jpg';
import bentoReelsMainImg from '@/assets/unique/c-bento-reels-main.jpg';
import bentoReelsInsetImg from '@/assets/unique/c-bento-reels-inset.jpg';
import bentoEditingMainImg from '@/assets/unique/c-bento-editing-main.jpg';
import bentoEditingInsetImg from '@/assets/unique/c-bento-editing-inset.jpg';

/* Real photography per service: a large main photo with a smaller inset
   photo layered over it, replacing the flat craft artwork. */
const SERVICE_PHOTOS = {
  websites: {
    main: bentoWebsitesMainImg,
    mainAlt: 'Designer sketching a website wireframe layout on paper',
    inset: bentoWebsitesInsetImg,
    insetAlt: 'Developer building the website on a laptop beside a phone',
    insetClass: 'aspect-[4/3] w-[40%]',
  },
  marketing: {
    main: bentoMarketingMainImg,
    mainAlt: 'Marketing analytics charts and growth graphs on a laptop screen',
    inset: bentoMarketingInsetImg,
    insetAlt: 'Online marketing campaign being reviewed on a tablet',
    insetClass: 'aspect-[4/3] w-[40%]',
  },
  reels: {
    main: bentoReelsMainImg,
    mainAlt: 'Film crew shooting a vertical reel on a professional camera',
    inset: bentoReelsInsetImg,
    insetAlt: 'Creator recording a podcast reel into a studio microphone',
    insetClass: 'aspect-[3/4] w-[27%]',
  },
  editing: {
    main: bentoEditingMainImg,
    mainAlt: 'Broadcast camera on a studio video shoot',
    inset: bentoEditingInsetImg,
    insetAlt: 'Film clapperboard marking the start of a take',
    insetClass: 'aspect-[4/3] w-[40%]',
  },
};

const CARD_THEMES = [
  {
    style: { backgroundImage: 'linear-gradient(135deg, #FFFFFF 0%, #F7F5F0 100%)' },
    text: 'text-navy',
    muted: 'text-navy/75',
    ring: 'ring-navy/10',
    tagBg: 'bg-white/80 text-navy border-steel/50',
    btn: 'bg-navy text-white hover:bg-midnight',
    accent: 'text-teal',
    ghost: 'text-navy/[0.06]',
  },
  {
    style: { backgroundImage: 'linear-gradient(135deg, #DCE9F1 0%, #A9CBDD 55%, #7FB3C8 100%)' },
    text: 'text-navy',
    muted: 'text-navy/80',
    ring: 'ring-navy/15',
    tagBg: 'bg-white/75 text-navy border-navy/15',
    btn: 'bg-navy text-white hover:bg-midnight',
    accent: 'text-navy',
    ghost: 'text-navy/[0.08]',
  },
  {
    style: { backgroundImage: 'linear-gradient(135deg, #1B9AAA 0%, #146C7E 55%, #0E5566 100%)' },
    text: 'text-white',
    muted: 'text-white/85',
    ring: 'ring-white/20',
    tagBg: 'bg-white/15 text-white border-white/25',
    btn: 'bg-white text-navy hover:bg-cloud',
    accent: 'text-steel',
    ghost: 'text-white/[0.09]',
  },
  {
    style: { backgroundImage: 'linear-gradient(135deg, #2C5178 0%, #24466B 55%, #1D3550 100%)' },
    text: 'text-white',
    muted: 'text-steel',
    ring: 'ring-steel/25',
    tagBg: 'bg-white/10 text-white border-steel/25',
    btn: 'bg-steel text-navy hover:bg-white',
    accent: 'text-steel',
    ghost: 'text-white/[0.07]',
  },
];

function WebsitesVisual({ active }) {
  return (
    <div className="flex h-full w-full select-none flex-col justify-between p-4 sm:p-5">
      <div className="flex items-center gap-1.5 border-b border-white/20 pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/35" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <div className="ml-2 h-3.5 max-w-[140px] flex-1 rounded-full bg-white/25" />
      </div>
      <div className="grid flex-1 grid-cols-12 items-center gap-2.5 pt-3">
        <div className={`col-span-12 h-10 rounded-lg border border-teal/50 bg-teal/40 backdrop-blur-sm transition-all duration-700 ${active ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-40'}`} />
        <div className={`col-span-7 h-16 rounded-lg bg-white/25 backdrop-blur-sm transition-all delay-150 duration-700 ${active ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-40'}`} />
        <div className={`col-span-5 h-16 rounded-lg border border-steel/60 bg-steel/45 backdrop-blur-sm transition-all delay-300 duration-700 ${active ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-40'}`} />
        <div className={`col-span-4 h-8 rounded-md bg-white/25 transition-all delay-300 duration-700 ${active ? 'scale-100 opacity-100' : 'scale-95 opacity-40'}`} />
        <div className={`col-span-4 h-8 rounded-md bg-white/25 transition-all delay-500 duration-700 ${active ? 'scale-100 opacity-100' : 'scale-95 opacity-40'}`} />
        <div className={`col-span-4 h-8 rounded-md bg-teal/50 transition-all delay-500 duration-700 ${active ? 'scale-100 opacity-100' : 'scale-95 opacity-40'}`} />
      </div>
    </div>
  );
}

function MarketingVisual({ active }) {
  return (
    <div className="relative flex h-full w-full select-none items-center justify-center overflow-hidden p-4 sm:p-5">
      <svg viewBox="0 0 260 130" className="h-full w-full overflow-visible" aria-hidden="true">
        <path d="M10 110 H250" stroke="white" strokeOpacity="0.35" strokeWidth="1.5" />
        <path d="M10 75 H250" stroke="white" strokeOpacity="0.25" strokeDasharray="4 4" strokeWidth="1" />
        <path d="M10 40 H250" stroke="white" strokeOpacity="0.25" strokeDasharray="4 4" strokeWidth="1" />
        <path
          d="M16 102 C56 96, 76 68, 112 72 C148 76, 174 38, 242 22"
          fill="none"
          stroke="white"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="280"
          strokeDashoffset={active ? '0' : '280'}
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)', filter: 'drop-shadow(0 4px 10px rgba(14,34,56,0.45))' }}
        />
        <circle cx="242" cy="22" r="5" fill="white" className={active ? 'opacity-100 transition-opacity delay-700 duration-500' : 'opacity-0'} />
      </svg>
      <div className={`absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-navy shadow-md transition-all duration-700 ${active ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
        Ad is Live
      </div>
      <div className={`absolute bottom-4 right-4 rounded-full bg-midnight px-3 py-1 text-[11px] font-semibold text-white shadow-md transition-all delay-300 duration-700 ${active ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
        New Enquiry Received
      </div>
    </div>
  );
}

function ReelsVisual({ active }) {
  return (
    <div className="flex h-full w-full select-none items-center justify-center p-4">
      <div className="relative h-44 w-28 overflow-hidden rounded-[1.5rem] border-2 border-white/40 bg-midnight/60 p-2 shadow-2xl backdrop-blur-md sm:h-48 sm:w-32">
        <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-white/40" />
        <div className={`space-y-2 transition-transform duration-1000 ease-out ${active ? '-translate-y-6' : 'translate-y-0'}`}>
          <div className="flex h-20 items-end rounded-xl border border-white/25 bg-white/20 p-2">
            <span className="h-1.5 w-10 rounded-full bg-white/80" />
          </div>
          <div className="flex h-20 items-end rounded-xl border border-steel/50 bg-steel/40 p-2">
            <span className="h-1.5 w-12 rounded-full bg-white/90" />
          </div>
          <div className="flex h-20 items-end rounded-xl border border-white/25 bg-white/15 p-2">
            <span className="h-1.5 w-8 rounded-full bg-white/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

function EditingVisual({ active }) {
  return (
    <div className="relative flex h-full w-full select-none flex-col justify-center gap-3 overflow-hidden p-4 sm:p-5">
      <div className={`absolute bottom-3 top-3 w-0.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all duration-1000 ease-in-out ${active ? 'left-[72%]' : 'left-[18%]'}`}>
        <div className="-ml-[4px] h-2.5 w-2.5 rounded-sm bg-white" />
      </div>
      <div className="flex items-center gap-2">
        <div className={`h-7 rounded-md border border-white/25 bg-teal/80 backdrop-blur-sm transition-all duration-700 ${active ? 'w-20 translate-x-0' : 'w-16 -translate-x-2'}`} />
        <div className={`h-7 rounded-md border border-white/25 bg-steel/70 backdrop-blur-sm transition-all delay-150 duration-700 ${active ? 'w-24 translate-x-0' : 'w-20 translate-x-2'}`} />
      </div>
      <div className="flex items-center gap-2 pl-6">
        <div className={`h-6 rounded-md border border-white/25 bg-white/35 backdrop-blur-sm transition-all delay-200 duration-700 ${active ? 'w-28 translate-x-0' : 'w-20 translate-x-3'}`} />
        <div className={`h-6 rounded-md border border-white/25 bg-teal/60 backdrop-blur-sm transition-all delay-300 duration-700 ${active ? 'w-14 translate-x-0' : 'w-12 -translate-x-2'}`} />
      </div>
      <div className="flex h-4 items-center gap-1 rounded bg-midnight/40 px-2 backdrop-blur-sm">
        {[40, 75, 55, 90, 60, 80, 45, 70, 85, 50, 65, 40].map((h, i) => (
          <span key={i} className="flex-1 rounded-full bg-steel" style={{ height: `${h}%` }} />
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
    const checkViewport = () => setCanStick(window.innerWidth >= 768 && window.innerHeight >= 700);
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
          setVisibleCards((prev) => ({ ...prev, [id]: entry.isIntersecting }));
        });
      },
      { threshold: 0.25 }
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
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
          opacity: 0.85,
          filter: 'blur(1.5px)',
          ease: 'none',
          scrollTrigger: { trigger: nextCard, start: 'top 85%', end: 'top 25%', scrub: true },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [canStick, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="section-services"
      data-theme="dark"
      className="mesh-dark noise relative overflow-x-clip border-b border-white/10 bg-gradient-to-b from-navy via-midnight to-navy-deep py-20 text-white sm:py-28"
    >
      <AmbientBackground variant="dark" />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
          <FadeUp className="max-w-2xl">
            <Eyebrow dark className="mb-5">What We Do</Eyebrow>
            <LetterStream as="h2" className="font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl md:text-5xl">
              Four services that <span className="serif-accent bg-gradient-to-r from-[#A9CBDD] to-[#57C4CE] bg-clip-text text-[1.08em] text-transparent">work as one.</span>
            </LetterStream>
          </FadeUp>
          <FadeUp delay={0.12}>
            <span className="font-display text-sm font-bold tracking-[0.25em] text-white/40">
              01 — 04
            </span>
          </FadeUp>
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
                style={{ ...theme.style, ...(canStick ? { position: 'sticky', top: stickyTop } : {}) }}
                className={`group relative overflow-hidden rounded-[28px] ring-1 ${theme.text} ${theme.ring} shadow-[0_24px_60px_-24px_rgba(29,53,80,0.45)] will-change-transform`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-2 -top-7 select-none font-display text-[7.5rem] font-extrabold leading-none tracking-tighter sm:text-[9rem] ${theme.ghost}`}
                >
                  {service.number}
                </span>

                <div className="relative grid grid-cols-1 items-center gap-6 p-6 sm:gap-8 sm:p-8 md:grid-cols-12 lg:p-10">
                  <div className="order-2 space-y-5 md:order-1 md:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className={`font-display text-sm font-extrabold tracking-widest ${theme.accent}`}>
                        {service.number}
                      </span>
                      <span aria-hidden="true" className="h-px w-10 bg-current opacity-30 transition-all duration-500 group-hover:w-16" />
                      <span className={`font-body text-xs font-bold uppercase tracking-[0.16em] ${theme.muted}`}>
                        {service.tagline}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                      {service.title}
                    </h3>

                    <p className={`max-w-xl font-body text-base leading-relaxed sm:text-lg ${theme.muted}`}>
                      {service.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {service.deliverables.slice(0, 4).map((tag, tagIdx) => (
                        <span
                          key={tag}
                          style={{ transitionDelay: `${tagIdx * 45}ms` }}
                          className={`inline-flex translate-y-0 items-center rounded-full border px-3 py-1 font-body text-xs font-semibold backdrop-blur-sm transition-all duration-500 group-hover:-translate-y-0.5 ${theme.tagBg}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        to={service.href}
                        className={`group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-body text-sm font-bold shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${theme.btn}`}
                      >
                        Explore {service.title}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Photo header (mobile) / photo panel (desktop): main real
                      photo + inset photo, animated visual revealed on hover */}
                  <div className="order-1 md:order-2 md:col-span-5">
                    {(() => {
                      const photo = SERVICE_PHOTOS[service.id];
                      return (
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-midnight ring-1 ring-white/25 shadow-[0_28px_56px_-20px_rgba(14,34,56,0.6)] md:aspect-[16/11]">
                          <img
                            src={photo ? photo.main : service.image}
                            alt={photo ? photo.mainAlt : service.title}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-110"
                          />
                          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(16,42,68,0.68)_100%)]" />
                          <ShineSweep />
                          {/* Animated service visual, revealed over the photo on hover/focus */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-midnight/40 text-white opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
                          >
                            <ServiceVisual id={service.id} active={isVisualActive} />
                          </div>
                          {photo && (
                            <img
                              src={photo.inset}
                              alt={photo.insetAlt}
                              loading="lazy"
                              decoding="async"
                              className={`absolute bottom-3 right-3 z-10 rotate-2 rounded-xl object-cover shadow-[0_18px_36px_-14px_rgba(14,34,56,0.75)] ring-2 ring-white/80 transition-transform duration-700 ease-out motion-safe:group-hover:rotate-0 motion-safe:group-hover:scale-105 ${photo.insetClass}`}
                            />
                          )}
                          <span className="absolute bottom-3 left-3 z-10 rounded-full bg-midnight/55 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.18em] text-steel backdrop-blur-md">
                            {service.tagline}
                          </span>
                        </div>
                      );
                    })()}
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
