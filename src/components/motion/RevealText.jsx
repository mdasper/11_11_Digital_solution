import React from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, VIEWPORT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Masked line reveal: rises through a clip with a soft de-blur.
 * Bottom padding/negative margin keeps descenders (g, y, p) unclipped.
 */
export const RevealText = ({
  children,
  as = 'div',
  delay = 0,
  duration = DURATION.slow,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as || 'div';
  if (prefersReducedMotion) return <Tag className={className}>{children}</Tag>;

  return (
    <Tag className={`overflow-hidden pb-[0.14em] -mb-[0.14em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '110%', opacity: 0, filter: 'blur(6px)' }}
        whileInView={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
        viewport={{ once: VIEWPORT.once, margin: VIEWPORT.margin }}
        transition={{ duration, delay, ease: EASE.out }}
      >
        {children}
      </motion.span>
    </Tag>
  );
};

export default RevealText;
