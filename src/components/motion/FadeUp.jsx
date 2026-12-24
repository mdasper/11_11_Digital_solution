import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, useReveal } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Fade + rise + de-blur on scroll into view. Transform/opacity only.
 *  Reveal trigger is useReveal (generous viewport + failsafe), so the
 *  content can never be left stuck at opacity 0. */
export const FadeUp = ({
  children,
  delay = 0,
  y = 28,
  duration = DURATION.base,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const shown = useReveal(ref, !prefersReducedMotion);
  if (prefersReducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      animate={
        shown
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y, filter: 'blur(6px)' }
      }
      transition={{ duration, delay, ease: EASE.smooth }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default FadeUp;
