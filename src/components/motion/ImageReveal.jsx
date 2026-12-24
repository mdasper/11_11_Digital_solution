import React from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, VIEWPORT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Clip-path wipe reveal with a gentle inner settle (scale 1.08 → 1).
 * Overflow is clipped so nothing shifts layout while it plays.
 */
export const ImageReveal = ({
  children,
  delay = 0,
  duration = DURATION.slow,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.5 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: VIEWPORT.once, margin: VIEWPORT.margin, amount: 'some' }}
      transition={{ duration, delay, ease: EASE.inOut }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: VIEWPORT.once, margin: VIEWPORT.margin, amount: 'some' }}
        transition={{ duration: duration + 0.25, delay, ease: EASE.out }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default ImageReveal;
