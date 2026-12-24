import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Animated number counter — easeOutExpo, tabular figures so digits
 * never jitter the layout, Indian digit grouping for large values.
 * Screen readers get the final value; reduced motion shows it at once.
 */
export const Counter = ({
  end,
  prefix = '',
  suffix = '',
  duration = 1.6,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(() =>
    prefersReducedMotion ? end : 0
  );
  const elRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || !elRef.current) {
      setDisplayValue(end);
      return;
    }
    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: end,
        duration,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: elRef.current,
          start: 'top 92%',
          once: true,
        },
        onUpdate: () => setDisplayValue(Math.round(obj.val)),
        onComplete: () => setDisplayValue(end),
      });
    }, elRef);
    return () => ctx.revert();
  }, [end, duration, prefersReducedMotion]);

  const formatted = Number(displayValue).toLocaleString('en-IN');

  return (
    <span
      ref={elRef}
      className={`tabular-nums ${className}`}
      role="text"
      aria-label={`${prefix}${Number(end).toLocaleString('en-IN')}${suffix}`}
    >
      <span aria-hidden="true">
        {prefix}
        {formatted}
        {suffix}
      </span>
    </span>
  );
};

export default Counter;
