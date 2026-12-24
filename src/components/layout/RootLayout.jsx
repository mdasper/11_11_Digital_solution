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

export const RootLayout = () => {
    // Show preloader once per session
    const [preloaderDone, setPreloaderDone] = useState(false);
    const [heroReady, setHeroReady] = useState(false);
    const location = useLocation();
    // Initialize Lenis smooth scroll synced with GSAP
    const lenisRef = useLenis();

    // Reset scroll to top on navigation and refresh ScrollTrigger after route changes & image loads
    useEffect(() => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
        } else {
            window.scrollTo(0, 0);
        }

        const rafId = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });
        const handleLoad = () => ScrollTrigger.refresh();
        window.addEventListener('load', handleLoad);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('load', handleLoad);
        };
    }, [location.pathname, lenisRef]);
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

      {/* Page Content with Transition Curtains */}
      <main id="main-content" className="relative z-10" data-hero-ready={heroReady ? 'true' : 'false'}>
        <PageTransition>
          <Suspense
          fallback={
            <div className="shell min-h-[60vh] pb-20 pt-36" aria-hidden="true">
              <div className="animate-shimmer h-6 w-40 rounded-full" />
              <div className="animate-shimmer mt-6 h-14 w-3/4 max-w-xl rounded-2xl" />
              <div className="animate-shimmer mt-4 h-5 w-1/2 max-w-md rounded-full" />
            </div>
          }
        >
            <Outlet context={{ heroReady }} />
          </Suspense>
        </PageTransition>
      </main>

      {/* Global Floating WhatsApp Contact Pill */}
      <WhatsAppButton />

      {/* Editorial Ink Footer */}
      <Footer />
    </div>);
};
