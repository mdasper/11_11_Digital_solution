import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import logoImg from '@/assets/logo-dark-bg.png';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SESSION_KEY = '1111_preloader_seen';

export const Preloader = ({ onComplete, onExitStart }) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState('drawing'); // 'drawing' -> 'logo' -> 'exiting' -> 'done'
  const [clockText, setClockText] = useState('00:00');
  const [progress, setProgress] = useState(0);

  const onCompleteRef = useRef(onComplete);
  const onExitStartRef = useRef(onExitStart);
  const completedRef = useRef(false);
  const exitStartedRef = useRef(false);

  onCompleteRef.current = onComplete;
  onExitStartRef.current = onExitStart;

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = '';
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    onCompleteRef.current?.();
  };

  const triggerExitOnce = () => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;
    setPhase('exiting');
    window.dispatchEvent(new CustomEvent('1111:preloader-exit'));
    onExitStartRef.current?.();
  };

  useEffect(() => {
    // Check sessionStorage once per session
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) {
      triggerExitOnce();
      finishOnce();
      return;
    }

    // Lock scrolling while preloader runs
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReducedMotion) {
      setClockText('11:11');
      setProgress(100);
      const tReduced = setTimeout(() => {
        triggerExitOnce();
        finishOnce();
      }, 350);
      return () => {
        clearTimeout(tReduced);
        document.body.style.overflow = prevOverflow;
      };
    }

    // Animate counter 00:00 -> 11:11 and progress bar over 1.55s
    const startTime = performance.now();
    const countDuration = 1550;
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / countDuration);
      const eased = 1 - Math.pow(1 - t, 3);
      const mins = Math.round(eased * 11);
      const secs = Math.round(eased * 11);
      setClockText(`${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    // Sequence under 2.4s:
    // 0.00s - 0.85s: SVG ribbons draw & leaves slide in
    // 0.85s: Logo clip-path wipe & decorative SVG fade
    // 1.70s: Curved vertical panels lift one after another (hero starts)
    // 2.35s: Complete
    const tLogo = setTimeout(() => setPhase('logo'), 850);
    const tExit = setTimeout(() => triggerExitOnce(), 1700);
    const tDone = setTimeout(() => {
      setPhase('done');
      finishOnce();
    }, 2350);

    // Hard timeout of 3 seconds
    const tHard = setTimeout(() => {
      triggerExitOnce();
      setPhase('done');
      finishOnce();
    }, 3000);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(tLogo);
      clearTimeout(tExit);
      clearTimeout(tDone);
      clearTimeout(tHard);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion]);

  if (phase === 'done') return null;

  const isExiting = phase === 'exiting';
  const showLogo = phase === 'logo' || isExiting;

  // Reduced motion: short logo fade only
  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[10000] bg-midnight flex items-center justify-center select-none"
      >
        <img
          src={logoImg}
          alt="11 11 Digital Solutions"
          className="w-auto h-16 sm:h-20 object-contain"
        />
      </motion.div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[10000] pointer-events-auto select-none overflow-hidden flex items-center justify-center"
    >
      {/* 4 Curved Vertical Exit Panels */}
      <div className="absolute inset-0 grid grid-cols-4 pointer-events-none">
        {[0, 1, 2, 3].map((idx) => (
          <motion.div
            key={idx}
            initial={{ y: '0%', borderBottomLeftRadius: '0px', borderBottomRightRadius: '0px' }}
            animate={
              isExiting
                ? {
                    y: '-105%',
                    borderBottomLeftRadius: '48px',
                    borderBottomRightRadius: '48px',
                  }
                : { y: '0%' }
            }
            transition={{
              duration: 0.62,
              delay: isExiting ? idx * 0.065 : 0,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="h-full w-full bg-midnight will-change-transform"
          />
        ))}
      </div>

      {/* Center Stage (fades out as panels lift) */}
      <motion.div
        animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? -20 : 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center justify-center px-6 w-full max-w-[460px]"
      >
        {/* Decorative SVG Ribbons + Leaves (fade out as official logo appears) */}
        <div className="relative w-full h-32 sm:h-36 flex items-center justify-center">
          <motion.svg
            viewBox="0 0 220 120"
            fill="none"
            className="absolute w-44 sm:w-52 h-auto"
            animate={{ opacity: showLogo ? 0 : 1, scale: showLogo ? 0.92 : 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {/* Left flowing vertical ribbon */}
            <motion.path
              d="M88 102 C 88 72, 106 72, 106 36 C 106 20, 96 18, 90 22 C 92 26, 96 46, 80 68 C 72 80, 76 102, 88 102 Z"
              stroke="#507F91"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="rgba(80, 127, 145, 0.16)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Right flowing vertical ribbon */}
            <motion.path
              d="M114 102 C 114 72, 132 72, 132 36 C 132 20, 122 18, 116 22 C 118 26, 122 46, 106 68 C 98 80, 102 102, 114 102 Z"
              stroke="#A8C4DB"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="rgba(168, 196, 219, 0.16)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Left leaf sliding in */}
            <motion.path
              d="M46 60 C 58 52, 72 55, 82 60 C 72 65, 58 68, 46 60 Z"
              fill="#507F91"
              initial={{ x: -34, opacity: 0 }}
              animate={{ x: 0, opacity: 0.9 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Right leaf sliding in */}
            <motion.path
              d="M174 60 C 162 52, 148 55, 138 60 C 148 65, 162 68, 174 60 Z"
              fill="#A8C4DB"
              initial={{ x: 34, opacity: 0 }}
              animate={{ x: 0, opacity: 0.9 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.svg>

          {/* Official Logo Reveal with Clip-Path Wipe */}
          <motion.div
            initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
            animate={
              showLogo
                ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
                : { clipPath: 'inset(0 100% 0 0)', opacity: 0 }
            }
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-center justify-center"
          >
            <img
              src={logoImg}
              alt="11 11 Digital Solutions"
              className="w-auto h-16 sm:h-20 md:h-24 object-contain"
            />
          </motion.div>
        </div>

        {/* Thin Progress Line + 00:00 -> 11:11 Counter */}
        <div className="w-full max-w-[260px] sm:max-w-[320px] mt-6">
          <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-teal via-steel to-white transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2.5 text-[11px] font-mono tracking-[0.2em] text-steel/80">
            <span>INITIALIZING</span>
            <span className="text-white font-bold">{clockText}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Preloader;
