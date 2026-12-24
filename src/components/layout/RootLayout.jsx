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
    return (<div className="relative min-h-screen bg-surface text-text font-body antialiased selection:bg-teal selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[9999] focus:rounded-full focus:bg-navy focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg"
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

      {/* Global Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true"/>

      {/* Floating Full-Width Navbar */}
      <Navbar />

      {EFFECTS_CONFIG.customCursor && <CustomCursor />}
      {EFFECTS_CONFIG.twinBarRail && <TwinBarRail />}

      {/* Page Content with Transition Curtains */}
      <main id="main-content" className="relative z-10" data-hero-ready={heroReady ? 'true' : 'false'}>
        <PageTransition>
          <Suspense fallback={<div className="min-h-[60vh] bg-surface" />}>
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
