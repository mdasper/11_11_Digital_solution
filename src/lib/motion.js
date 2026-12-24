/**
 * Centralised motion tokens for 11 11 Digital Solutions.
 * Shared by Framer Motion primitives and GSAP animations.
 * Everything animates transform / opacity (plus a whisper of blur
 * on text reveals) so nothing shifts layout.
 */
import { useEffect, useState } from 'react';
import { useInView } from 'framer-motion';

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

/**
 * Reveal trigger settings. Deliberately generous so content can never
 * stay hidden waiting for a threshold that never arrives:
 * - positive bottom margin expands the root, so reveals start just
 *   before the element scrolls into view (a negative margin shrinks
 *   the root and can leave above-the-fold content untriggered);
 * - amount 'some' = any visible pixel. A numeric amount is a ratio of
 *   the ELEMENT's size, so a tall container (grid taller than the
 *   viewport) may never reach e.g. 0.25 and would stay at opacity 0.
 */
export const VIEWPORT = {
  once: true,
  margin: '0px 0px 120px 0px',
  amount: 'some',
};

/**
 * useReveal(ref, enabled) -> boolean "should be visible".
 * Primary trigger is Framer's useInView with the VIEWPORT settings
 * above. Failsafe: a light interval double-checks geometry, so even
 * if IntersectionObserver delivery is missed (route change mid-scroll,
 * Lenis smoothing, browser quirk) anything at/above the viewport is
 * forced visible instead of sitting at opacity 0. The interval stops
 * as soon as the element is revealed.
 */
export function useReveal(ref, enabled = true) {
  const inView = useInView(ref, {
    once: VIEWPORT.once,
    margin: VIEWPORT.margin,
    amount: VIEWPORT.amount,
  });
  const [forced, setForced] = useState(false);

  useEffect(() => {
    if (!enabled || inView || forced) return undefined;
    const check = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // At or above the fold (including already scrolled past).
      if (rect.top < window.innerHeight) setForced(true);
    };
    const first = setTimeout(check, 350);
    const interval = setInterval(check, 700);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
    };
  }, [ref, enabled, inView, forced]);

  return enabled && (inView || forced);
}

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

/**
 * Route change: enter-only fade + rise (see PageTransition for why
 * there is no exit animation). No clipPath: clipping the whole page
 * can hide content if the animation is interrupted. The exit variant
 * is kept only so any legacy usage fades quickly instead of hanging.
 */
export const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: EASE.out },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15, ease: EASE.inOut },
  },
};

export const pageVariantsReduced = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};
