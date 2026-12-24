import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, useReveal } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Scroll reveal with a soft blur + settle, matching the home page motion language.
 *  Reveal trigger is useReveal (generous viewport + failsafe), so the
 *  content can never be left stuck at opacity 0. */
export const StreamReveal = ({
  children,
  delay = 0,
  y = 28,
  duration = DURATION.base,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const shown = useReveal(ref, !prefersReducedMotion);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, scale: 0.985, filter: 'blur(6px)' }}
      animate={
        shown
          ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
          : { opacity: 0, y, scale: 0.985, filter: 'blur(6px)' }
      }
      transition={{ duration, delay, ease: EASE.out }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default StreamReveal;
