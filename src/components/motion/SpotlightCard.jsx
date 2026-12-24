import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EFFECTS_CONFIG } from '@/config/effects';

/**
 * Card with a cursor-tracked spotlight, specular border and a whisper
 * of spring tilt. Pointer position is written to CSS variables (no
 * re-render per mousemove); fine-pointer only, static otherwise.
 */
export const SpotlightCard = ({
  children,
  className,
  tilt = true,
  spotlightColor = 'rgba(23, 112, 138, 0.10)',
  ...props
}) => {
  const cardRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springCfg = { stiffness: 200, damping: 24, mass: 0.7 };
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), springCfg);
  const rotateY = useSpring(useTransform(px, [0, 1], [-4, 4]), springCfg);

  useEffect(() => {
    setEnabled(
      EFFECTS_CONFIG.cardSpotlight &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches
    );
  }, []);

  const interactive = enabled && !prefersReducedMotion;

  const handleMouseMove = (e) => {
    if (!cardRef.current || !interactive) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--spot-x', `${x}px`);
    cardRef.current.style.setProperty('--spot-y', `${y}px`);
    if (tilt) {
      px.set(x / rect.width);
      py.set(y / rect.height);
    }
  };
  const handleMouseLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        interactive && tilt
          ? { rotateX, rotateY, transformPerspective: 1000, transformStyle: 'preserve-3d' }
          : undefined
      }
      className={cn(
        'group relative overflow-hidden rounded-[28px] border border-navy/[0.08] bg-white p-6 shadow-card',
        'transition-[box-shadow,border-color] duration-300 ease-brand hover:border-teal-vivid/35 hover:shadow-lift sm:p-8',
        className
      )}
      {...props}
    >
      {/* Radial spotlight following the cursor */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[28px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(540px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 45%)`,
        }}
        aria-hidden="true"
      />
      {/* Specular border shine */}
      <div
        className="pointer-events-none absolute -inset-px z-10 rounded-[28px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          border: '1px solid rgba(23, 112, 138, 0.45)',
          maskImage:
            'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), black, transparent)',
          WebkitMaskImage:
            'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), black, transparent)',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default SpotlightCard;
