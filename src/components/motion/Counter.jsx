import React, { useRef, useEffect, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { DURATION, EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const Counter = ({
  end,
  prefix = '',
  suffix = '',
  duration = DURATION.slow,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(end);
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
        ease: EASE.gsapOut,
        scrollTrigger: {
          trigger: elRef.current,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          setDisplayValue(Math.round(obj.val));
        },
      });
    }, elRef);

    return () => ctx.revert();
  }, [end, duration, prefersReducedMotion]);

  return (
    <span ref={elRef} className={className}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};

export default Counter;
