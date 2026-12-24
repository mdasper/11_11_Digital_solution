import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, useReveal } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Masked line reveal: rises through a clip with a soft de-blur.
 * Bottom padding/negative margin keeps descenders (g, y, p) unclipped.
 * Reveal trigger is useReveal (generous viewport + failsafe) observed
 * on the outer element, so text can never stay masked/hidden.
 */
export const RevealText = ({
  children,
  as = 'div',
  delay = 0,
  duration = DURATION.slow,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const shown = useReveal(ref, !prefersReducedMotion);
  const Tag = as || 'div';
  if (prefersReducedMotion) return <Tag className={className}>{children}</Tag>;

  return (
    <Tag ref={ref} className={`overflow-hidden pb-[0.14em] -mb-[0.14em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '110%', opacity: 0, filter: 'blur(6px)' }}
        animate={
          shown
            ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
            : { y: '110%', opacity: 0, filter: 'blur(6px)' }
        }
        transition={{ duration, delay, ease: EASE.out }}
      >
        {children}
      </motion.span>
    </Tag>
  );
};

export default RevealText;
