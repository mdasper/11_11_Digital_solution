import React from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, VIEWPORT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const RevealText = ({
  children,
  as = 'div',
  delay = 0,
  duration = DURATION.base,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as || 'div';

  if (prefersReducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag className={`overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: VIEWPORT.once, margin: VIEWPORT.margin }}
        transition={{ duration, delay, ease: EASE.out }}
      >
        {children}
      </motion.span>
    </Tag>
  );
};

export default RevealText;
