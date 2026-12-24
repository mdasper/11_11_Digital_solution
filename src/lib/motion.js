/**
 * Centralized Motion Tokens for 11 11 Digital Solutions
 * Used across Framer Motion and GSAP animations.
 */

export const DURATION = {
  micro: 0.25,
  fast: 0.35,
  base: 0.65,
  slow: 0.9,
  reveal: 1.1,
};

export const EASE = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.76, 0, 0.24, 1],
  smooth: [0.22, 1, 0.36, 1],
  gsapOut: 'power3.out',
  gsapInOut: 'power3.inOut',
};

export const STAGGER = {
  word: 0.022,
  tight: 0.05,
  base: 0.08,
  relaxed: 0.12,
};

export const VIEWPORT = {
  once: true,
  margin: '-40px',
};
