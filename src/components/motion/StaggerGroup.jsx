import React from 'react';
import { motion } from 'framer-motion';
import { STAGGER, VIEWPORT, staggerContainerVariants, staggerItemVariants } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Staggered spring reveal for grids/lists. Wrap children in <StaggerItem>. */
export const StaggerGroup = ({
  children,
  stagger = STAGGER.base,
  delay = 0,
  className = '',
  once = VIEWPORT.once,
}) => {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: VIEWPORT.margin, amount: 0.15 }}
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
