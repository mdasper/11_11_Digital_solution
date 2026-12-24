import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ScrollTrigger } from '@/lib/gsap';

const ROUTE_TITLES = {
  '/': 'Home',
  '/about': 'About',
  '/services': 'Services',
  '/services/websites': 'Website Development',
  '/services/marketing': 'Digital Marketing',
  '/services/reels': 'Reels Production',
  '/services/editing': 'Video Editing',
  '/work': 'Work',
  '/pricing': 'Pricing',
  '/contact': 'Contact',
};

function getRouteLabel(pathname) {
  if (ROUTE_TITLES[pathname]) return ROUTE_TITLES[pathname];
  if (pathname.startsWith('/work/')) return 'Case Study';
  return '11 11 Digital';
}

const RIBBON_PANELS = [
  { bg: 'bg-teal', delay: 0 },
  { bg: 'bg-steel', delay: 0.05 },
  { bg: 'bg-navy', delay: 0.1 },
];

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

  if (prefersReduced) {
    return (
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    );
  }

  const label = getRouteLabel(location.pathname);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={location.pathname} className="relative min-h-screen">
        {/* Three curved ribbon panels sweeping across (< 1s total) */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-[9990] overflow-hidden"
        >
          {RIBBON_PANELS.map((panel, idx) => (
            <motion.div
              key={idx}
              className={`absolute inset-0 ${panel.bg} rounded-b-[3rem]`}
              initial={{ y: '100%' }}
              animate={{ y: ['100%', '0%', '0%', '-100%'] }}
              transition={{
                duration: 0.85,
                times: [0, 0.35, 0.6, 1],
                delay: panel.delay,
                ease: [0.76, 0, 0.24, 1],
              }}
            />
          ))}

          {/* Destination page name */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center select-none px-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: [0, 1, 1, 0], y: [12, 0, 0, -12] }}
            transition={{
              duration: 0.7,
              times: [0, 0.3, 0.7, 1],
              delay: 0.12,
            }}
          >
            <span className="font-heading text-2xl sm:text-4xl font-bold text-white tracking-tight">
              {label}
            </span>
          </motion.div>
        </div>

        {/* Page content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, delay: 0.35 }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;
