import React from 'react';
import { STAGGER, VIEWPORT } from '@/lib/motion';
import { LetterStream } from '@/components/motion/LetterStream';

/**
 * WordStream — paragraph-friendly word-by-word streaming reveal.
 * Thin wrapper over LetterStream in word mode, so it inherits the
 * aria-label + aria-hidden split, nested styled-span support,
 * reduced-motion static rendering and the ~1.2s stagger cap.
 */
export const WordStream = ({
  text,
  children,
  as = 'p',
  className = '',
  delay = 0,
  stagger = STAGGER.word,
  highlightWords = [],
  highlightClass,
  once = VIEWPORT.once,
  viewportMargin = '-30px',
  active,
}) => (
  <LetterStream
    text={text}
    as={as}
    mode="words"
    className={className}
    delay={delay}
    stagger={stagger}
    highlightWords={highlightWords}
    {...(highlightClass ? { highlightClass } : {})}
    once={once}
    viewportMargin={viewportMargin}
    active={active}
  >
    {children}
  </LetterStream>
);

export default WordStream;
