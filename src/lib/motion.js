/**
 * Centralised motion tokens for 11 11 Digital Solutions.
 * Shared by Framer Motion primitives and GSAP animations.
 * Everything animates transform / opacity (plus a whisper of blur
 * on text reveals) so nothing shifts layout.
 */

export const DURATION = {
  micro: 0.22,
  fast: 0.35,
  base: 0.65,
  slow: 0.9,
  reveal: 1.05,
};

export const EASE = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.76, 0, 0.24, 1],
  smooth: [0.22, 1, 0.36, 1],
  gsapOut: 'power3.out',
  gsapInOut: 'power3.inOut',
};

/** Spring presets — soft for reveals, snappy for chrome, gentle overshoot for hovers. */
export const SPRING = {
  soft: { type: 'spring', stiffness: 90, damping: 20, mass: 0.9 },
  snappy: { type: 'spring', stiffness: 320, damping: 30, mass: 0.8 },
  hover: { type: 'spring', stiffness: 260, damping: 22, mass: 0.7 },
  magnetic: { type: 'spring', stiffness: 180, damping: 16, mass: 0.6 },
};

export const STAGGER = {
  word: 0.022,
  tight: 0.05,
  base: 0.08,
  relaxed: 0.12,
};

export const VIEWPORT = {
  once: true,
  margin: '-60px',
  amount: 0.25,
};

/** Reusable variants (respect reduced motion at the component level). */
export const fadeUpVariants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: DURATION.base, delay, ease: EASE.smooth },
  }),
};

export const staggerContainerVariants = {
  hidden: {},
  visible: (custom = {}) => ({
    transition: {
      staggerChildren: custom.stagger ?? STAGGER.base,
      delayChildren: custom.delay ?? 0,
    },
  }),
};

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.985, filter: 'blur(5px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { ...SPRING.soft },
  },
};

export const clipRevealVariants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.5 },
  visible: (delay = 0) => ({
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    transition: { duration: DURATION.slow, delay, ease: EASE.inOut },
  }),
};

/** Route change: fade + rise + soft clip, exits quicker than it enters. */
export const pageVariants = {
  initial: { opacity: 0, y: 22, clipPath: 'inset(2.5% 0% 0% 0% round 24px)' },
  animate: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0% 0% 0% 0% round 0px)',
    transition: { duration: 0.5, ease: EASE.out },
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.26, ease: EASE.inOut },
  },
};

export const pageVariantsReduced = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};
