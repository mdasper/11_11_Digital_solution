import React, { useState, useEffect, useRef } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from 'framer-motion';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { AmbientBackground, ShineSweep } from '@/components/home/premium';
import { LetterStream } from '@/components/motion/LetterStream';
import logoLight from '@/assets/logo-light-enhanced.png';
import { PROJECTS } from '@/data/projects';
import { DURATION, EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

import heroTeamDesktopImg from '@/assets/unique/c-hero-team-desktop.jpg';
import heroTeamMobileImg from '@/assets/unique/c-hero-team-mobile.jpg';
import heroWebdesignDesktopImg from '@/assets/unique/c-hero-webdesign-desktop.jpg';
import heroWebdesignMobileImg from '@/assets/unique/c-hero-webdesign-mobile.jpg';
import heroReelsDesktopImg from '@/assets/unique/c-hero-reels-desktop.jpg';
import heroReelsMobileImg from '@/assets/unique/c-hero-reels-mobile.jpg';

const ROTATING_WORDS = ['Websites', 'Ads', 'Reels', 'Videos'];

/* Real-photo hero mosaic: the team at work, a website being sketched and
   a reel being filmed. The "Now making" switcher stays in sync with the
   rotating headline word. */
function CraftingSwitcher({ activeIndex, onSelect, reducedMotion }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4 sm:p-5">
      <div className="min-w-0">
        <div className="font-body text-[10px] font-bold uppercase tracking-[0.22em] text-steel">
          Now making
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={ROTATING_WORDS[activeIndex]}
            initial={reducedMotion ? false : { y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? undefined : { y: -10, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE.out }}
            className="font-display text-base font-bold text-white sm:text-lg"
          >
            {ROTATING_WORDS[activeIndex]}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex shrink-0 gap-1.5 pb-1" role="tablist" aria-label="Hero showcase">
        {ROTATING_WORDS.map((word, i) => (
          <button
            key={word}
            type="button"
            role="tab"
            aria-selected={i === activeIndex}
            aria-label={`Show ${word}`}
            onClick={() => onSelect(i)}
            className="group/bar py-1.5"
          >
            <span
              className={`block h-1 rounded-full transition-all duration-500 ${
                i === activeIndex ? 'w-7 bg-white' : 'w-3.5 bg-white/35 group-hover/bar:bg-white/70'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function PhotoLabel({ children, className = '' }) {
  return (
    <span
      className={`absolute z-10 inline-flex items-center gap-1.5 rounded-full bg-midnight/55 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.18em] text-steel backdrop-blur-md ${className}`}
    >
      {children}
    </span>
  );
}

export const HeroSection = () => {
  const outletContext = useOutletContext() || {};
  const [heroReady, setHeroReady] = useState(Boolean(outletContext.heroReady));
  const [wordIndex, setWordIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [isTouch, setIsTouch] = useState(false);
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 16, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 55, damping: 16, mass: 0.6 });
  const laptopX = useTransform(sx, (v) => v * -16);
  const laptopY = useTransform(sy, (v) => v * -10);
  const phoneX = useTransform(sx, (v) => v * 24);
  const phoneY = useTransform(sy, (v) => v * 16);
  const editX = useTransform(sx, (v) => v * 14);
  const orbX = useTransform(sx, (v) => v * 34);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const headlineScrollY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -56]);
  const collageScrollY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 44]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.85], [1, prefersReducedMotion ? 1 : 0.25]);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window);
  }, []);

  useEffect(() => {
    if (outletContext.heroReady) setHeroReady(true);
    const handleExit = () => setHeroReady(true);
    window.addEventListener('1111:preloader-exit', handleExit);
    const fallback = setTimeout(() => setHeroReady(true), 2500);
    return () => {
      window.removeEventListener('1111:preloader-exit', handleExit);
      clearTimeout(fallback);
    };
  }, [outletContext.heroReady]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;
    const interval = setInterval(
      () => setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length),
      2600
    );
    return () => clearInterval(interval);
  }, [prefersReducedMotion, isInView]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || isTouch || !isInView || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const shouldAnimate = heroReady && isInView && !prefersReducedMotion;
  const float = (distance, duration, delay = 0) =>
    shouldAnimate
      ? { animate: { y: [0, distance, 0] }, transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' } }
      : {};

  const fadeIn = (delay) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 22 },
    animate: heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    transition: { duration: DURATION.base, delay, ease: EASE.out },
  });

  return (
    <section
      ref={sectionRef}
      id="section-hero"
      data-theme="light"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="noise relative flex min-h-[100svh] flex-col overflow-hidden border-b border-navy/10 bg-[linear-gradient(165deg,#FFFFFF_0%,#EDF3F7_45%,#DCE9F1_100%)] text-text"
    >
      <AmbientBackground variant="light" />

      <motion.div
        aria-hidden="true"
        style={{ x: orbX }}
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
      >
        <span className="font-display text-[42vw] font-extrabold leading-none tracking-tighter text-navy/[0.05] sm:text-[30vw]">
          11 11
        </span>
      </motion.div>

      <motion.div
        style={{ opacity: fadeOut }}
        className="relative z-10 grid w-full flex-1 grid-cols-1 items-center gap-10 px-[clamp(1.25rem,4vw,4.5rem)] pb-10 pt-28 sm:pt-32 lg:grid-cols-12 lg:pt-28 lg:gap-8 lg:pb-6"
      >
        <motion.div style={{ y: headlineScrollY }} className="flex flex-col items-start lg:col-span-6">
          <motion.div {...fadeIn(0.05)}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-navy/10 bg-white/90 py-1.5 pl-3.5 pr-4 shadow-[0_6px_20px_-8px_rgba(29,53,80,0.3)] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute h-full w-full animate-ping rounded-full bg-teal opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-teal" />
              </span>
              <span className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-navy">
                Grow Online
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-navy/15" />
              <span className="hidden font-body text-[11px] font-semibold tracking-wide text-muted sm:inline">
                Websites · Ads · Reels
              </span>
            </span>
          </motion.div>

          <h1 className="mb-5 mt-6 font-display text-[2.9rem] font-extrabold leading-[0.98] tracking-[-0.03em] text-navy-deep sm:text-6xl lg:text-[4.6rem] xl:text-[5.4rem]">
            <LetterStream as="span" active={heroReady} delay={0.08} className="block pb-1">
              We make brands
            </LetterStream>
            <span className="relative inline-block pb-2">
              <LetterStream as="span" active={heroReady} delay={0.38} className="block">
                <span className="serif-accent bg-gradient-to-r from-[#146C7E] via-[#1B9AAA] to-[#1D3550] bg-clip-text pr-2 text-[1.12em] text-transparent">people remember.</span>
              </LetterStream>
              <svg
                  aria-hidden="true"
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-2.5 w-[4.6em] max-w-full sm:h-3"
                >
                  <motion.path
                    d="M4 10 C 80 3, 200 3, 296 8"
                    fill="none"
                    stroke="#1B9AAA"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={heroReady ? { pathLength: 1, opacity: 0.55 } : { pathLength: 0, opacity: 0 }}
                    transition={{ duration: 0.9, delay: 0.75, ease: EASE.out }}
                  />
                </svg>
            </span>
          </h1>

          <motion.div
            {...fadeIn(0.38)}
            className="mb-4 flex items-center gap-2.5 font-display text-base font-bold text-navy sm:text-lg"
          >
            <span className="font-body font-semibold text-muted">Making</span>
            <span className="relative inline-flex h-7 w-[128px] items-center overflow-hidden text-teal-deep sm:w-[142px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_WORDS[wordIndex]}
                  initial={prefersReducedMotion ? false : { y: 16, opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={prefersReducedMotion ? undefined : { y: -16, opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.32, ease: EASE.out }}
                  className="absolute left-0"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span aria-hidden="true" className="hidden h-px w-14 bg-gradient-to-r from-teal/60 to-transparent sm:block" />
          </motion.div>

          <motion.p {...fadeIn(0.46)} className="mb-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Websites that bring you customers. Ads that reach the right people. Short videos people actually watch.
          </motion.p>

          <motion.div {...fadeIn(0.54)} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Magnetic className="w-full sm:w-auto">
              <Link to="/contact" className="block w-full sm:w-auto">
                <Button variant="primary" size="lg" icon={false} className="w-full justify-center shadow-brand-glow sm:w-auto">
                  <span>Start Your Project</span>
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
            </Magnetic>
            <Link to="/work" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" icon={false} className="w-full justify-center sm:w-auto">
                <span>See Our Work</span>
              </Button>
            </Link>
          </motion.div>

          {/* Trust row — real clients from project data */}
          <motion.div {...fadeIn(0.66)} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="font-body text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
              Recent work for
            </span>
            <span className="flex -space-x-2.5">
              {PROJECTS.map((project) => (
                <img
                  key={project.id}
                  src={project.clientLogo}
                  alt={project.title}
                  loading="lazy"
                  className="h-10 w-10 rounded-full border-2 border-white bg-white object-contain p-1 shadow-[0_6px_16px_-6px_rgba(29,53,80,0.4)] transition-transform duration-300 hover:-translate-y-1"
                />
              ))}
            </span>
            <span className="font-body text-sm font-medium leading-snug text-navy/80">
              {PROJECTS.map((p) => p.title).join(' · ')}
            </span>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: collageScrollY }} className="relative lg:col-span-6">
          {/* Desktop photo mosaic */}
          <div className="relative mx-auto hidden h-[450px] max-w-[680px] lg:block xl:h-[530px] min-[1440px]:h-[600px]">
            <div aria-hidden="true" className="absolute left-[8%] top-[6%] h-[72%] w-[72%] rounded-full bg-teal-vivid/30 blur-[90px]" />

            {/* Large: team at work */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 56, scale: 0.94 }}
              animate={heroReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 56, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 90, damping: 17, delay: 0.25 }}
              className="absolute left-0 top-0 z-10 w-[76%]"
            >
              <motion.div style={{ x: laptopX, y: laptopY }}>
                <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-[28px] bg-midnight ring-1 ring-white/40 shadow-[0_44px_90px_-28px_rgba(14,34,56,0.6)]">
                  <img
                    src={heroTeamDesktopImg}
                    alt="11 11 Digital Solutions team in a meeting, planning a client project together"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-110"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/10 to-transparent" />
                  <ShineSweep />
                  <PhotoLabel className="left-4 top-4">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal" />
                    Our team at work
                  </PhotoLabel>
                  <CraftingSwitcher activeIndex={wordIndex} onSelect={setWordIndex} reducedMotion={prefersReducedMotion} />
                </div>
              </motion.div>
            </motion.div>

            {/* Tall: filming a reel */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -44, rotate: 6 }}
              animate={heroReady ? { opacity: 1, y: 0, rotate: 2.5 } : { opacity: 0, y: -44, rotate: 6 }}
              transition={{ type: 'spring', stiffness: 90, damping: 16, delay: 0.45 }}
              className="absolute right-0 top-10 z-20 w-[36%]"
            >
              <motion.div style={{ x: phoneX, y: phoneY }}>
                <motion.div {...float(-10, 5)}>
                  <div className="group relative aspect-[4/5] overflow-hidden rounded-[26px] bg-midnight ring-1 ring-white/40 shadow-[0_36px_70px_-20px_rgba(14,34,56,0.6)]">
                    <img
                      src={heroReelsDesktopImg}
                      alt="Film crew shooting a vertical reel on a professional camera"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-110"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-midnight/15" />
                    <ShineSweep />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3.5 text-white">
                      <span className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-steel">Reels we film ourselves</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal shadow-[0_8px_20px_-6px_rgba(27,154,170,0.9)] transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-white text-white" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Wide: website wireframe sketch */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 44, rotate: -3 }}
              animate={heroReady ? { opacity: 1, y: 0, rotate: -1.5 } : { opacity: 0, y: 44, rotate: -3 }}
              transition={{ type: 'spring', stiffness: 90, damping: 16, delay: 0.58 }}
              className="absolute bottom-0 left-3 z-20 w-[52%]"
            >
              <motion.div style={{ x: editX }}>
                <motion.div {...float(8, 5.6, 0.4)}>
                  <div className="group relative aspect-[16/10] overflow-hidden rounded-[24px] bg-midnight ring-1 ring-white/40 shadow-[0_32px_64px_-20px_rgba(14,34,56,0.65)]">
                    <img
                      src={heroWebdesignDesktopImg}
                      alt="Designer sketching a website wireframe layout on paper"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-110"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
                    <ShineSweep />
                    <PhotoLabel className="bottom-3.5 left-3.5">From sketch to website</PhotoLabel>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Mobile / tablet photo mosaic — stacked, no overflow */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
            animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE.out }}
            className="min-w-0 lg:hidden"
          >
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[26px] bg-midnight ring-1 ring-white/40 shadow-[0_32px_64px_-24px_rgba(14,34,56,0.6)] sm:aspect-[16/10]">
              <img
                src={heroTeamMobileImg}
                alt="11 11 Digital Solutions team in a meeting, planning a client project together"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-110"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/10 to-transparent" />
              <ShineSweep />
              <PhotoLabel className="left-3.5 top-3.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal" />
                Our team at work
              </PhotoLabel>
              <CraftingSwitcher activeIndex={wordIndex} onSelect={setWordIndex} reducedMotion={prefersReducedMotion} />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4">
              <div className="group relative aspect-[4/3] min-w-0 overflow-hidden rounded-[22px] bg-midnight ring-1 ring-white/40 shadow-[0_24px_48px_-20px_rgba(14,34,56,0.55)]">
                <img
                  src={heroWebdesignMobileImg}
                  alt="Designer sketching a website wireframe layout on paper"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-110"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-transparent" />
                <PhotoLabel className="bottom-2.5 left-2.5">Websites</PhotoLabel>
              </div>
              <div className="group relative aspect-[4/3] min-w-0 overflow-hidden rounded-[22px] bg-midnight ring-1 ring-white/40 shadow-[0_24px_48px_-20px_rgba(14,34,56,0.55)]">
                <img
                  src={heroReelsMobileImg}
                  alt="Film crew shooting a vertical reel on a professional camera"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-110"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-2 font-body text-[10px] font-bold uppercase tracking-[0.16em] text-steel">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal">
                    <Play className="ml-0.5 h-3 w-3 fill-white text-white" />
                  </span>
                  Reels &amp; Edits
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom bar: service switcher + scroll indicator */}
      <motion.div {...fadeIn(0.85)} className="relative z-10 border-t border-navy/10 bg-white/60 backdrop-blur-md">
        <div className="flex w-full items-center justify-between gap-4 px-[clamp(1.25rem,4vw,4.5rem)] py-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-navy/70">
            {ROTATING_WORDS.map((word, i) => (
              <React.Fragment key={word}>
                {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-teal/70" />}
                <button
                  type="button"
                  onClick={() => setWordIndex(i)}
                  aria-pressed={i === wordIndex}
                  className={`py-1 transition-colors duration-300 hover:text-teal ${i === wordIndex ? 'text-teal' : ''}`}
                >
                  {word}
                </button>
              </React.Fragment>
            ))}
          </div>
          <img
            src={logoLight}
            alt="11 11 Digital Solutions"
            className="hidden h-11 w-auto shrink-0 object-contain lg:block"
            loading="lazy"
          />
          <a
            href="#section-manifesto"
            className="group flex shrink-0 items-center gap-2.5 font-body text-[11px] font-bold uppercase tracking-[0.2em] text-navy/70 transition-colors hover:text-teal"
          >
            <span className="hidden sm:inline">Scroll</span>
            <span className="flex h-9 w-6 items-start justify-center rounded-full border border-navy/25 pt-1.5 transition-colors group-hover:border-teal">
              <motion.span
                animate={shouldAnimate ? { y: [0, 8, 0], opacity: [1, 0.3, 1] } : {}}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </motion.span>
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
