import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Globe,
  TrendingUp,
  Smartphone,
  Film,
  Phone,
  Mail,
  ChevronDown,
} from 'lucide-react';
import { MAIN_NAV_ITEMS, SERVICES_MEGA_MENU, CONTACT_INFO } from '@/data/navigation';
import logoDarkBg from '@/assets/logo-dark-bg.png';
import logoLightBg from '@/assets/logo-clean.png';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { DURATION, EASE } from '@/lib/motion';

export const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOverDark, setIsOverDark] = useState(true);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredServiceIdx, setHoveredServiceIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);

  const location = useLocation();
  const lastScrollYRef = useRef(0);
  const servicesWrapperRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const hamburgerRef = useRef(null);

  // 1. Scroll state: transparent at top, floating glass pill after 40px, hide on down / show on up, progress bar
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 40);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0);

      if (currentY > 120 && !servicesOpen && !mobileMenuOpen) {
        if (currentY > lastScrollYRef.current) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }
      lastScrollYRef.current = currentY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [servicesOpen, mobileMenuOpen]);

  // 2. IntersectionObserver for data-theme="dark" | "light" sections behind the navbar
  useEffect(() => {
    const themedSections = Array.from(document.querySelectorAll('[data-theme]'));
    if (themedSections.length === 0) {
      // Fallback: dark hero pages default to light-text at top
      setIsOverDark(window.scrollY < 400);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const theme = entry.target.getAttribute('data-theme');
            setIsOverDark(theme === 'dark');
          }
        }
      },
      {
        rootMargin: '-10px 0px -88% 0px',
        threshold: 0,
      }
    );

    themedSections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  // 3. Close menus on route change
  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // 4. Close mega menu on Escape or outside click
  useEffect(() => {
    if (!servicesOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    const handleClickOutside = (e) => {
      if (servicesWrapperRef.current && !servicesWrapperRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [servicesOpen]);

  // 5. Lock background scroll (including Lenis) + Focus Trap inside open mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
      return;
    }

    document.body.style.overflow = 'hidden';
    window.__lenis?.stop?.();

    const drawer = mobileDrawerRef.current;
    const focusableSelectors =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const focusFirst = () => {
      if (!drawer) return;
      const focusables = drawer.querySelectorAll(focusableSelectors);
      if (focusables.length > 0) focusables[0].focus();
    };
    const t = setTimeout(focusFirst, 60);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        hamburgerRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && drawer) {
        const focusables = Array.from(drawer.querySelectorAll(focusableSelectors));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    };
  }, [mobileMenuOpen]);

  const iconMap = {
    Globe: <Globe className="w-4 h-4 text-steel group-hover:text-white transition-colors duration-200" />,
    TrendingUp: <TrendingUp className="w-4 h-4 text-steel group-hover:text-white transition-colors duration-200" />,
    Smartphone: <Smartphone className="w-4 h-4 text-steel group-hover:text-white transition-colors duration-200" />,
    Film: <Film className="w-4 h-4 text-steel group-hover:text-white transition-colors duration-200" />,
  };

  // Use light text when at top over dark sections OR inside scrolled Midnight glass pill
  const useLightText = !isScrolled && isOverDark;

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ease-out',
          isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none',
          isScrolled ? 'px-3 sm:px-6 lg:px-10 pt-3' : 'px-0 pt-0'
        )}
      >
        <nav
          aria-label="Main Navigation"
          className={cn(
            'relative mx-auto flex items-center justify-between transition-all duration-300',
            isScrolled
              ? 'max-w-[1440px] rounded-full bg-midnight/90 backdrop-blur-xl border border-steel/20 shadow-[0_14px_40px_rgba(22,32,55,0.35)] px-4 sm:px-7 py-2 sm:py-2.5'
              : 'w-full bg-transparent px-4 sm:px-8 lg:px-12 xl:px-16 py-4 sm:py-5'
          )}
        >
          {/* Thin Scroll Progress Line (Teal -> Steel gradient) */}
          <div
            className="pointer-events-none absolute bottom-0 left-6 right-6 h-[2px] overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <div
              className="h-full bg-gradient-to-r from-teal to-steel transition-[width] duration-100"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>

          {/* LEFT: Official Brand Logo */}
          <Link
            to="/"
            className="flex items-center group relative z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel rounded-xl py-0.5"
          >
            <img
              src={useLightText ? logoDarkBg : logoLightBg}
              alt="11 11 Digital Solutions"
              className={cn(
                'w-auto object-contain transition-all duration-300 group-hover:scale-105',
                isScrolled ? 'h-9 sm:h-10 lg:h-11' : 'h-10 sm:h-12 lg:h-14'
              )}
            />
          </Link>

          {/* RIGHT: Desktop Nav Links & Quick CTAs */}
          <div className="hidden md:flex items-center gap-2 lg:gap-5">
            <div className="flex items-center gap-1 lg:gap-1.5">
              {MAIN_NAV_ITEMS.map((item) => {
                const isServices = item.label === 'Services';
                const isActive = isServices
                  ? location.pathname.startsWith('/services')
                  : location.pathname === item.href;

                if (isServices) {
                  return (
                    <div
                      key={item.label}
                      ref={servicesWrapperRef}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      onFocus={() => setServicesOpen(true)}
                      onBlur={(e) => {
                        if (!servicesWrapperRef.current?.contains(e.relatedTarget)) {
                          setServicesOpen(false);
                        }
                      }}
                    >
                      <Link
                        to={item.href}
                        aria-expanded={servicesOpen}
                        aria-haspopup="true"
                        className={cn(
                          'relative px-4 py-2 rounded-full text-sm font-semibold tracking-wide transition-colors duration-200 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel',
                          useLightText ? 'text-white/85 hover:text-white' : 'text-navy/85 hover:text-navy'
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="navbar-active-pill"
                            transition={{ duration: DURATION.fast, ease: EASE.out }}
                            className={cn(
                              'absolute inset-0 rounded-full -z-10',
                              useLightText
                                ? 'bg-teal/30 border border-steel/35'
                                : 'bg-steel/40 border border-teal/30'
                            )}
                          />
                        )}
                        {/* Text Roll on Hover */}
                        <span className="relative inline-block overflow-hidden h-[1.25em] leading-[1.25em]">
                          <span className="block transition-transform duration-300 group-hover:-translate-y-full hover:-translate-y-full">
                            {item.label}
                          </span>
                        </span>
                        <ChevronDown
                          className={cn(
                            'w-3.5 h-3.5 transition-transform duration-200',
                            servicesOpen && 'rotate-180'
                          )}
                        />
                      </Link>

                      {/* Services Mega Menu (Clip-path reveal + no gap flicker) */}
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
                            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
                            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
                            transition={{ duration: DURATION.fast, ease: EASE.out }}
                            className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[520px] z-50"
                          >
                            <div className="relative rounded-2xl bg-midnight border border-steel/25 p-3 shadow-[0_24px_60px_rgba(22,32,55,0.85)] overflow-hidden grid grid-cols-12 gap-3">
                              <div className="pointer-events-none absolute top-0 left-6 right-6 h-[1.5px] bg-gradient-to-r from-transparent via-teal to-transparent" />

                              {/* 4 Large Service Rows */}
                              <div className="col-span-8 flex flex-col gap-1">
                                {SERVICES_MEGA_MENU.map((service, idx) => (
                                  <Link
                                    key={service.href}
                                    to={service.href}
                                    onMouseEnter={() => setHoveredServiceIdx(idx)}
                                    onFocus={() => setHoveredServiceIdx(idx)}
                                    onClick={() => setServicesOpen(false)}
                                    className="group flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/[0.08] border border-transparent hover:border-steel/25 transition-all duration-200"
                                  >
                                    <div className="flex items-center gap-3 min-w-0">
                                      <div className="w-9 h-9 rounded-lg bg-navy border border-steel/25 flex items-center justify-center shrink-0 group-hover:bg-teal group-hover:border-steel/50 transition-all duration-200">
                                        {iconMap[service.icon]}
                                      </div>
                                      <div className="min-w-0">
                                        <span className="block text-sm font-semibold text-white group-hover:text-steel transition-colors truncate">
                                          {service.title}
                                        </span>
                                        <span className="block text-[11px] text-steel/75 truncate">
                                          {service.tagline}
                                        </span>
                                      </div>
                                    </div>
                                    <ArrowRight className="w-3.5 h-3.5 text-steel opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" />
                                  </Link>
                                ))}
                              </div>

                              {/* Small Animated Preview Pane */}
                              <div className="col-span-4 rounded-xl bg-navy/70 border border-steel/20 p-3 flex flex-col justify-between relative overflow-hidden">
                                <div className="w-8 h-8 rounded-lg bg-teal/30 border border-steel/30 flex items-center justify-center">
                                  {iconMap[SERVICES_MEGA_MENU[hoveredServiceIdx]?.icon]}
                                </div>
                                <motion.div
                                  key={hoveredServiceIdx}
                                  initial={{ opacity: 0, y: 8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <span className="block text-[10px] font-mono uppercase tracking-wider text-steel/80 mb-1">
                                    {SERVICES_MEGA_MENU[hoveredServiceIdx]?.badge}
                                  </span>
                                  <p className="text-xs text-white/85 leading-relaxed">
                                    {SERVICES_MEGA_MENU[hoveredServiceIdx]?.description}
                                  </p>
                                </motion.div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={cn(
                      'group relative px-4 py-2 rounded-full text-sm font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel',
                      useLightText ? 'text-white/85 hover:text-white' : 'text-navy/85 hover:text-navy'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ duration: DURATION.fast, ease: EASE.out }}
                        className={cn(
                          'absolute inset-0 rounded-full -z-10',
                          useLightText
                            ? 'bg-teal/30 border border-steel/35'
                            : 'bg-steel/40 border border-teal/30'
                        )}
                      />
                    )}
                    {/* Text Roll on Hover */}
                    <span className="relative block overflow-hidden h-[1.25em] leading-[1.25em]">
                      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="block transition-transform duration-300 ease-out group-hover:-translate-y-full text-steel"
                      >
                        {item.label}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Right Action: CTA Button */}
            <Link to="/contact">
              <Button
                variant="primary"
                size="md"
                className="text-xs font-bold uppercase tracking-wider shadow-brand-glow border border-steel/25"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </Link>
          </div>

          {/* Mobile Animated Hamburger Toggle */}
          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              'md:hidden p-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel',
              useLightText
                ? 'text-white hover:text-steel hover:bg-white/10'
                : 'text-navy hover:text-teal hover:bg-steel/30'
            )}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            <motion.div
              animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.25 }}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.div>
          </button>
        </nav>
      </header>

      {/* Mobile Full-Screen Midnight Panel with Circular Reveal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ clipPath: 'circle(0% at calc(100% - 36px) 32px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 36px) 32px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 36px) 32px)' }}
            transition={{ duration: 0.45, ease: EASE.inOut }}
            className="fixed inset-0 z-[55] bg-midnight text-white flex flex-col justify-between pt-24 pb-8 px-6 sm:px-8 md:hidden overflow-y-auto"
          >
            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-steel/15">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-steel font-bold">
                  || Navigation
                </span>
                <span className="text-[10px] font-mono text-white/50">11 11 DIGITAL</span>
              </div>

              <nav className="flex flex-col space-y-1">
                {MAIN_NAV_ITEMS.map((item, idx) => {
                  const isServices = item.label === 'Services';
                  if (isServices) {
                    return (
                      <div key={item.href} className="py-2 border-y border-white/10 my-1">
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                          className="w-full py-1 text-xl font-display font-bold text-white hover:text-steel transition-colors flex items-center justify-between text-left"
                        >
                          <span className="flex items-center gap-2">
                            {item.label}
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal/30 text-steel font-bold">
                              4 CRAFTS
                            </span>
                          </span>
                          <ChevronDown
                            className={cn(
                              'w-5 h-5 text-white/60 transition-transform duration-200',
                              mobileServicesOpen && 'rotate-180 text-steel'
                            )}
                          />
                        </button>

                        {mobileServicesOpen && (
                          <div className="grid grid-cols-1 gap-2 pt-3 pl-1">
                            {SERVICES_MEGA_MENU.map((service) => (
                              <Link
                                key={service.href}
                                to={service.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-steel/40 text-xs font-semibold text-white/90 hover:text-white transition-all flex items-center justify-between"
                              >
                                <div className="flex items-center gap-3">
                                  <span className="w-7 h-7 rounded-lg bg-navy border border-steel/25 flex items-center justify-center text-steel">
                                    {iconMap[service.icon]}
                                  </span>
                                  <span className="text-sm font-medium">{service.title}</span>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-steel" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + idx * 0.05, duration: 0.3 }}
                    >
                      <Link
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="py-2.5 text-xl font-display font-bold text-white hover:text-steel transition-colors flex items-center justify-between"
                      >
                        <span>{item.label}</span>
                        <span className="text-xs font-mono text-white/35">0{idx + 1}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Call, WhatsApp, and Gmail Actions */}
            <div className="relative z-10 pt-5 border-t border-white/10 flex flex-col gap-3 mt-4">
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="p-3 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center gap-1.5 text-xs font-mono text-white/85 hover:text-white hover:border-steel/40 transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-steel" />
                  <span>Call</span>
                </a>
                <a
                  href={CONTACT_INFO.whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#25D366]/15 border border-[#25D366]/35 flex items-center justify-center gap-1 text-xs font-mono text-emerald-400 hover:bg-[#25D366]/25 transition-all font-bold"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={CONTACT_INFO.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center gap-1.5 text-xs font-mono text-white/85 hover:text-white hover:border-steel/40 transition-all"
                >
                  <Mail className="w-3.5 h-3.5 text-steel" />
                  <span>Gmail</span>
                </a>
              </div>

              <Button
                to="/contact"
                variant="primary"
                size="lg"
                className="w-full justify-center shadow-brand-glow font-bold uppercase tracking-wider text-xs py-3.5"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
