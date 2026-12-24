import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { SPRING } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EFFECTS_CONFIG } from '@/config/effects';

/**
 * Magnetic hover — spring-physics pull toward the cursor.
 * Fine-pointer (mouse/trackpad) devices only; static on touch
 * and for reduced-motion visitors.
 */
export const Magnetic = ({ children, strength = 0.28, className = '' }) => {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING.magnetic);
  const springY = useSpring(y, SPRING.magnetic);

  useEffect(() => {
    setEnabled(
      EFFECTS_CONFIG.magneticHover &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches
    );
  }, []);

  if (prefersReducedMotion || !enabled) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const clamp = (v, max) => Math.max(-max, Math.min(max, v));
    x.set(clamp((e.clientX - (left + width / 2)) * strength, 18));
    y.set(clamp((e.clientY - (top + height / 2)) * strength, 14));
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
