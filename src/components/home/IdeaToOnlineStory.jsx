import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, SkipForward, Play, TrendingUp } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AmbientBackground, Eyebrow, GRADIENT_TEXT, ShineSweep } from '@/components/home/premium';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { EASE } from '@/lib/motion';

import craftWeb from '@/assets/crafts/craft-web.jpg';
import craftMarketing from '@/assets/crafts/craft-marketing.jpg';
import craftReels from '@/assets/crafts/craft-reels.jpg';
import craftEditing from '@/assets/crafts/craft-editing.jpg';

const SCENES = [
  {
    step: '01',
    title: 'First Sketch',
    caption: 'Every project starts with a simple plan: what goes where, and why.',
    image: null,
  },
  {
    step: '02',
    title: 'Designed for You',
    caption: 'Colours, fonts and layouts come together, made to fit your brand.',
    image: craftWeb,
  },
  {
    step: '03',
    title: 'Perfect on Phones',
    caption: 'Most customers will see you on a phone. So we design for phones first.',
    image: craftWeb,
  },
  {
    step: '04',
    title: 'Reels and Ads',
    caption: 'Short videos and smart ads bring people to your website.',
    image: craftReels,
  },
  {
    step: '05',
    title: 'Ready to Grow',
    caption: 'Website, ads and videos, all working together for you.',
    image: craftMarketing,
  },
];

export default function IdeaToOnlineStory() {
  const sectionRef = useRef(null);
  const [activeScene, setActiveScene] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.to({}, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=2400',
          pin: true,
          scrub: 0.4,
          refreshPriority: 2,
          onUpdate: (self) => {
            const idx = Math.min(SCENES.length - 1, Math.floor(self.progress * SCENES.length));
            setActiveScene(idx);
          },
        },
      });
    });
    return () => mm.revert();
  }, [reducedMotion]);

  const handleSkip = () => {
    const next = document.getElementById('section-work');
    if (!next) return;
    if (window.lenis && typeof window.lenis.scrollTo === 'function') {
      window.lenis.scrollTo(next);
    } else {
      next.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isDesktop || reducedMotion) {
    return (
      <section data-theme="light" className="relative overflow-x-clip border-b border-navy/10 bg-gradient-to-b from-white to-cloud/70 py-20 sm:py-24">
        <AmbientBackground variant="light" />
        <div className="relative w-full space-y-10 px-[clamp(1.25rem,4vw,4.5rem)]">
          <FadeUp>
            <Eyebrow className="mb-4">How It Happens</Eyebrow>
            <LetterStream as="h2" className="font-display text-3xl font-extrabold tracking-[-0.025em] text-midnight sm:text-4xl">
              From your idea to <span className={GRADIENT_TEXT}>online.</span>
            </LetterStream>
          </FadeUp>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SCENES.map((scene, i) => (
              <FadeUp key={scene.step} delay={(i % 2) * 0.1} y={28} className={i === SCENES.length - 1 ? 'sm:col-span-2' : ''}>
                <div className="group relative h-full overflow-hidden rounded-[24px] border border-navy/10 bg-white shadow-[0_18px_44px_-20px_rgba(29,53,80,0.35)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_56px_-22px_rgba(29,53,80,0.45)]">
                  {scene.image && (
                    <div className="relative h-32 overflow-hidden sm:h-36">
                      <img src={scene.image} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110" />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 font-display text-sm font-extrabold tracking-widest text-white">
                        {scene.step}
                      </span>
                    </div>
                  )}
                  <div className="space-y-1.5 p-6">
                    {!scene.image && (
                      <span className="font-display text-xs font-extrabold tracking-widest text-teal">{scene.step}</span>
                    )}
                    <h3 className="font-display text-xl font-bold text-navy">{scene.title}</h3>
                    <p className="font-body text-sm leading-relaxed text-navy/75">{scene.caption}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-body text-sm font-bold text-white shadow-brand-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-midnight"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    );
  }

  const current = SCENES[activeScene] || SCENES[0];
  const isPhone = activeScene >= 2 && activeScene < 4;
  const showSurrounding = activeScene >= 3;
  const isDesigned = activeScene >= 1;

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden border-b border-navy/10 bg-gradient-to-b from-white via-cloud/60 to-white py-12"
    >
      <AmbientBackground variant="light" />
      <div className="relative w-full space-y-8 px-[clamp(1.25rem,4vw,4.5rem)]">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Eyebrow className="mb-3">How It Happens</Eyebrow>
            <LetterStream as="h2" className="font-display text-4xl font-extrabold tracking-[-0.025em] text-midnight lg:text-5xl">
              From your idea to <span className={GRADIENT_TEXT}>online.</span>
            </LetterStream>
          </div>
          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white/80 px-4 py-2 font-body text-xs font-bold text-navy backdrop-blur-md transition-all duration-300 hover:border-teal hover:text-teal"
          >
            Skip
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Visual stage */}
        <div className="relative flex h-[400px] items-center justify-center overflow-hidden rounded-[28px] border border-navy/10 bg-gradient-to-br from-cloud via-white to-[#EDF3F7] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_36px_72px_-36px_rgba(29,53,80,0.45)]">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(29,53,80,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(29,53,80,0.045) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)',
            }}
          />
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/20 blur-[70px]" />

          {/* Surrounding cards (scene 4+) */}
          <div className={`absolute left-10 top-10 z-20 w-36 overflow-hidden rounded-3xl bg-midnight shadow-[0_28px_56px_-20px_rgba(14,34,56,0.65)] ring-1 ring-white/25 transition-all duration-700 ${showSurrounding ? 'translate-x-0 rotate-[-3deg] opacity-100' : 'pointer-events-none -translate-x-10 opacity-0'}`}>
            <div className="relative aspect-[4/5]">
              <img src={craftReels} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3">
                <div>
                  <div className="font-body text-[10px] font-bold tracking-[0.16em] text-steel">9:16 REEL</div>
                  <div className="font-display text-sm font-bold text-white">Your Story</div>
                </div>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal">
                  <Play className="ml-0.5 h-3 w-3 fill-white text-white" />
                </span>
              </div>
            </div>
          </div>

          <div className={`absolute bottom-10 right-10 z-20 w-44 overflow-hidden rounded-3xl bg-midnight shadow-[0_28px_56px_-20px_rgba(14,34,56,0.65)] ring-1 ring-white/20 transition-all delay-100 duration-700 ${showSurrounding ? 'translate-x-0 rotate-[2.5deg] opacity-100' : 'pointer-events-none translate-x-10 opacity-0'}`}>
            <div className="relative aspect-[4/3]">
              <img src={craftEditing} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <div className="flex items-center gap-1.5 font-body text-[10px] font-bold tracking-[0.16em] text-steel">
                  <TrendingUp className="h-3 w-3" /> CAMPAIGN
                </div>
                <div className="font-display text-sm font-bold text-white">Meta &amp; Google Ads</div>
              </div>
            </div>
          </div>

          {/* Morphing frame: wireframe -> desktop -> phone -> launch */}
          <div
            className={`group relative z-10 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isPhone ? 'h-80 w-52 rounded-[2.2rem]' : 'h-72 w-[480px] rounded-[24px]'
            } ${
              isDesigned
                ? 'bg-midnight shadow-[0_44px_88px_-32px_rgba(14,34,56,0.75)] ring-1 ring-white/25'
                : 'border-2 border-dashed border-navy/35 bg-white/60 backdrop-blur-sm'
            }`}
          >
            {isDesigned ? (
              <>
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    initial={{ opacity: 0, scale: 1.12 }}
                    animate={{ opacity: 1, scale: 1.02 }}
                    exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 0.6, ease: EASE.out }, scale: { duration: 2.4, ease: 'linear' } }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-transparent to-midnight/30" />
                <ShineSweep />
                <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 px-4 py-3">
                  <span className="h-2 w-2 rounded-full bg-white/60" />
                  <span className="h-2 w-2 rounded-full bg-white/40" />
                  <span className="ml-2 rounded-full bg-midnight/50 px-3 py-0.5 font-body text-[10px] font-semibold text-white/90 backdrop-blur-md">
                    1111digital.in
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 z-10 p-4">
                  <div className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-steel">
                    {isPhone ? 'On a Phone' : activeScene === SCENES.length - 1 ? 'Live and Growing' : 'On a Computer'}
                  </div>
                  <div className="font-display text-lg font-bold text-white">{current.title}</div>
                </div>
              </>
            ) : (
              <div className="flex h-full flex-col justify-between p-5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-navy/30" />
                  <span className="h-2 w-2 rounded-full bg-navy/30" />
                  <span className="ml-2 h-3 w-32 rounded-full border border-dashed border-navy/30" />
                </div>
                <div className="my-auto space-y-3">
                  <div className="h-6 w-3/4 rounded-md border border-dashed border-navy/40" />
                  <div className="h-3.5 w-full rounded border border-dashed border-navy/30" />
                  <div className="h-3.5 w-5/6 rounded border border-dashed border-navy/30" />
                  <div className="h-9 w-28 rounded-full border border-dashed border-navy/40" />
                </div>
                <div className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-navy/50">
                  Wireframe
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Caption + progress */}
        <div className="flex items-center justify-between gap-6">
          <div className="min-h-[64px] space-y-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: EASE.out }}
              >
                <div className="font-body text-xs font-bold uppercase tracking-[0.2em] text-teal">
                  {current.step} / 05 · {current.title}
                </div>
                <p className="font-body text-lg font-medium text-navy">{current.caption}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex shrink-0 items-center gap-5">
            <div className="flex items-center gap-1.5" aria-label="Story progress">
              {SCENES.map((s, idx) => (
                <span
                  key={s.step}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    idx === activeScene ? 'w-9 bg-gradient-to-r from-teal to-navy' : idx < activeScene ? 'w-2 bg-teal/60' : 'w-2 bg-steel'
                  }`}
                />
              ))}
            </div>
            {activeScene === SCENES.length - 1 && (
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 font-body text-sm font-bold text-white shadow-brand-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-midnight"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
