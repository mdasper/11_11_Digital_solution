import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ScrollTrigger } from '@/lib/gsap';
import { pageVariants, pageVariantsReduced } from '@/lib/motion';
import { EFFECTS_CONFIG } from '@/config/effects';

/**
 * Route transition: enter-only fade + rise.
 *
 * Deliberately NO AnimatePresence exit / mode="wait" here. The children
 * contain React Router's <Outlet/>, which renders from router context —
 * so an "exiting" wrapper does not keep showing the old page, it
 * immediately re-renders the NEW route inside the exiting tree while
 * mode="wait" blocks the entering tree from mounting. Combined with
 * lazy routes (Suspense) and GSAP ScrollTrigger pinning on the old page
 * (pin-spacer reparents DOM React owns), that crashed navigation with
 * "Failed to execute 'removeChild'" and blanked the whole app until a
 * manual reload. Mounting the new page immediately (keyed by pathname)
 * lets Suspense show its fallback while the chunk loads and the enter
 * animation play once content is there — navigation can never be
 * blocked by an exit that never completes.
 */
export const PageTransition = ({ children }) => {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return undefined;
    }
    const pathname = location.pathname;
    const timers = [];

    // The lazy chunk may still be loading when the route changes, so
    // poll briefly for the new page's <h1> instead of assuming it is
    // already in the DOM on the next frame.
    let attempts = 0;
    const focusHeading = () => {
      if (window.location.pathname !== pathname) return;
      const heading = document.querySelector('main h1');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
        ScrollTrigger.refresh();
        return;
      }
      attempts += 1;
      if (attempts < 25) timers.push(setTimeout(focusHeading, 120));
    };
    timers.push(setTimeout(focusHeading, 60));
    // Layout settles as images/fonts land; refresh trigger positions.
    timers.push(setTimeout(() => ScrollTrigger.refresh(), 450));
    timers.push(setTimeout(() => ScrollTrigger.refresh(), 1100));

    return () => timers.forEach(clearTimeout);
  }, [location.pathname]);

  if (!EFFECTS_CONFIG.pageTransition) {
    return <div key={location.pathname}>{children}</div>;
  }

  const variants = prefersReduced ? pageVariantsReduced : pageVariants;

  return (
    <motion.div
      key={location.pathname}
      variants={variants}
      initial="initial"
      animate="animate"
      className="relative min-h-[60vh]"
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
