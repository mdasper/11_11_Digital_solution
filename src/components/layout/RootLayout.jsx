import React, { Suspense, useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Preloader } from '@/components/layout/Preloader';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { EnquiryHelper } from '@/components/ui/EnquiryHelper';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { TwinBarRail } from '@/components/motion/TwinBarRail';
import { EFFECTS_CONFIG } from '@/config/effects';
import { PageTransition } from '@/components/layout/PageTransition';
import { useLenis } from '@/hooks/useLenis';
import { ScrollTrigger } from '@/lib/gsap';

const PageSkeleton = () => (
  <div className="shell min-h-[60vh] pb-20 pt-36" role="status" aria-label="Loading page">
    <div className="animate-shimmer h-6 w-40 rounded-full" />
    <div className="animate-shimmer mt-6 h-14 w-3/4 max-w-xl rounded-2xl" />
    <div className="animate-shimmer mt-4 h-5 w-1/2 max-w-md rounded-full" />
  </div>
);

/**
 * Last-resort guard around the routed page: if a page ever throws
 * while mounting/unmounting (e.g. a scroll-animation library mutating
 * DOM React owns), the header/footer stay alive and the new page is
 * retried automatically instead of blanking the whole app until the
 * visitor manually reloads. Keyed by pathname from the parent, so
 * each route gets a fresh boundary and a fresh retry budget.
 */
class RouteErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, retries: 0 };
    this.retryTimer = null;
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    // eslint-disable-next-line no-console
    console.error('[RouteErrorBoundary]', error);
    if (this.state.retries < 3) {
      this.retryTimer = setTimeout(() => {
        this.setState((s) => ({ hasError: false, retries: s.retries + 1 }));
      }, 80);
    }
  }

  componentWillUnmount() {
    if (this.retryTimer) clearTimeout(this.retryTimer);
  }

  render() {
    if (this.state.hasError) return <PageSkeleton />;
    return this.props.children;
  }
}

export const RootLayout = () => {
    // Show preloader once per session
    const [preloaderDone, setPreloaderDone] = useState(false);
    const [heroReady, setHeroReady] = useState(false);
    const location = useLocation();
    // Initialize Lenis smooth scroll synced with GSAP
    const lenisRef = useLenis();

    // On every navigation: unlock scroll (a drawer/preloader lock must
    // never leak into the next page), restart Lenis, jump to top
    // (or to the hash target), and refresh ScrollTrigger once the new
    // page has had a chance to mount.
    useEffect(() => {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';

        const lenis = lenisRef.current || window.__lenis;
        lenis?.start?.();

        if (location.hash) {
            const targetId = location.hash.slice(1);
            const scrollToTarget = () => {
                const el = document.getElementById(targetId);
                if (!el) return false;
                if (lenis) lenis.scrollTo(el, { offset: -96 });
                else el.scrollIntoView();
                return true;
            };
            if (!scrollToTarget()) {
                const t = setTimeout(scrollToTarget, 350);
                return () => clearTimeout(t);
            }
            return undefined;
        }

        if (lenis) {
            lenis.scrollTo(0, { immediate: true, force: true });
        }
        // Belt and braces: also reset native scroll in case Lenis was
        // stopped or is absent (touch devices use native scrolling).
        window.scrollTo(0, 0);

        const rafId = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });
        const settleTimer = setTimeout(() => ScrollTrigger.refresh(), 600);
        const handleLoad = () => ScrollTrigger.refresh();
        window.addEventListener('load', handleLoad);

        return () => {
            cancelAnimationFrame(rafId);
            clearTimeout(settleTimer);
            window.removeEventListener('load', handleLoad);
        };
    }, [location.pathname, location.hash, lenisRef]);
    return (<div className="relative min-h-screen bg-surface font-body text-text antialiased selection:bg-teal-vivid selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:rounded-full focus:bg-brand-grad focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-brand-glow focus:outline-none focus:ring-2 focus:ring-highlight"
      >
        Skip to content
      </a>
      {/* Preloader Counter 00:00 -> 11:11 */}
      {!preloaderDone && (
        <Preloader
          onExitStart={() => setHeroReady(true)}
          onComplete={() => {
            setHeroReady(true);
            setPreloaderDone(true);
          }}
        />
      )}

      {EFFECTS_CONFIG.filmGrain && <div className="film-grain" aria-hidden="true"/>}

      {/* Floating Full-Width Navbar */}
      <Navbar />

      {EFFECTS_CONFIG.customCursor && <CustomCursor />}
      {EFFECTS_CONFIG.twinBarRail && <TwinBarRail />}

      {/* Page Content */}
      <main id="main-content" className="relative z-10" data-hero-ready={heroReady ? 'true' : 'false'}>
        <RouteErrorBoundary key={location.pathname}>
          <PageTransition>
            <Suspense fallback={<PageSkeleton />}>
              <Outlet context={{ heroReady }} />
            </Suspense>
          </PageTransition>
        </RouteErrorBoundary>
      </main>

      {/* Global Floating WhatsApp Contact Pill */}
      <WhatsAppButton />

      {/* Editorial Ink Footer */}
      <Footer />
    </div>);
};
