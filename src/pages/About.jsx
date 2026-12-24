import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, RotateCcw, MapPin } from 'lucide-react';
import { ABOUT_DATA } from '@/data/about';
import founderImg from '@/assets/founder-asper.jpg';
import teamMeetingImg from '@/assets/stock/team-meeting.jpg';
import heroTeamImg from '@/assets/stock/hero-team.jpg';
import designDeskImg from '@/assets/stock/design-desk.jpg';
import reelsFilmingImg from '@/assets/stock/reels-filming.jpg';
import handshakeImg from '@/assets/stock/handshake.jpg';
import webCodeImg from '@/assets/stock/web-code.jpg';

/* One photograph per value, in ABOUT_DATA.values order. */
const VALUE_IMAGERY = [
  { src: webCodeImg, alt: 'Developer writing clean, precise website code' },
  { src: reelsFilmingImg, alt: 'Film crew pouring craft into a production shoot' },
  { src: teamMeetingImg, alt: 'Team communicating clearly around a table' },
  { src: handshakeImg, alt: 'Handshake sealing a commitment to a client' },
];

/* Gallery strip: life inside the studio. */
const GALLERY = [
  { src: teamMeetingImg, alt: 'Team meeting planning client work', label: 'Planning Together' },
  { src: heroTeamImg, alt: 'The 11 11 team collaborating around a table', label: 'One Team' },
  { src: designDeskImg, alt: 'Designer desk with work in progress', label: 'Design at Work' },
  { src: reelsFilmingImg, alt: 'Film crew shooting reels on set', label: 'Reels Production' },
  { src: handshakeImg, alt: 'Handshake with a new client', label: 'Happy Clients' },
];
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup';
import { TiltCard } from '@/components/motion/TiltCard';
import { Eyebrow } from '@/components/services/ServiceDetailSections';
import { EASE } from '@/lib/motion';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const VALUE_SCROLL_STEP = 450;

const About = () => {
  const valuesSectionRef = useRef(null);
  const pinStartRef = useRef(null);
  const videoRef = useRef(null);
  const videoContainerRef = useRef(null);

  const [activeValueIdx, setActiveValueIdx] = useState(0);
  const [canPin, setCanPin] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const check = () => {
      setCanPin(window.innerWidth >= 768 && window.innerHeight >= 650);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Pinned values sequence on larger screens (scroll = timeline through the values)
  useEffect(() => {
    if (!canPin || reducedMotion || !valuesSectionRef.current) return;

    const ctx = gsap.context(() => {
      const total = ABOUT_DATA.values.length;
      gsap.to({}, {
        scrollTrigger: {
          trigger: valuesSectionRef.current,
          start: 'top top',
          end: `+=${(total - 1) * VALUE_SCROLL_STEP}`,
          pin: true,
          scrub: 0.3,
          onRefresh: (self) => {
            pinStartRef.current = self.start;
          },
          onUpdate: (self) => {
            const idx = Math.min(total - 1, Math.floor(self.progress * total));
            setActiveValueIdx(idx);
          },
        },
      });
    }, valuesSectionRef);

    return () => ctx.revert();
  }, [canPin, reducedMotion]);

  const goToValue = (idx) => {
    if (pinStartRef.current == null) return;
    const target = pinStartRef.current + idx * VALUE_SCROLL_STEP + 8;
    if (window.lenis && typeof window.lenis.scrollTo === 'function') {
      window.lenis.scrollTo(target);
    } else {
      window.scrollTo({ top: target, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  // Play founder video only when in view, pause off-screen
  useEffect(() => {
    const video = videoRef.current;
    const container = videoContainerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = true;
          setIsMuted(true);
          video
            .play()
            .then(() => {
              setIsPlaying(true);
              setHasEnded(false);
            })
            .catch(() => {
              setIsPlaying(false);
            });
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      if (video.ended) video.currentTime = 0;
      video.play();
      setIsPlaying(true);
      setHasEnded(false);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play();
    setIsPlaying(true);
    setHasEnded(false);
  };

  const activeValue = ABOUT_DATA.values[activeValueIdx] || ABOUT_DATA.values[0];
  const videoBtn =
    'flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-midnight/70 text-white ring-1 ring-white/25 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-95 motion-reduce:transform-none motion-reduce:transition-none';

  return (
    <>
      <Helmet>
        <title>About Us | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Meet 11 11 Digital Solutions: one team in Tamil Nadu for your website, ads, reels and videos."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
        eyebrow={ABOUT_DATA.hero.eyebrow}
        title={ABOUT_DATA.hero.title}
        intro={ABOUT_DATA.hero.intro}
        shape="orbit"
        image={teamMeetingImg}
        imageAlt="The 11 11 Digital Solutions team in a planning meeting"
        imageCaption="Websites · Ads · Videos"
      />

      {/* Story */}
      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-16 text-white sm:py-24">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-6 select-none font-display text-[11rem] font-extrabold leading-none tracking-tighter text-white/[0.05]"
        >
          11
        </span>
        <div className="relative grid w-full grid-cols-1 items-start gap-10 px-[clamp(1.25rem,4vw,4.5rem)] lg:grid-cols-12 lg:gap-14">
          <FadeUp className="lg:sticky lg:top-32 lg:col-span-5">
            <Eyebrow dark>{ABOUT_DATA.story.eyebrow}</Eyebrow>
            <LetterStream as="h2" className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
              {ABOUT_DATA.story.heading}
            </LetterStream>
            <span
              aria-hidden="true"
              className="mt-7 block h-1 w-20 rounded-full bg-[linear-gradient(90deg,#146C7E,#A9CBDD)]"
            />
            <figure className="group relative mt-9 aspect-[16/10] overflow-hidden rounded-[28px] border border-steel/25 bg-navy shadow-[0_36px_76px_-36px_rgba(0,0,0,0.8)] lg:aspect-[4/3]">
              <img
                src={heroTeamImg}
                alt="The 11 11 team working together across web, marketing and video"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] motion-reduce:transform-none motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(14,34,56,0.72)_100%)]"
              />
              <figcaption className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] truncate rounded-full bg-white/15 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/30 backdrop-blur-md sm:bottom-5 sm:left-5">
                All Under One Roof
              </figcaption>
            </figure>
          </FadeUp>
          <StaggerGroup className="space-y-5 lg:col-span-7">
            {ABOUT_DATA.story.paragraphs.map((p, idx) => (
              <StaggerItem key={idx}>
                <p
                  className={`font-body leading-relaxed text-steel/95 ${
                    idx === 0 ? 'text-lg font-medium text-white/95 sm:text-xl' : 'text-base sm:text-lg'
                  }`}
                >
                  {p}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Values: pinned scroll sequence on desktop, stacked cards otherwise */}
      {canPin && !reducedMotion ? (
        <section
          ref={valuesSectionRef}
          data-theme={activeValueIdx >= 2 ? 'dark' : 'light'}
          className={`relative flex min-h-screen items-center overflow-hidden transition-colors duration-700 ${activeValue.bg} ${activeValue.text}`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 right-4 select-none font-display text-[16rem] font-extrabold leading-none tracking-tighter opacity-[0.07]"
          >
            {activeValue.number}
          </span>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[clamp(1.25rem,4vw,4.5rem)] top-1/2 hidden aspect-[3/4] w-[24%] max-w-sm -translate-y-1/2 overflow-hidden rounded-[32px] border border-white/25 bg-midnight shadow-[0_48px_100px_-42px_rgba(14,34,56,0.85)] xl:block"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeValue.word}
                src={VALUE_IMAGERY[activeValueIdx]?.src}
                alt=""
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE.out }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
            <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(14,34,56,0.68)_100%)]" />
            <span className="absolute bottom-5 left-5 font-mono text-xs font-bold tracking-[0.2em] text-white">
              {activeValue.number} · {activeValue.word}
            </span>
          </div>
          <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)] py-20 xl:pr-[27%]">
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <span className="font-mono text-sm font-bold tracking-[0.2em] opacity-80">
                {activeValue.number} / {String(ABOUT_DATA.values.length).padStart(2, '0')}
              </span>
              <span className="h-px w-12 bg-current opacity-30" aria-hidden="true" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] opacity-80">
                What We Stand For
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeValue.word}
                initial={{ opacity: 0, y: 44 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -32 }}
                transition={{ duration: 0.55, ease: EASE.out }}
              >
                <LetterStream as="h2" className="font-display text-6xl font-extrabold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
                  {activeValue.word}
                </LetterStream>
                <p className={`mt-7 max-w-2xl font-body text-lg leading-relaxed sm:text-2xl ${activeValue.muted}`}>
                  {activeValue.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Timeline rail */}
            <div className="mt-14 flex items-center gap-2" role="tablist" aria-label="Our values">
              {ABOUT_DATA.values.map((val, idx) => (
                <button
                  key={val.word}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeValueIdx}
                  aria-label={`${val.number} ${val.word}`}
                  onClick={() => goToValue(idx)}
                  className="group flex min-h-[44px] flex-1 flex-col justify-center gap-2 rounded-xl px-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                >
                  <span
                    className={`h-1 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      idx === activeValueIdx ? 'w-full bg-current opacity-90' : 'w-full bg-current opacity-20 group-hover:opacity-45'
                    }`}
                  />
                  <span
                    className={`font-body text-xs font-semibold uppercase tracking-[0.14em] transition-opacity duration-300 ${
                      idx === activeValueIdx ? 'opacity-90' : 'opacity-45 group-hover:opacity-75'
                    }`}
                  >
                    {val.word}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section data-theme="light" className="bg-[linear-gradient(180deg,#EDF3F7_0%,#A9CBDD_38%,#146C7E_72%,#102A44_100%)] py-16 sm:py-20">
          <div className="w-full px-[clamp(1.25rem,4vw,4.5rem)]">
            <FadeUp className="mb-10">
              <Eyebrow>What We Stand For</Eyebrow>
            </FadeUp>
            <StaggerGroup className="space-y-5">
              {ABOUT_DATA.values.map((val, valIdx) => (
                <StaggerItem key={val.word}>
                  <article
                    className={`group relative overflow-hidden rounded-[28px] border border-white/25 p-7 shadow-[0_20px_50px_-28px_rgba(14,34,56,0.5)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-30px_rgba(14,34,56,0.55)] motion-reduce:transform-none motion-reduce:transition-none sm:p-9 ${val.bg} ${val.text}`}
                  >
                    {VALUE_IMAGERY[valIdx] && (
                      <span className="relative -mx-7 -mt-7 mb-6 block aspect-[21/9] overflow-hidden bg-midnight sm:-mx-9 sm:-mt-9">
                        <img
                          src={VALUE_IMAGERY[valIdx].src}
                          alt={VALUE_IMAGERY[valIdx].alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] motion-reduce:transform-none motion-reduce:transition-none"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(14,34,56,0.5)_100%)]"
                        />
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-4 -top-8 select-none font-display text-[7rem] font-extrabold leading-none opacity-[0.08]"
                    >
                      {val.number}
                    </span>
                    <span className="relative mb-3 block font-mono text-xs font-bold tracking-[0.2em] opacity-75">
                      {val.number}
                    </span>
                    <LetterStream as="h2" className="relative font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                      {val.word}
                    </LetterStream>
                    <p className={`relative mt-3 max-w-xl font-body text-base leading-relaxed ${val.muted}`}>
                      {val.description}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      {/* Founder */}
      <section data-theme="light" className="relative overflow-hidden border-b border-navy/10 bg-surface py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-44 top-32 h-96 w-96 rounded-full bg-steel/25 blur-3xl"
        />
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <FadeUp className="relative space-y-6 lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[44px] border border-teal/25 [mask-image:linear-gradient(135deg,black,transparent_72%)]"
                />
                <TiltCard maxTilt={4}>
                <div className="group relative aspect-[10/11] overflow-hidden rounded-[36px] border border-white/60 bg-cloud shadow-[0_52px_104px_-42px_rgba(14,34,56,0.75)] ring-1 ring-navy/10 sm:aspect-[10/9] lg:aspect-[20/21]">
                  <img
                    src={founderImg}
                    alt={`${ABOUT_DATA.founder.name}, ${ABOUT_DATA.founder.role} of 11 11 Digital Solutions`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#146C7E,#A9CBDD,#C9A24B)]"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-midnight/55 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-white ring-1 ring-white/30 backdrop-blur-md">
                    {ABOUT_DATA.founder.eyebrow}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(14,34,56,0.72)_100%)]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-white">
                    <div>
                      <div className="font-display text-xl font-bold tracking-[-0.02em]">{ABOUT_DATA.founder.name}</div>
                      <div className="mt-0.5 font-body text-sm text-steel">{ABOUT_DATA.founder.role}</div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 font-body text-[11px] font-semibold backdrop-blur-md ring-1 ring-white/25">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {ABOUT_DATA.founder.location}
                    </span>
                  </div>
                </div>
                </TiltCard>
              </div>

              <div
                ref={videoContainerRef}
                className="group relative overflow-hidden rounded-[28px] border border-steel/25 bg-navy shadow-[0_32px_70px_-34px_rgba(0,0,0,0.8)]"
              >
                <video
                  ref={videoRef}
                  src="/founder-video/founder_intro.mp4"
                  poster={founderImg}
                  preload="metadata"
                  muted={isMuted}
                  playsInline
                  onEnded={() => {
                    setIsPlaying(false);
                    setHasEnded(true);
                  }}
                  className="aspect-video w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(14,34,56,0.65))]"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePlayPause}
                      aria-label={isPlaying ? 'Pause founder video' : 'Play founder video'}
                      className={videoBtn}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
                    </button>
                    {hasEnded && (
                      <button
                        type="button"
                        onClick={handleReplay}
                        aria-label="Replay founder video"
                        className={videoBtn}
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? 'Unmute founder video' : 'Mute founder video'}
                    className={videoBtn}
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </FadeUp>

            <div className="lg:col-span-6">
              <FadeUp>
                <Eyebrow>{ABOUT_DATA.founder.eyebrow}</Eyebrow>
                <LetterStream as="h2" className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-navy sm:text-4xl lg:text-[2.75rem]">
                  {ABOUT_DATA.founder.headline}
                </LetterStream>
              </FadeUp>

              <FadeUp delay={0.08}>
                <blockquote className="relative mt-8 rounded-[28px] border border-steel/40 bg-cloud/70 p-7 sm:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] font-display text-2xl font-bold leading-none text-white shadow-[0_14px_30px_-12px_rgba(29,53,80,0.8)]"
                  >
                    &ldquo;
                  </span>
                  <p className="font-display text-lg font-semibold leading-relaxed tracking-[-0.01em] text-navy sm:text-xl">
                    {ABOUT_DATA.founder.quote}
                  </p>
                </blockquote>
              </FadeUp>

              <StaggerGroup className="mt-8 space-y-4">
                {ABOUT_DATA.founder.letter.map((para, idx) => (
                  <StaggerItem key={idx}>
                    <p className="font-body text-base leading-relaxed text-navy/80">{para}</p>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <FadeUp delay={0.1} className="mt-9 flex items-center gap-4 border-t border-navy/10 pt-7">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#146C7E,#1D3550)] font-display text-sm font-extrabold tracking-tight text-white shadow-[0_16px_34px_-14px_rgba(29,53,80,0.85)]"
                >
                  11·11
                </span>
                <div>
                  <div className="font-display text-lg font-bold tracking-[-0.02em] text-navy">
                    {ABOUT_DATA.founder.name}
                  </div>
                  <div className="font-body text-sm text-navy/70">
                    {ABOUT_DATA.founder.role} · {ABOUT_DATA.founder.location}
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery strip: inside the studio (marquee, hover to pause/zoom) */}
      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-14 text-white sm:py-20">
        <div className="relative w-full mb-9 px-[clamp(1.25rem,4vw,4.5rem)]">
          <FadeUp>
            <Eyebrow dark>Inside Our Studio</Eyebrow>
            <LetterStream as="h2" className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-4xl">
              A look inside our studio.
            </LetterStream>
          </FadeUp>
        </div>
        {reducedMotion ? (
          <div className="relative grid w-full grid-cols-1 gap-4 px-[clamp(1.25rem,4vw,4.5rem)] sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((frame) => (
              <figure
                key={frame.label}
                className="group relative aspect-[4/3] overflow-hidden rounded-[28px] border border-steel/25 bg-navy shadow-[0_32px_70px_-34px_rgba(0,0,0,0.8)]"
              >
                <img
                  src={frame.src}
                  alt={frame.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(14,34,56,0.72)_100%)]"
                />
                <figcaption className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] truncate rounded-full bg-white/15 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/30 backdrop-blur-md">
                  {frame.label}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="relative [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
            <style>{`@keyframes about-gallery-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
            <div className="flex w-max gap-4 pr-4 [animation:about-gallery-marquee_48s_linear_infinite] hover:[animation-play-state:paused] sm:gap-5 sm:pr-5">
              {[...GALLERY, ...GALLERY].map((frame, idx) => (
                <figure
                  key={`${frame.label}-${idx}`}
                  aria-hidden={idx >= GALLERY.length}
                  className="group relative aspect-[4/3] w-[17rem] shrink-0 overflow-hidden rounded-[28px] border border-steel/25 bg-navy shadow-[0_36px_76px_-36px_rgba(0,0,0,0.85)] sm:w-[24rem]"
                >
                  <img
                    src={frame.src}
                    alt={idx >= GALLERY.length ? '' : frame.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.09] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(14,34,56,0.74)_100%)] opacity-90 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                  <figcaption className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] truncate rounded-full bg-white/15 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/30 backdrop-blur-md sm:bottom-5 sm:left-5">
                    {frame.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
        {/* Tools marquee — same dark section as the gallery above */}
        <div className="relative mt-14 border-t border-white/10 pt-12 sm:mt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/3 top-0 h-56 w-96 rounded-full bg-teal/20 blur-3xl"
        />
        <div className="relative w-full mb-8 px-[clamp(1.25rem,4vw,4.5rem)]">
          <Eyebrow dark>Tools of Our Trade</Eyebrow>
        </div>
        {reducedMotion ? (
          <div className="relative flex w-full flex-wrap gap-3 px-[clamp(1.25rem,4vw,4.5rem)]">
            {ABOUT_DATA.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-steel/25 bg-navy/60 px-4 py-2 font-body text-sm font-medium text-white"
              >
                {tool}
              </span>
            ))}
          </div>
        ) : (
          <div className="relative [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <style>{`@keyframes about-tools-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
            <div className="flex w-max gap-3 pr-3 [animation:about-tools-marquee_36s_linear_infinite] hover:[animation-play-state:paused]">
              {[...ABOUT_DATA.tools, ...ABOUT_DATA.tools].map((tool, idx) => (
                <span
                  key={`${tool}-${idx}`}
                  aria-hidden={idx >= ABOUT_DATA.tools.length}
                  className="shrink-0 rounded-full border border-steel/25 bg-navy/60 px-5 py-2.5 font-body text-sm font-medium text-white transition-colors duration-300 hover:border-steel/60 hover:bg-teal/40"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}
        </div>
      </section>

      <FreeAuditCTA />
    </>
  );
};

export default About;
