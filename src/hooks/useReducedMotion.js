import { useEffect, useState } from 'react';

export function getStoredReducedMotion() {
  try {
    return localStorage.getItem('reducedMotion') === 'true';
  } catch {
    return false;
  }
}

export function setStoredReducedMotion(value) {
  try {
    localStorage.setItem('reducedMotion', String(value));
    window.dispatchEvent(new CustomEvent('reduced-motion-change', { detail: value }));
  } catch {
    // ignore storage errors
  }
}

export function useReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      getStoredReducedMotion() ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setPrefersReduced(getStoredReducedMotion() || mediaQuery.matches);
    };

    mediaQuery.addEventListener('change', update);
    window.addEventListener('reduced-motion-change', update);
    return () => {
      mediaQuery.removeEventListener('change', update);
      window.removeEventListener('reduced-motion-change', update);
    };
  }, []);

  return prefersReduced;
}

export default useReducedMotion;
