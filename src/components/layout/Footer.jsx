import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone, MessageCircle, Linkedin } from 'lucide-react';
import logoImg from '@/assets/logo-dark-bg.png';
import { MAIN_NAV_ITEMS, SERVICES_MEGA_MENU, CONTACT_INFO } from '@/data/navigation';
import { gsap } from '@/lib/gsap';
import {
  useReducedMotion,
  getStoredReducedMotion,
  setStoredReducedMotion,
} from '@/hooks/useReducedMotion';

const WORDMARK_LETTERS = '11 11 DIGITAL'.split('');

export const Footer = () => {
  const footerRef = useRef(null);
  const wordmarkRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  // Live IST clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: CONTACT_INFO.timezone || 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  // Scroll progress for Back to top ring
  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Wordmark letter rise animation
  useEffect(() => {
    if (reducedMotion || !footerRef.current || !wordmarkRef.current) return;

    const ctx = gsap.context(() => {
      const letters = wordmarkRef.current.querySelectorAll('.wordmark-letter');
      gsap.from(letters, {
        yPercent: 110,
        opacity: 0,
        stagger: 0.035,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: wordmarkRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const scrollToTop = () => {
    if (window.lenis && typeof window.lenis.scrollTo === 'function') {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const ringRadius = 18;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - scrollProgress);

  return (
    <footer
      ref={footerRef}
      data-theme="dark"
      className="relative bg-midnight text-white rounded-t-[2rem] sm:rounded-t-[3rem] border-t border-steel/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-24 sm:pb-12">
        {/* Top: Headline + Gmail + Copy */}
        <div className="pb-12 sm:pb-16 border-b border-steel/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-steel/30 bg-white/5 px-3.5 py-1 font-body text-xs font-semibold uppercase tracking-[0.18em] text-steel">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              Start a Conversation
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              Have an idea?
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={CONTACT_INFO.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] rounded-full bg-white text-navy px-5 py-2.5 font-body text-sm sm:text-base font-semibold hover:bg-cloud transition-colors"
            >
              <Mail className="w-4 h-4 text-teal shrink-0" />
              <span className="truncate">{CONTACT_INFO.email}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full border border-steel/35 bg-white/5 px-5 py-2.5 font-body text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-teal" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-steel" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Middle: Brand summary, Pages, Services, Contact */}
        <div className="py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-b border-steel/15">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src={logoImg}
                alt="11 11 Digital Solutions"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="font-body text-sm sm:text-base text-steel/85 leading-relaxed max-w-sm">
              Custom websites, targeted digital marketing, reels production, and video editing built for businesses that care about craft.
            </p>
            <p className="font-body text-xs text-steel/60">
              {CONTACT_INFO.location}
            </p>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-steel/70">
              Pages
            </h3>
            <ul className="space-y-1">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="inline-flex items-center min-h-[44px] font-body text-sm text-white/90 hover:text-steel transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-steel/70">
              Services
            </h3>
            <ul className="space-y-1">
              {SERVICES_MEGA_MENU.map((service) => (
                <li key={service.href}>
                  <Link
                    to={service.href}
                    className="inline-flex items-center min-h-[44px] font-body text-sm text-white/90 hover:text-steel transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-steel/70">
              Contact
            </h3>
            <ul className="space-y-1">
              <li>
                <a
                  href={`tel:+${CONTACT_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 min-h-[44px] font-body text-sm text-white/90 hover:text-steel transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal shrink-0" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 min-h-[44px] font-body text-sm text-white/90 hover:text-steel transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 min-h-[44px] font-body text-sm text-white/90 hover:text-steel transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-steel shrink-0" />
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Wordmark */}
        <div
          ref={wordmarkRef}
          aria-hidden="true"
          className="py-8 sm:py-10 overflow-hidden select-none"
        >
          <div className="flex justify-between items-center w-full font-heading font-extrabold text-[11vw] sm:text-[10.5vw] lg:text-[9.5vw] leading-none tracking-tighter">
            {WORDMARK_LETTERS.map((char, idx) => (
              <span
                key={idx}
                className="wordmark-letter inline-block text-teal hover:text-steel transition-colors duration-200 cursor-default"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Meta + Back to Top */}
        <div className="pt-6 border-t border-steel/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-body text-steel/75">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <span>© {new Date().getFullYear()} 11 11 Digital Solutions</span>
            {istTime && (
              <span className="inline-flex items-center gap-1.5 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                {istTime}
              </span>
            )}
            <button
              type="button"
              onClick={() => setStoredReducedMotion(!getStoredReducedMotion())}
              aria-pressed={reducedMotion}
              className="inline-flex items-center gap-1.5 rounded-full border border-steel/30 px-3 py-1 text-xs font-semibold text-steel hover:text-white hover:border-steel transition-colors"
            >
              Motion: {reducedMotion ? 'Reduced' : 'On'}
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-3 min-h-[44px] px-3 py-1.5 rounded-full hover:bg-white/5 transition-colors text-white"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-steel">
              Back to top
            </span>
            <span className="relative w-10 h-10 flex items-center justify-center">
              <svg className="w-10 h-10 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
                <circle
                  cx="22"
                  cy="22"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.2"
                  strokeWidth="2"
                />
                <circle
                  cx="22"
                  cy="22"
                  r={ringRadius}
                  fill="none"
                  stroke="#507F91"
                  strokeWidth="2"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                />
              </svg>
              <ArrowUp className="w-4 h-4 absolute text-white" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
