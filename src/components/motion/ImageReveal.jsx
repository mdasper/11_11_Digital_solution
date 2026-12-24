import React from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, VIEWPORT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const ImageReveal = ({
  children,
  delay = 0,
  duration = DURATION.slow,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: VIEWPORT.once, margin: VIEWPORT.margin }}
      transition={{ duration, delay, ease: EASE.inOut }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ImageReveal;
