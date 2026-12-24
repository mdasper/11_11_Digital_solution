import React from 'react';
import { motion } from 'framer-motion';
import { DURATION, EASE, STAGGER, VIEWPORT } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const containerVariants = {
  hidden: {},
  visible: (custom = {}) => ({
    transition: {
      staggerChildren: custom.stagger ?? STAGGER.word,
      delayChildren: custom.delay ?? 0,
    },
  }),
};

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.fast,
      ease: EASE.smooth,
    },
  },
};

/**
 * Recursively extracts plain word tokens while preserving nested element styles (e.g. gradient spans).
 */
function extractTokens(node) {
  const tokens = [];

  const traverse = (item, inheritedClass = '') => {
    if (typeof item === 'string' || typeof item === 'number') {
      const words = String(item).split(/\s+/).filter(Boolean);
      for (const w of words) {
        tokens.push({ text: w, className: inheritedClass });
      }
    } else if (Array.isArray(item)) {
      for (const child of item) {
        traverse(child, inheritedClass);
      }
    } else if (React.isValidElement(item)) {
      const combinedClass = [inheritedClass, item.props.className].filter(Boolean).join(' ');
      traverse(item.props.children, combinedClass);
    }
  };

  traverse(node);
  return tokens;
}

export const WordStream = ({
  text,
  children,
  as = 'p',
  className = '',
  delay = 0,
  stagger = STAGGER.word,
  highlightWords = [],
  highlightClass = 'text-transparent bg-clip-text bg-gradient-to-r from-[#A8C4DB] via-[#A8C4DB] to-[#A8C4DB]',
  once = VIEWPORT.once,
  viewportMargin = '-30px',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const StaticTag = as || 'p';
  const Component = motion[as] || motion.p;
  const input = text || children;

  if (!input) {
    return null;
  }

  if (prefersReducedMotion) {
    return <StaticTag className={className}>{input}</StaticTag>;
  }

  const tokens = extractTokens(input);

  if (!tokens.length) {
    return <Component className={className}>{children}</Component>;
  }

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: viewportMargin }}
      custom={{ stagger, delay }}
      variants={containerVariants}
      className={className}
    >
      {tokens.map((token, i) => {
        const cleanWord = token.text.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        const isHighlighted = highlightWords.some(
          (hw) => hw.toLowerCase() === cleanWord || token.text.toLowerCase().includes(hw.toLowerCase())
        );

        return (
          <span key={i} className="inline-block whitespace-nowrap mr-[0.25em]">
            <motion.span
              variants={wordVariants}
              className={`inline-block ${isHighlighted ? highlightClass : token.className}`}
            >
              {token.text}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
};

export default WordStream;
