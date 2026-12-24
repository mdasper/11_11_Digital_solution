import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { STAGGER, staggerContainerVariants, staggerItemVariants, useReveal } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Staggered spring reveal for grids/lists. Wrap children in <StaggerItem>.
 *  Reveal trigger is useReveal (amount 'some' + failsafe): a numeric
 *  amount on a grid taller than the viewport could never be reached,
 *  which previously left whole grids at opacity 0. */
export const StaggerGroup = ({
  children,
  stagger = STAGGER.base,
  delay = 0,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const shown = useReveal(ref, !prefersReducedMotion);
  if (prefersReducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={shown ? 'visible' : 'hidden'}
      custom={{ stagger, delay }}
      variants={staggerContainerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ children, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
};

export default StaggerGroup;
