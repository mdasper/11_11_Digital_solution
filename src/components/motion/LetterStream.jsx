import React, { useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { EASE, useReveal } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * LetterStream — per-letter (or per-word) streaming reveal on scroll into view.
 *
 * - Splits content into words (nowrap, so lines never break mid-word) and
 *   then into letters; each letter rises 0.35em, de-blurs 6px -> 0, fades in
 *   and settles from a slight alternating rotation.
 * - Nested styled spans keep their classes (serif accents, gradient words).
 *   Gradient paint classes (bg-clip-text / text-gradient*) are moved onto
 *   each letter, because background-clip:text on an ancestor breaks when
 *   descendants are transformed/filtered; font-size/serif classes stay on
 *   the word so em sizing does not compound.
 * - Accessibility: the wrapper carries aria-label with the full plain text
 *   and every split letter/word lives inside an aria-hidden container.
 * - Reduced motion renders the original children as static text.
 * - Stagger is capped so even long headings finish in ~1.2s.
 *
 * Props: as ('h1'|'h2'|'h3'|'p'|'span'|...), text or children, className,
 * delay, stagger, duration, mode ('letters'|'words'), once, viewportMargin,
 * active (boolean — controlled trigger instead of whileInView, e.g. hero
 * gated on the preloader), highlightWords/highlightClass (word mode).
 */

const PAINT_CLASS =
  /^(bg-clip-text|text-transparent|text-gradient(-light)?|bg-gradient-to-[a-z]+|from-.+|via-.+|to-.+)$/;

function splitPaintClasses(className = '') {
  const word = [];
  const letter = [];
  for (const cls of className.split(/\s+/).filter(Boolean)) {
    (PAINT_CLASS.test(cls) ? letter : word).push(cls);
  }
  // Only treat it as gradient paint when it actually clips to text;
  // otherwise keep every class on the word (plain colour utilities etc.).
  const isGradient = letter.some(
    (cls) => cls === 'bg-clip-text' || cls.startsWith('text-gradient')
  );
  if (!isGradient) return { wordClass: className, letterClass: '' };
  return { wordClass: word.join(' '), letterClass: letter.join(' ') };
}

/** Flatten children into word tokens, preserving nested span classes + <br/>. */
function extractWords(node) {
  const words = [];
  let breakBeforeNext = false;
  const traverse = (item, inheritedClass = '') => {
    if (item === null || item === undefined || typeof item === 'boolean') return;
    if (typeof item === 'string' || typeof item === 'number') {
      for (const word of String(item).split(/\s+/).filter(Boolean)) {
        words.push({ text: word, className: inheritedClass, breakBefore: breakBeforeNext });
        breakBeforeNext = false;
      }
      return;
    }
    if (Array.isArray(item)) {
      for (const child of item) traverse(child, inheritedClass);
      return;
    }
    if (React.isValidElement(item)) {
      if (item.type === 'br') {
        breakBeforeNext = true;
        return;
      }
      const combined = [inheritedClass, item.props.className].filter(Boolean).join(' ');
      traverse(item.props.children, combined);
    }
  };
  traverse(node);
  return words;
}

export const LetterStream = ({
  text,
  children,
  as = 'h2',
  className = '',
  delay = 0,
  stagger,
  duration = 0.55,
  mode = 'letters',
  // once/viewportMargin kept for API compatibility; the reveal trigger
  // is now useReveal with the generous shared VIEWPORT settings, so a
  // negative margin from a caller can no longer leave a heading hidden.
  once,
  viewportMargin,
  active,
  highlightWords = [],
  highlightClass = 'bg-gradient-to-r from-[#146C7E] to-[#1D3550] bg-clip-text text-transparent',
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const shown = useReveal(ref, active === undefined && !prefersReducedMotion);
  const input = text ?? children;

  const words = useMemo(() => extractWords(input), [input]);
  const plainText = words.map((w) => w.text).join(' ');

  const Tag = as || 'h2';
  if (!input || !words.length || prefersReducedMotion) {
    return (
      <Tag className={className} {...rest}>
        {input}
      </Tag>
    );
  }

  const unitCount =
    mode === 'words'
      ? words.length
      : words.reduce((sum, w) => sum + Array.from(w.text).length, 0);
  const baseStagger = stagger ?? (mode === 'words' ? 0.035 : 0.028);
  // Cap total run (delay excluded) at ~1.2s however long the heading is.
  const staggerEff =
    unitCount > 1
      ? Math.min(baseStagger, Math.max(0.004, (1.2 - duration) / (unitCount - 1)))
      : baseStagger;

  const unitVariants = {
    hidden: (i = 0) => ({
      opacity: 0,
      y: '0.35em',
      rotate: mode === 'words' ? 0 : i % 2 === 0 ? 4 : -4,
      filter: 'blur(6px)',
    }),
    visible: (i = 0) => ({
      opacity: 1,
      y: '0em',
      rotate: 0,
      filter: 'blur(0px)',
      transition: { duration, delay: delay + i * staggerEff, ease: EASE.out },
    }),
  };

  const MotionTag = motion[Tag] || motion.h2;
  const isVisible = active === undefined ? shown : active;

  let unitIndex = 0;

  return (
    <MotionTag
      ref={ref}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className={className}
      aria-label={plainText}
      {...(Tag === 'span' || Tag === 'div' ? { role: 'text' } : {})}
      {...rest}
    >
      <span aria-hidden="true">
        {words.map((word, wi) => {
          const clean = word.text.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
          const isHighlighted =
            highlightWords.length > 0 &&
            highlightWords.some(
              (hw) => hw.toLowerCase() === clean || word.text.toLowerCase().includes(hw.toLowerCase())
            );
          const { wordClass, letterClass } = splitPaintClasses(
            isHighlighted ? highlightClass : word.className
          );
          const isLast = wi === words.length - 1;
          const nextBreaks = !isLast && words[wi + 1].breakBefore;

          const wordNode =
            mode === 'words' ? (
              <motion.span
                variants={unitVariants}
                custom={unitIndex++}
                className={`inline-block whitespace-nowrap will-change-transform ${wordClass} ${letterClass}`}
              >
                {word.text}
              </motion.span>
            ) : (
              <span className={`inline-block whitespace-nowrap ${wordClass}`}>
                {Array.from(word.text).map((letter, li) => (
                  <motion.span
                    key={li}
                    variants={unitVariants}
                    custom={unitIndex++}
                    className={`inline-block will-change-transform ${letterClass}`}
                    style={{ transformOrigin: '50% 100%' }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            );

          return (
            <React.Fragment key={wi}>
              {word.breakBefore && wi > 0 ? <br /> : null}
              {wordNode}
              {!isLast && !nextBreaks ? ' ' : null}
            </React.Fragment>
          );
        })}
      </span>
    </MotionTag>
  );
};

export default LetterStream;
