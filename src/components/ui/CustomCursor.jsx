import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [hidden, setHidden] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    setEnabled(fine && !reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      setHidden(false);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${e.clientX - 18}px, ${e.clientY - 18}px, 0)`;
      }

      const target = e.target;
      if (target instanceof Element) {
        if (target.closest('input, textarea, select, video')) {
          setHidden(true);
          return;
        }
        if (target.closest('[role="slider"]')) {
          setLabel('Drag');
          return;
        }
        if (target.closest('[data-cursor="view"]')) {
          setLabel('View');
          return;
        }
      }
      setLabel('');
    };

    const onLeave = () => setHidden(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled || hidden) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9995]">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-navy"
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 w-9 h-9 rounded-full border border-teal/70 flex items-center justify-center transition-transform duration-150 ${
          label ? 'scale-150 bg-navy/90 text-white border-navy' : 'scale-100'
        }`}
      >
        {label && <span className="text-[9px] font-mono uppercase tracking-wider">{label}</span>}
      </div>
    </div>
  );
};

export default CustomCursor;
