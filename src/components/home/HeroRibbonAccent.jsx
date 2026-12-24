import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EASE } from '@/lib/motion';

/** Flowing gradient ribbons with a soft glow underlay. Decorative only. */
export const HeroRibbonAccent = () => {
  const reducedMotion = useReducedMotion();

  const draw = (delay, duration) =>
    reducedMotion
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration, delay, ease: EASE.out },
        };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden"
      style={{ perspective: '900px' }}
    >
      <motion.svg
        viewBox="0 0 600 500"
        fill="none"
        className="h-auto w-[520px] opacity-40 sm:w-[620px]"
        animate={reducedMotion ? undefined : { y: [0, -12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transform: reducedMotion ? 'none' : 'rotateX(8deg) rotateY(-10deg)' }}
      >
        <defs>
          <linearGradient id="ribbonNavy" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#1D3550" stopOpacity="0.15" />
            <stop offset="55%" stopColor="#1D3550" />
            <stop offset="100%" stopColor="#146C7E" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="ribbonTeal" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#146C7E" stopOpacity="0.15" />
            <stop offset="55%" stopColor="#146C7E" />
            <stop offset="100%" stopColor="#A9CBDD" />
          </linearGradient>
          <filter id="ribbonBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        {/* Glow underlay */}
        <path
          d="M80 420 C160 280, 260 340, 340 200 C400 95, 480 120, 560 40"
          stroke="#146C7E"
          strokeWidth="34"
          strokeLinecap="round"
          opacity="0.35"
          filter="url(#ribbonBlur)"
        />
        <motion.path
          d="M80 420 C160 280, 260 340, 340 200 C400 95, 480 120, 560 40"
          stroke="url(#ribbonNavy)"
          strokeWidth="26"
          strokeLinecap="round"
          {...draw(0.1, 1.6)}
        />
        <motion.path
          d="M120 460 C210 320, 300 380, 390 240 C450 145, 510 165, 580 90"
          stroke="url(#ribbonTeal)"
          strokeWidth="16"
          strokeLinecap="round"
          {...draw(0.3, 1.7)}
        />
        <motion.path
          d="M250 220 C250 220, 290 235, 290 270 C290 295, 270 315, 250 320 C230 315, 210 295, 210 270 C210 235, 250 220, 250 220 Z"
          fill="#A9CBDD"
          fillOpacity="0.6"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.9, ease: EASE.out }}
          style={{ transformOrigin: '250px 270px' }}
        />
        <motion.path
          d="M440 120 C440 120, 472 132, 472 160 C472 180, 456 196, 440 200 C424 196, 408 180, 408 160 C408 132, 440 120, 440 120 Z"
          fill="#A9CBDD"
          fillOpacity="0.5"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 1.05, ease: EASE.out }}
          style={{ transformOrigin: '440px 160px' }}
        />
      </motion.svg>
    </div>
  );
};

export default HeroRibbonAccent;
