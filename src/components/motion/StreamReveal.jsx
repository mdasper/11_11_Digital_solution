import React from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, VIEWPORT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Scroll reveal with a soft blur + settle, matching the home page motion language. */
export const StreamReveal = ({
  children,
  delay = 0,
  y = 28,
  duration = DURATION.base,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: VIEWPORT.once, margin: VIEWPORT.margin }}
      transition={{ duration, delay, ease: EASE.out }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default StreamReveal;
