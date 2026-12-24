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
import logoLight from '@/assets/logo-light-enhanced.png';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { DURATION, EASE, SPRING } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Flush full-width light-glass top bar matching the logo's icy ground:
 * the navy/teal lockup (contrast-enhanced variant) sits large on
 * white glass so it pops clearly over every section; on scroll
 * the bar solidifies and gains shadow.
 */
export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredServiceIdx, setHoveredServiceIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const reducedMotion = useReducedMotion();

  const location = useLocation();
  const servicesWrapperRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const hamburgerRef = useRef(null);

  // Scroll state + progress (rAF-throttled, passive)
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // Close menus on route change
  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Close mega menu on Escape or outside click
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

  // Lock background scroll (including Lenis) + focus trap in mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.__lenis?.start?.();
      return undefined;
    }
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop?.();

    // If the viewport grows to desktop size while the drawer is open
    // (rotate/resize), the drawer is hidden by CSS — close it properly
    // so the scroll lock above can never leak and freeze the page.
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const handleBreakpoint = (e) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    desktopQuery.addEventListener?.('change', handleBreakpoint);

    const drawer = mobileDrawerRef.current;
    const focusableSelectors =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const t = setTimeout(() => {
      drawer?.querySelector(focusableSelectors)?.focus();
    }, 60);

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
      desktopQuery.removeEventListener?.('change', handleBreakpoint);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.__lenis?.start?.();
    };
  }, [mobileMenuOpen]);

  const iconMap = {
    Globe: <Globe className="w-4 h-4" />,
    TrendingUp: <TrendingUp className="w-4 h-4" />,
    Smartphone: <Smartphone className="w-4 h-4" />,
    Film: <Film className="w-4 h-4" />,
  };

  const linkClasses = (isActive) =>
    cn(
      'group relative isolate flex items-center gap-1.5 rounded-full px-4 py-2',
      'text-sm font-semibold tracking-wide transition-colors duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-vivid focus-visible:ring-offset-2',
      isActive ? 'text-white' : 'text-navy/85 hover:text-navy-deep'
    );

  const activePill = (
    <motion.span
      layoutId="navbar-active-pill"
      transition={reducedMotion ? { duration: 0 } : SPRING.snappy}
      className="absolute inset-0 -z-10 rounded-full bg-brand-grad shadow-brand-glow"
      aria-hidden="true"
    />
  );
  const hoverWash = (
    <span
      className="absolute inset-0 -z-10 rounded-full bg-cloud opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      aria-hidden="true"
    />
  );

  return (
    <>
      {/* Header is always fixed and always visible: no entrance
          transform/opacity that could leave it hidden or offset. */}
      <header className="fixed inset-x-0 top-0 z-[70] w-full">
        <motion.nav
          aria-label="Main Navigation"
          initial={false}
          className={cn(
            'glass-nav relative flex w-full items-center justify-between',
            'px-[clamp(1.25rem,4vw,4.5rem)] transition-[padding,box-shadow,background-color] duration-300 ease-brand',
            isScrolled
              ? 'glass-nav-solid py-2 shadow-lift'
              : 'py-2.5 sm:py-3'
          )}
        >
          {/* Scroll progress — teal into a warm tip */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full origin-left bg-gradient-to-r from-teal-vivid via-teal to-highlight"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>

          {/* Brand — navy/teal logo large on light glass, always legible */}
          <Link
            to="/"
            onClick={() => {
              setMobileMenuOpen(false);
              setServicesOpen(false);
            }}
            aria-label="11 11 Digital Solutions — home"
            className="group relative z-20 shrink-0 rounded-xl py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-vivid"
          >
            <img
              src={logoLight}
              alt="11 11 Digital Solutions"
              className={cn(
                'w-auto object-contain transition-all duration-300 ease-brand group-hover:scale-[1.03]',
                isScrolled ? 'h-12 sm:h-14' : 'h-14 sm:h-16'
              )}
            />
          </Link>

          {/* Desktop links + CTA */}
          <div className="hidden items-center gap-2 md:flex lg:gap-4">
            <div className="flex items-center gap-0.5 lg:gap-1">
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
                        aria-current={isActive ? 'page' : undefined}
                        className={linkClasses(isActive)}
                      >
                        {isActive ? activePill : hoverWash}
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            'h-3.5 w-3.5 transition-transform duration-300 ease-brand',
                            servicesOpen && 'rotate-180'
                          )}
                          aria-hidden="true"
                        />
                      </Link>

                      <AnimatePresence>
                        {servicesOpen && (
                          <div className="absolute left-1/2 top-full z-50 w-[540px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3">
                          <motion.div
                            initial={
                              reducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 10, scale: 0.985, filter: 'blur(4px)' }
                            }
                            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                            exit={
                              reducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 6, scale: 0.99, filter: 'blur(3px)' }
                            }
                            transition={{ duration: DURATION.fast, ease: EASE.out }}
                          >
                            <div className="glass-light relative grid grid-cols-12 gap-3 overflow-hidden rounded-[24px] bg-white/[0.97] p-3 shadow-lift">
                              <div className="hairline-grad pointer-events-none absolute inset-x-8 top-0" aria-hidden="true" />

                              <div className="col-span-8 flex flex-col gap-1">
                                {SERVICES_MEGA_MENU.map((service, idx) => (
                                  <Link
                                    key={service.href}
                                    to={service.href}
                                    onMouseEnter={() => setHoveredServiceIdx(idx)}
                                    onFocus={() => setHoveredServiceIdx(idx)}
                                    onClick={() => setServicesOpen(false)}
                                    className="group flex items-center justify-between rounded-2xl border border-transparent px-3 py-2.5 transition-all duration-200 hover:border-steel/60 hover:bg-cloud/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-vivid"
                                  >
                                    <span className="flex min-w-0 items-center gap-3">
                                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cloud text-teal-deep transition-all duration-200 group-hover:bg-brand-grad group-hover:text-white group-hover:shadow-brand-glow">
                                        {iconMap[service.icon]}
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block truncate text-sm font-semibold text-navy-deep">
                                          {service.title}
                                        </span>
                                        <span className="block truncate text-[11px] text-muted">
                                          {service.tagline}
                                        </span>
                                      </span>
                                    </span>
                                    <ArrowRight
                                      className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-teal-vivid opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                ))}
                              </div>

                              {/* Preview pane */}
                              <div className="relative col-span-4 flex flex-col justify-between overflow-hidden rounded-2xl bg-dark-grad p-3.5 text-white">
                                <div
                                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-teal-vivid/40 blur-2xl"
                                  aria-hidden="true"
                                />
                                <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-steel/30 bg-white/10 text-steel">
                                  {iconMap[SERVICES_MEGA_MENU[hoveredServiceIdx]?.icon]}
                                </span>
                                <motion.div
                                  key={hoveredServiceIdx}
                                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.22, ease: EASE.out }}
                                  className="relative"
                                >
                                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-highlight">
                                    {SERVICES_MEGA_MENU[hoveredServiceIdx]?.badge}
                                  </span>
                                  <p className="text-xs leading-relaxed text-white/85">
                                    {SERVICES_MEGA_MENU[hoveredServiceIdx]?.description}
                                  </p>
                                </motion.div>
                              </div>
                            </div>
                          </motion.div>
                          </div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={linkClasses(isActive)}
                  >
                    {isActive ? activePill : hoverWash}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <Button
              to="/contact"
              variant="primary"
              size="md"
              icon={false}
              className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
            >
              <span>Get a Free Quote</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-brand group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
          </div>

          {/* Mobile toggle — dark on light glass, always visible */}
          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full text-navy-deep transition-colors duration-200 md:hidden',
              'hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-vivid',
              mobileMenuOpen && 'bg-cloud'
            )}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <motion.span
              animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
              transition={reducedMotion ? { duration: 0 } : SPRING.snappy}
              className="flex"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.span>
          </button>
        </motion.nav>
      </header>

      {/* Mobile full-screen panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={mobileDrawerRef}
            id="mobile-navigation"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: 'circle(0% at calc(100% - 3rem) 2.75rem)' }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { clipPath: 'circle(150% at calc(100% - 3rem) 2.75rem)' }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: 'circle(0% at calc(100% - 3rem) 2.75rem)' }
            }
            transition={{ duration: reducedMotion ? 0.15 : 0.5, ease: EASE.inOut }}
            className="noise fixed inset-0 z-[80] flex h-[100dvh] w-full touch-pan-y flex-col justify-start overflow-y-auto overscroll-contain bg-dark-grad px-[clamp(1.25rem,4vw,4.5rem)] pb-8 pt-5 text-white md:hidden"
          >
            <div
              className="animate-orb pointer-events-none absolute -right-24 top-16 h-64 w-64 rounded-full bg-teal-vivid/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-24 bottom-24 h-56 w-56 rounded-full bg-highlight/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-steel/15 pb-4">
                <span className="inline-flex rounded-2xl bg-white px-3 py-1.5 shadow-lift">
                  <img
                    src={logoLight}
                    alt="11 11 Digital Solutions"
                    className="h-11 w-auto object-contain"
                  />
                </span>
                <span className="flex items-center gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-steel/80">
                    Navigation
                  </span>
                  {/* Drawer sits above the header (z-80 > z-70), so it
                      carries its own always-reachable close button. */}
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close Menu"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </span>
              </div>

              <nav className="flex flex-col" aria-label="Mobile">
                {MAIN_NAV_ITEMS.map((item, idx) => {
                  const isServices = item.label === 'Services';
                  const isActive = isServices
                    ? location.pathname.startsWith('/services')
                    : location.pathname === item.href;

                  if (isServices) {
                    return (
                      <motion.div
                        key={item.href}
                        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + idx * 0.06, duration: 0.35, ease: EASE.out }}
                        className="my-1 border-y border-white/10 py-2"
                      >
                        {/* Label navigates to /services itself; the
                            chevron is a separate submenu toggle, so
                            mobile users can reach the Services page. */}
                        <div className="flex w-full items-center justify-between py-1.5">
                          <Link
                            to={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            aria-current={isActive ? 'page' : undefined}
                            className="flex items-center gap-2.5 rounded-xl font-heading text-[1.65rem] font-bold text-white transition-colors hover:text-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel"
                          >
                            {item.label}
                            <span className="rounded-full bg-teal-vivid/25 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#8FD8E2]">
                              4 CRAFTS
                            </span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                            aria-expanded={mobileServicesOpen}
                            aria-label={mobileServicesOpen ? 'Hide services list' : 'Show services list'}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel"
                          >
                            <ChevronDown
                              className={cn(
                                'h-5 w-5 transition-transform duration-300 ease-brand',
                                mobileServicesOpen && 'rotate-180 text-highlight'
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: reducedMotion ? 0 : 0.35, ease: EASE.out }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-1 gap-2 pb-2 pt-3">
                                {SERVICES_MEGA_MENU.map((service, sIdx) => (
                                  <motion.div
                                    key={service.href}
                                    initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: sIdx * 0.05, duration: 0.3, ease: EASE.out }}
                                  >
                                    <Link
                                      to={service.href}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-sm font-semibold text-white/90 transition-all duration-200 hover:border-steel/40 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel"
                                    >
                                      <span className="flex items-center gap-3">
                                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-steel/25 bg-navy text-steel">
                                          {iconMap[service.icon]}
                                        </span>
                                        {service.title}
                                      </span>
                                      <ArrowRight className="h-3.5 w-3.5 text-steel" aria-hidden="true" />
                                    </Link>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={item.href}
                      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + idx * 0.06, duration: 0.35, ease: EASE.out }}
                    >
                      <Link
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'group flex items-center justify-between rounded-2xl px-3 py-3 font-heading text-[1.65rem] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel',
                          isActive ? 'bg-white/[0.08] text-white' : 'text-white/90 hover:bg-white/[0.05] hover:text-white'
                        )}
                      >
                        <span className="flex items-center gap-3">
                          {isActive && (
                            <span className="h-2 w-2 rounded-full bg-highlight" aria-hidden="true" />
                          )}
                          {item.label}
                        </span>
                        <span className="text-xs font-semibold text-white/35 transition-colors group-hover:text-steel">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Quick contact actions */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.4, ease: EASE.out }}
              className="relative z-10 mt-auto flex flex-col gap-3 border-t border-white/10 pt-5 before:block before:h-2 before:content-['']"
            >
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-xs font-semibold text-white/85 transition-all hover:border-steel/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel"
                >
                  <Phone className="h-3.5 w-3.5 text-steel" aria-hidden="true" />
                  <span>Call</span>
                </a>
                <a
                  href={CONTACT_INFO.whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-center gap-1 rounded-2xl border border-[#25D366]/35 bg-[#25D366]/15 p-3 text-xs font-bold text-emerald-300 transition-all hover:bg-[#25D366]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-xs font-semibold text-white/85 transition-all hover:border-steel/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel"
                >
                  <Mail className="h-3.5 w-3.5 text-steel" aria-hidden="true" />
                  <span>Gmail</span>
                </a>
              </div>

              <Button
                to="/contact"
                variant="primary"
                size="lg"
                icon={false}
                className="w-full justify-center py-3.5 text-xs font-bold uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Start Your Project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-brand group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
