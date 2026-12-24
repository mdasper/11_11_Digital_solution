import React from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, VIEWPORT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const StreamReveal = ({
  children,
  delay = 0,
  y = 24,
  duration = DURATION.base,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: VIEWPORT.once, margin: VIEWPORT.margin }}
      transition={{
        duration,
        delay,
        ease: EASE.smooth,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default StreamReveal;
