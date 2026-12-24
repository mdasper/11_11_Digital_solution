import React from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, VIEWPORT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Fade + rise + de-blur on scroll into view. Transform/opacity only. */
export const FadeUp = ({
  children,
  delay = 0,
  y = 28,
  duration = DURATION.base,
  className = '',
  once = VIEWPORT.once,
}) => {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, margin: VIEWPORT.margin, amount: 0.2 }}
      transition={{ duration, delay, ease: EASE.smooth }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default FadeUp;
