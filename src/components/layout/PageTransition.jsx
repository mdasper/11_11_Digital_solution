import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ScrollTrigger } from '@/lib/gsap';
import { pageVariants, pageVariantsReduced } from '@/lib/motion';
import { EFFECTS_CONFIG } from '@/config/effects';

/**
 * Route transition: smooth fade + rise + soft clip reveal.
 * Exits are quicker than entries so navigation feels responsive;
 * reduced-motion visitors get a short opacity crossfade only.
 */
export const PageTransition = ({ children }) => {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const heading = document.querySelector('main h1');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [location.pathname]);

  if (!EFFECTS_CONFIG.pageTransition) {
    return <div key={location.pathname}>{children}</div>;
  }

  const variants = prefersReduced ? pageVariantsReduced : pageVariants;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="relative min-h-[60vh]"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;
