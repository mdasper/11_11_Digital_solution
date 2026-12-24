import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import logoImg from '@/assets/logo-light-enhanced.png';
import { LetterStream } from '@/components/motion/LetterStream';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SESSION_KEY = '1111_preloader_seen';
const SERVICES = ['Websites', 'Ads', 'Reels', 'Editing'];

// Deterministic particles: premium depth without random layout shifts.
const PARTICLES = [
  [8, 18, 3, 0], [16, 72, 2, 0.4], [24, 34, 4, 0.8], [34, 84, 2, 0.2],
  [43, 14, 3, 0.6], [57, 88, 4, 0.3], [66, 22, 2, 0.9], [74, 68, 3, 0.1],
  [83, 38, 2, 0.7], [91, 78, 4, 0.5], [95, 16, 2, 0.25], [5, 52, 2, 0.75],
];

const hasSeenPreloader = () => {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
};

export const Preloader = ({ onComplete, onExitStart }) => {
  const prefersReducedMotion = useReducedMotion();
  const [alreadySeen] = useState(hasSeenPreloader);
  const [phase, setPhase] = useState(alreadySeen ? 'done' : 'entering');
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);
  const [serviceIndex, setServiceIndex] = useState(0);

  const onCompleteRef = useRef(onComplete);
  const onExitStartRef = useRef(onExitStart);
  const completedRef = useRef(false);
  const exitStartedRef = useRef(false);
  const timersRef = useRef([]);

  onCompleteRef.current = onComplete;
  onExitStartRef.current = onExitStart;

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearTimers();
    document.body.style.overflow = '';
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Storage can be unavailable in restricted browser contexts.
    }
    onCompleteRef.current?.();
  };

  const triggerExitOnce = () => {
    if (exitStartedRef.current || completedRef.current) return;
    exitStartedRef.current = true;
    setProgress(100);
    setPhase('exiting');
    window.dispatchEvent(new CustomEvent('1111:preloader-exit'));
    onExitStartRef.current?.();

    const doneTimer = setTimeout(() => {
      setPhase('done');
      finishOnce();
    }, prefersReducedMotion ? 180 : 620);
    timersRef.current.push(doneTimer);
  };

  useEffect(() => {
    if (alreadySeen) {
      window.dispatchEvent(new CustomEvent('1111:preloader-exit'));
      onExitStartRef.current?.();
      finishOnce();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReducedMotion) {
      const timer = setTimeout(triggerExitOnce, 420);
      timersRef.current.push(timer);
      return () => {
        clearTimers();
        document.body.style.overflow = previousOverflow;
      };
    }

    const startTime = performance.now();
    const progressDuration = 1750;
    let rafId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, Math.max(0, elapsed / progressDuration));
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1 && !exitStartedRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const serviceTimer = setInterval(() => {
      setServiceIndex((index) => (index + 1) % SERVICES.length);
    }, 500);

    const exitTimer = setTimeout(triggerExitOnce, 1880);
    const hardTimer = setTimeout(() => {
      triggerExitOnce();
      setPhase('done');
      finishOnce();
    }, 2900);
    timersRef.current.push(exitTimer, hardTimer);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearInterval(serviceTimer);
      clearTimers();
      document.body.style.overflow = previousOverflow;
    };
    // The welcome sequence intentionally runs once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alreadySeen, prefersReducedMotion]);

  if (phase === 'done') return null;

  const isExiting = phase === 'exiting';

  return (
    <motion.div
      role="status"
      aria-label="Welcome to 11 11 Digital Solutions. Loading."
      onClick={triggerExitOnce}
      initial={false}
      animate={
        isExiting
          ? {
              y: '-101%',
              borderBottomLeftRadius: '50% 7vh',
              borderBottomRightRadius: '50% 7vh',
            }
          : { y: '0%', borderBottomLeftRadius: '0%', borderBottomRightRadius: '0%' }
      }
      transition={{ duration: prefersReducedMotion ? 0.18 : 0.62, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[10000] cursor-pointer select-none overflow-hidden text-white will-change-transform"
      style={{
        background:
          'radial-gradient(circle at 18% 12%, rgba(27,154,170,0.42), transparent 34%), radial-gradient(circle at 84% 82%, rgba(201,162,75,0.20), transparent 30%), radial-gradient(circle at 72% 18%, rgba(169,203,221,0.20), transparent 28%), linear-gradient(145deg, #071a2d 0%, #0e2238 38%, #102a44 58%, #0e5566 125%)',
      }}
    >
      {/* Fine architectural grid + vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(169,203,221,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(169,203,221,0.28) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(circle at center, black 0%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 0%, transparent 78%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(circle at center, transparent 35%, rgba(3,12,22,0.48) 100%)' }}
      />

      {/* Ambient orbs */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { x: [0, 42, 0], y: [0, -28, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-28 top-[8%] h-80 w-80 rounded-full bg-teal-vivid/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { x: [0, -36, 0], y: [0, 24, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 bottom-[4%] h-96 w-96 rounded-full bg-highlight/15 blur-3xl"
      />

      {/* Floating particles */}
      {PARTICLES.map(([left, top, size, delay], index) => (
        <motion.span
          key={index}
          aria-hidden="true"
          initial={{ opacity: 0, y: 12 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.55, y: 0 }
              : { opacity: [0, 0.85, 0.35], y: [12, -18, -30] }
          }
          transition={{ duration: 2.2, delay, ease: 'easeOut' }}
          className="pointer-events-none absolute rounded-full bg-steel shadow-[0_0_18px_rgba(169,203,221,0.9)]"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
        />
      ))}

      {/* Corner details */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: isExiting ? 0 : 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.55 }}
        className="absolute left-5 top-5 z-10 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.32em] text-steel/75 sm:left-8 sm:top-8 sm:text-[11px]"
      >
        <span className="h-px w-8 bg-gradient-to-r from-highlight to-transparent" />
        Welcome
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: isExiting ? 0 : 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.55 }}
        className="absolute right-5 top-5 z-10 font-heading text-xs font-bold tracking-[0.28em] text-white/80 sm:right-8 sm:top-8"
      >
        11:11
      </motion.div>

      <motion.main
        animate={{
          opacity: isExiting ? 0 : 1,
          y: isExiting ? -34 : 0,
          scale: isExiting ? 0.97 : 1,
          filter: isExiting ? 'blur(5px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.34, ease: 'easeOut' }}
        className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-5xl flex-col items-center justify-center px-5 pb-24 pt-16 text-center sm:px-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 text-[10px] font-bold uppercase tracking-[0.38em] text-steel sm:mb-7 sm:text-xs"
        >
          Welcome to
        </motion.p>

        {/* Logo: large, crisp and readable on a white glass plate */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.94, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          transition={{ delay: 0.2, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[26px] border border-white/70 bg-white/95 px-6 py-5 shadow-[0_32px_90px_rgba(0,0,0,0.38),0_0_70px_rgba(27,154,170,0.28)] backdrop-blur-xl sm:rounded-[34px] sm:px-10 sm:py-7"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 -bottom-px h-px bg-gradient-to-r from-transparent via-highlight to-transparent"
          />
          <img
            src={logoImg}
            alt="11 11 Digital Solutions"
            className="h-auto w-[min(74vw,430px)] object-contain"
            draggable="false"
          />
        </motion.div>

        <LetterStream
          as="h1"
          active={!isExiting}
          delay={0.38}
          stagger={0.018}
          duration={0.42}
          className="mt-8 max-w-3xl font-heading text-[clamp(2rem,6vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:mt-10"
        >
          We make brands people{' '}
          <span className="bg-gradient-to-r from-[#7dd3dc] via-[#a9cbdd] to-[#e7c979] bg-clip-text text-transparent">
            remember.
          </span>
        </LetterStream>

        {/* Rotating services */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.82, duration: 0.5 }}
          className="mt-6 flex h-7 items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-steel/85 sm:mt-7 sm:text-sm"
          aria-label="Websites, ads, reels and editing"
        >
          <span aria-hidden="true" className="h-px w-7 bg-white/25" />
          <span className="relative inline-block h-7 min-w-[118px] overflow-hidden text-white">
            {SERVICES.map((service, index) => (
              <motion.span
                key={service}
                aria-hidden={index !== serviceIndex}
                animate={{
                  y: index === serviceIndex ? 0 : index < serviceIndex ? -18 : 18,
                  opacity: index === serviceIndex ? 1 : 0,
                  filter: index === serviceIndex ? 'blur(0px)' : 'blur(4px)',
                }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {service}
              </motion.span>
            ))}
          </span>
          <span aria-hidden="true" className="h-px w-7 bg-white/25" />
        </motion.div>
      </motion.main>

      {/* Elegant progress */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: isExiting ? 0 : 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.55 }}
        className="absolute inset-x-5 bottom-6 z-10 mx-auto max-w-xl sm:bottom-9"
      >
        <div className="mb-3 flex items-end justify-between gap-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-steel/75">
            Preparing your experience
          </span>
          <span className="font-heading text-2xl font-extrabold tabular-nums leading-none text-white sm:text-3xl">
            {progress}
            <span className="ml-0.5 text-sm text-teal-vivid">%</span>
          </span>
        </div>
        <div className="relative h-[3px] overflow-visible rounded-full bg-white/15">
          <div
            className="relative h-full origin-left rounded-full bg-gradient-to-r from-teal-vivid via-steel to-highlight shadow-[0_0_18px_rgba(27,154,170,0.75)]"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
          <span
            className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.95)]"
            style={{ left: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
          Tap anywhere to skip
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Preloader;
