import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EFFECTS_CONFIG } from '@/config/effects';

/**
 * Subtle 3D tilt with spring return. Fine-pointer only;
 * static on touch / reduced motion. Transform only — no layout shift.
 */
export const TiltCard = ({ children, maxTilt = 5, className = '' }) => {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 24,
    mass: 0.7,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 24,
    mass: 0.7,
  });

  useEffect(() => {
    setEnabled(
      EFFECTS_CONFIG.cardTilt &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches
    );
  }, []);

  if (prefersReducedMotion || !enabled) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };
  const handleMouseLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 950, transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default TiltCard;
