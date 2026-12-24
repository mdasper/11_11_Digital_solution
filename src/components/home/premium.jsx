import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Shared premium primitives for the home page only.
 * Palette: navy #1D3550 · teal #146C7E · steel #A9CBDD · cloud #F7F5F0 · midnight #0E2238
 */

export const GRADIENT_TEXT =
  'bg-gradient-to-r from-[#0E5566] via-[#1B9AAA] to-[#1D3550] bg-clip-text text-transparent';

export const GRADIENT_TEXT_LIGHT =
  'bg-gradient-to-r from-white via-[#A9CBDD] to-[#57C4CE] bg-clip-text text-transparent';

export const GLASS_DARK =
  'bg-white/[0.06] border border-white/10 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.09),0_24px_60px_-24px_rgba(0,0,0,0.55)]';

export const CARD_SHADOW =
  'shadow-[0_1px_2px_rgba(14,34,56,0.06),0_16px_40px_-16px_rgba(29,53,80,0.22),0_36px_72px_-36px_rgba(29,53,80,0.32)]';

export function Eyebrow({ children, dark = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 font-body text-[11px] font-bold uppercase tracking-[0.22em] ${
        dark
          ? 'border border-white/15 bg-white/[0.06] text-[#8FD8E2] backdrop-blur-md'
          : 'border border-navy/10 bg-white/85 text-teal-deep shadow-[0_4px_16px_-6px_rgba(29,53,80,0.18)] backdrop-blur-md'
      } ${className}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal" />
      </span>
      {children}
    </span>
  );
}

/** Layered ambient backdrop: gradient mesh orbs + fine grid + vignette. */
export function AmbientBackground({ variant = 'light', className = '' }) {
  const reducedMotion = useReducedMotion();
  const dark = variant === 'dark';
  const drift = (x, y, d) =>
    reducedMotion
      ? {}
      : {
          animate: { x: [0, x, 0], y: [0, y, 0] },
          transition: { duration: d, repeat: Infinity, ease: 'easeInOut' },
        };

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: dark
            ? 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1.5px)'
            : 'radial-gradient(rgba(29,53,80,0.07) 1px, transparent 1.5px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 90% 80% at 50% 40%, black 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 40%, black 25%, transparent 100%)',
        }}
      />
      <motion.div
        {...drift(36, -24, 16)}
        className={`absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full blur-[110px] ${
          dark ? 'bg-teal-vivid/30' : 'bg-steel/50'
        }`}
      />
      <motion.div
        {...drift(-30, 28, 20)}
        className={`absolute top-1/3 -right-48 h-[520px] w-[520px] rounded-full blur-[120px] ${
          dark ? 'bg-steel/20' : 'bg-teal/15'
        }`}
      />
      <motion.div
        {...drift(22, 18, 24)}
        className={`absolute -bottom-56 left-1/3 h-[420px] w-[420px] rounded-full blur-[110px] ${
          dark ? 'bg-highlight/10' : 'bg-teal/10'
        }`}
      />
      {/* Soft top sheen */}
      <div
        className={`absolute inset-x-0 top-0 h-40 ${
          dark
            ? 'bg-gradient-to-b from-white/[0.05] to-transparent'
            : 'bg-gradient-to-b from-white/70 to-transparent'
        }`}
      />
    </div>
  );
}

/** Diagonal shine sweep for image cards (parent needs `group` + overflow-hidden). */
export function ShineSweep() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 -translate-x-[130%] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[130%]"
    />
  );
}
