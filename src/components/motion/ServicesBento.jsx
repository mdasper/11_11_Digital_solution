import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AmbientBackground, Eyebrow } from '@/components/home/premium';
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
    mainAlt: 'Website pages open on a laptop screen during development',
    inset: bentoWebsitesInsetImg,
    insetAlt: 'Website programming code on a laptop screen',
    insetClass: 'aspect-[4/3] w-[40%]',
  },
  marketing: {
    main: bentoMarketingMainImg,
    mainAlt: 'Digital marketing analytics dashboard on a tablet',
    inset: bentoMarketingInsetImg,
    insetAlt: 'Campaign growth charts and performance graphs',
    insetClass: 'aspect-[4/3] w-[40%]',
  },
  reels: {
    main: bentoReelsMainImg,
    mainAlt: 'Creator filming a vertical reel on a smartphone on a tripod',
    inset: bentoReelsInsetImg,
    insetAlt: 'Creator recording a reel with a smartphone and ring light',
    insetClass: 'aspect-[4/3] w-[40%]',
  },
  editing: {
    main: bentoEditingMainImg,
    mainAlt: 'Video editing timeline with clips and audio waveforms on screen',
    inset: bentoEditingInsetImg,
    insetAlt: 'Editors colour grading video on dual monitors',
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

export const ServicesBento = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [canStick, setCanStick] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const checkViewport = () => setCanStick(window.innerWidth >= 768 && window.innerHeight >= 700);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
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
                      photo + inset photo, clean subtle zoom on hover */}
                  <div className="order-1 md:order-2 md:col-span-5">
                    {(() => {
                      const photo = SERVICE_PHOTOS[service.id];
                      return (
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-midnight ring-1 ring-white/25 shadow-[0_28px_56px_-20px_rgba(14,34,56,0.6)] md:aspect-[16/11]">
                          <img
                            src={photo ? photo.main : service.image}
                            alt={photo ? photo.mainAlt : service.title}
                            loading="eager"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-105"
                          />
                          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(16,42,68,0.68)_100%)]" />
                          {photo && (
                            <img
                              src={photo.inset}
                              alt={photo.insetAlt}
                              loading="eager"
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
