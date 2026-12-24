import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';

export function useLenis() {
    const lenisRef = useRef(null);
    useEffect(() => {
        // Check if user prefers reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion)
            return undefined;

        // Touch devices keep fully native scrolling. Lenis on mobile
        // (especially with a raised touchMultiplier) fights the
        // browser's own momentum/URL-bar behaviour and made the page
        // feel stuck with the header hiding/showing erratically.
        // ScrollTrigger works fine against native scroll.
        const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
        if (isCoarsePointer)
            return undefined;

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1.0,
            // Never hijack touch (hybrid laptops): native touch scroll,
            // no multiplier amplification.
            syncTouch: false,
            touchMultiplier: 1,
            // Nested scrollers (mobile drawer, menus) opt out with
            // data-lenis-prevent so their own scroll is never trapped.
            prevent: (node) =>
                typeof node?.closest === 'function' &&
                Boolean(node.closest('[data-lenis-prevent]')),
        });
        lenisRef.current = lenis;
        window.__lenis = lenis;
        // Some page code looks for window.lenis; keep both pointing at
        // the same instance so programmatic scrolls don't silently
        // fall back to native behaviour mid-pin.
        window.lenis = lenis;

        // If something already locked scroll before Lenis mounted
        // (preloader / mobile drawer), start stopped to match.
        if (document.body.style.overflow === 'hidden') {
            lenis.stop();
        }

        // Sync Lenis with GSAP ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);
        const tickerCallback = (time) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickerCallback);
        gsap.ticker.lagSmoothing(0);
        return () => {
            gsap.ticker.remove(tickerCallback);
            lenis.destroy();
            lenisRef.current = null;
            if (window.__lenis === lenis) {
                delete window.__lenis;
            }
            if (window.lenis === lenis) {
                delete window.lenis;
            }
        };
    }, []);
    return lenisRef;
}
