import React from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const HeroRibbonAccent = () => {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-end"
      style={{ perspective: '900px' }}
    >
      <svg
        viewBox="0 0 600 500"
        fill="none"
        className={`w-[520px] sm:w-[620px] h-auto opacity-30 transition-transform duration-700 ${
          reducedMotion ? '' : 'animate-pulse'
        }`}
        style={{
          transform: reducedMotion ? 'none' : 'rotateX(10deg) rotateY(-12deg)',
        }}
      >
        {/* Navy flowing ribbon */}
        <path
          d="M80 420 C160 280, 260 340, 340 200 C400 95, 480 120, 560 40"
          stroke="#2C3E5D"
          strokeWidth="28"
          strokeLinecap="round"
        />
        {/* Teal flowing ribbon */}
        <path
          d="M120 460 C210 320, 300 380, 390 240 C450 145, 510 165, 580 90"
          stroke="#507F91"
          strokeWidth="18"
          strokeLinecap="round"
        />
        {/* Steel leaf shapes */}
        <path
          d="M250 220 C250 220, 290 235, 290 270 C290 295, 270 315, 250 320 C230 315, 210 295, 210 270 C210 235, 250 220, 250 220 Z"
          fill="#A8C4DB"
          fillOpacity="0.65"
        />
        <path
          d="M440 120 C440 120, 472 132, 472 160 C472 180, 456 196, 440 200 C424 196, 408 180, 408 160 C408 132, 440 120, 440 120 Z"
          fill="#A8C4DB"
          fillOpacity="0.55"
        />
      </svg>
    </div>
  );
};

export default HeroRibbonAccent;
