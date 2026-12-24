import React, { useState, useEffect, useRef } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Sliders, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DeviceMockup } from '@/components/ui/DeviceMockup';
import { HeroRibbonAccent } from '@/components/home/HeroRibbonAccent';
import { gsap } from '@/lib/gsap';
import { DURATION, EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

import craftWeb from '@/assets/crafts/craft-web.jpg';
import craftReels from '@/assets/crafts/craft-reels.jpg';
import craftEditing from '@/assets/crafts/craft-editing.jpg';

const ROTATING_WORDS = ['Websites', 'Campaigns', 'Reels', 'Edits'];

export const HeroSection = () => {
  const outletContext = useOutletContext() || {};
  const [heroReady, setHeroReady] = useState(Boolean(outletContext.heroReady));
  const [wordIndex, setWordIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [isTouch, setIsTouch] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const collageRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  const card4Ref = useRef(null);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window);
  }, []);

  // Sync with RootLayout heroReady or preloader-exit event
  useEffect(() => {
    if (outletContext.heroReady) {
      setHeroReady(true);
    }
    const handleExit = () => setHeroReady(true);
    window.addEventListener('1111:preloader-exit', handleExit);
    // Fallback if preloader was already skipped
    const fallback = setTimeout(() => setHeroReady(true), 2500);
    return () => {
      window.removeEventListener('1111:preloader-exit', handleExit);
      clearTimeout(fallback);
    };
  }, [outletContext.heroReady]);

  // Pause animations when hero is off screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Rotate word without shifting layout
  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [prefersReducedMotion, isInView]);

  // Scroll-driven spread apart & headline upward drift (GSAP + ctx.revert)
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      const cards = [
        { ref: card1Ref.current, x: -30, y: -25 },
        { ref: card2Ref.current, x: 35, y: -20 },
        { ref: card3Ref.current, x: -25, y: 30 },
        { ref: card4Ref.current, x: 30, y: 25 },
      ];

      cards.forEach(({ ref, x, y }) => {
        if (!ref) return;
        gsap.to(ref, {
          x,
          y,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || isTouch || !isInView || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  const shouldAnimate = heroReady && isInView && !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="section-hero"
      data-theme="light"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] flex flex-col justify-center bg-cloud text-text pt-20 sm:pt-28 pb-12 sm:pb-16 overflow-hidden border-b border-navy/10"
    >
      {/* Very Faint Giant 11 11 Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <span
          className="font-display font-extrabold text-[38vw] sm:text-[28vw] leading-none tracking-tighter text-navy"
          style={{ opacity: 0.04 }}
        >
          11 11
        </span>
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* LEFT COLUMN: Eyebrow, Headline, Copy & CTAs */}
        <div ref={headlineRef} className="lg:col-span-6 flex flex-col items-start">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-navy/15 shadow-sm mb-4 sm:mb-6">
            <span className="w-2 h-2 rounded-full bg-teal" />
            <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-muted">
              Digital Agency
            </span>
          </div>

          {/* Masked Headline Lines */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-display font-extrabold tracking-tight leading-[1.04] text-midnight mb-4 sm:mb-5">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={heroReady ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                transition={{ duration: DURATION.base, ease: EASE.out }}
              >
                Precision meets
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-gradient"
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={heroReady ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                transition={{ duration: DURATION.base, delay: 0.1, ease: EASE.out }}
              >
                passion.
              </motion.span>
            </span>
          </h1>

          {/* Rotating Word Line (fixed width container prevents layout shift) */}
          <div className="flex items-center gap-2 text-sm sm:text-base font-mono font-bold text-navy mb-3 sm:mb-4">
            <span className="text-muted">Crafting</span>
            <span className="relative inline-flex items-center justify-start w-[110px] h-6 overflow-hidden text-teal">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_WORDS[wordIndex]}
                  initial={prefersReducedMotion ? false : { y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { y: -14, opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE.out }}
                  className="absolute left-0"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          {/* Short Description */}
          <p className="text-sm sm:text-base lg:text-lg text-muted max-w-xl leading-relaxed mb-6 sm:mb-8">
            Custom websites, performance marketing, viral reels and cinematic video editing built for ambitious brands.
          </p>

          {/* Two Action Buttons (Primary visible on 360x700 without scrolling) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Link to="/contact" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto justify-center shadow-brand-glow">
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
            <Link to="/work" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto justify-center">
                <span>View Our Work</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: Layered Collage (4 cards on desktop, 2-card simple collage on mobile) */}
        <div ref={collageRef} className="lg:col-span-6 relative">
          {/* Flowing SVG Ribbon Behind Collage */}
          <svg
            aria-hidden="true"
            viewBox="0 0 500 380"
            fill="none"
            className="hidden lg:block pointer-events-none absolute -inset-6 w-[112%] h-[112%] z-0 opacity-60"
          >
            <motion.path
              d="M20 310 C 120 260, 160 90, 270 140 C 370 185, 390 40, 480 70"
              stroke="#507F91"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={
                heroReady
                  ? {
                      pathLength: 1,
                      opacity: 0.7,
                      y: shouldAnimate ? [0, -6, 0] : 0,
                    }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                pathLength: { duration: 1.2, ease: EASE.out },
                y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              }}
            />
            <motion.path
              d="M40 340 C 150 290, 190 120, 300 170 C 400 215, 410 70, 490 100"
              stroke="#A8C4DB"
              strokeWidth="2"
              strokeLinecap="round"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={
                heroReady
                  ? {
                      pathLength: 1,
                      opacity: 0.85,
                      y: shouldAnimate ? [0, 6, 0] : 0,
                    }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                pathLength: { duration: 1.3, delay: 0.15, ease: EASE.out },
                y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              }}
            />
          </svg>

          {/* Desktop 4-Card Layered Collage */}
          <div className="hidden lg:grid grid-cols-12 gap-4 relative z-10 items-center">
            {/* Card 1: Browser Mockup (Main Hero Image - Eagerly Loaded) */}
            <motion.div
              ref={card1Ref}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 40, scale: 0.92 }}
              animate={
                heroReady
                  ? {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      x: mouseOffset.x * -18,
                    }
                  : { opacity: 0, y: 40, scale: 0.92 }
              }
              transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.1 }}
              className="col-span-8"
            >
              <DeviceMockup type="laptop" title="1111digital.in" className="shadow-[0_20px_50px_rgba(22,32,55,0.2)]">
                <img
                  src={craftWeb}
                  alt="Custom Website Architecture"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </DeviceMockup>
            </motion.div>

            {/* Card 2: Vertical Reel Frame */}
            <motion.div
              ref={card2Ref}
              initial={prefersReducedMotion ? false : { opacity: 0, y: -35, scale: 0.9 }}
              animate={
                heroReady
                  ? {
                      opacity: 1,
                      y: shouldAnimate ? [0, -8, 0] : 0,
                      scale: 1,
                      x: mouseOffset.x * 22,
                    }
                  : { opacity: 0, y: -35, scale: 0.9 }
              }
              transition={{
                opacity: { duration: 0.5, delay: 0.2 },
                scale: { type: 'spring', stiffness: 120, damping: 18, delay: 0.2 },
                y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="col-span-4 rounded-2xl overflow-hidden bg-midnight border border-steel/25 shadow-[0_18px_40px_rgba(22,32,55,0.22)] aspect-[9/14] relative"
            >
              <img
                src={craftReels}
                alt="Vertical Reels Production"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="text-[10px] font-mono uppercase tracking-wider text-steel">9:16 Reel</span>
                <span className="w-7 h-7 rounded-full bg-teal flex items-center justify-center">
                  <Play className="w-3 h-3 fill-white text-white ml-0.5" />
                </span>
              </div>
            </motion.div>

            {/* Card 3: Editing Timeline */}
            <motion.div
              ref={card3Ref}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 35, scale: 0.92 }}
              animate={
                heroReady
                  ? {
                      opacity: 1,
                      y: shouldAnimate ? [0, 7, 0] : 0,
                      scale: 1,
                      x: mouseOffset.x * 16,
                    }
                  : { opacity: 0, y: 35, scale: 0.92 }
              }
              transition={{
                opacity: { duration: 0.5, delay: 0.28 },
                scale: { type: 'spring', stiffness: 120, damping: 18, delay: 0.28 },
                y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="col-span-6 rounded-2xl overflow-hidden bg-midnight border border-steel/25 shadow-[0_18px_40px_rgba(22,32,55,0.2)] p-3 text-white"
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-steel mb-2">
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-3 h-3" /> TIMELINE 4K
                </span>
                <span>24 FPS</span>
              </div>
              <div className="rounded-xl overflow-hidden aspect-[16/9]">
                <img
                  src={craftEditing}
                  alt="Cinema Editing Timeline"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Card 4: Illustrative Marketing Chart (no figures) */}
            <motion.div
              ref={card4Ref}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 40, scale: 0.92 }}
              animate={
                heroReady
                  ? {
                      opacity: 1,
                      y: shouldAnimate ? [0, -6, 0] : 0,
                      scale: 1,
                      x: mouseOffset.x * -14,
                    }
                  : { opacity: 0, y: 40, scale: 0.92 }
              }
              transition={{
                opacity: { duration: 0.5, delay: 0.35 },
                scale: { type: 'spring', stiffness: 120, damping: 18, delay: 0.35 },
                y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="col-span-6 rounded-2xl bg-surface border border-navy/15 shadow-[0_18px_40px_rgba(44,62,93,0.12)] p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-teal" /> Growth Trajectory
                </span>
                <span className="w-2 h-2 rounded-full bg-teal" />
              </div>
              <svg viewBox="0 0 220 75" className="w-full h-16" fill="none" aria-hidden="true">
                <path
                  d="M 8 64 C 50 58, 85 48, 125 32 C 160 18, 185 12, 212 8"
                  stroke="#507F91"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M 8 68 L 212 68"
                  stroke="#A8C4DB"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </svg>
            </motion.div>
          </div>

          {/* Mobile Simple 2-Card Collage (no pointer effects) */}
          <div className="grid grid-cols-2 gap-3 lg:hidden mt-2">
            <div className="rounded-2xl overflow-hidden bg-midnight border border-steel/25 shadow-md aspect-[4/3]">
              <img
                src={craftWeb}
                alt="Custom Website Architecture"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden bg-midnight border border-steel/25 shadow-md aspect-[4/3] relative">
              <img
                src={craftReels}
                alt="Vertical Reels Production"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2.5 text-[10px] font-mono text-steel uppercase">
                Reels &amp; Edits
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
