import React, { useRef, useEffect } from 'react';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Scrubbed vertical parallax. `speed` is the fraction of 100px travelled
 * across the element's pass through the viewport; negative reverses it.
 */
export const Parallax = ({ children, speed = 0.15, className = '' }) => {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { y: () => -speed * 50 },
        {
          y: () => speed * 50,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [speed, prefersReducedMotion]);

  return (
    <div ref={containerRef} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  );
};

export default Parallax;
