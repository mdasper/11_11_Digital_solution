import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone, MessageCircle, Linkedin } from 'lucide-react';
import logoImg from '@/assets/logo-light-enhanced.png';
import { MAIN_NAV_ITEMS, SERVICES_MEGA_MENU, CONTACT_INFO } from '@/data/navigation';
import { gsap } from '@/lib/gsap';
import { LetterStream } from '@/components/motion/LetterStream';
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
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const ringRadius = 18;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - scrollProgress);

  return (
    <footer
      ref={footerRef}
      data-theme="dark"
      className="noise relative w-full overflow-hidden bg-dark-grad text-white"
    >
      <div className="hairline-grad absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="mesh-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="animate-orb pointer-events-none absolute -top-32 right-[-6rem] h-80 w-80 rounded-full bg-teal-vivid/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-10 left-[-7rem] h-72 w-72 rounded-full bg-highlight/10 blur-3xl" aria-hidden="true" />
      <div className="relative z-10 w-full px-[clamp(1.25rem,4vw,4.5rem)] pb-24 pt-16 sm:pb-12 sm:pt-20">
        {/* Top: Headline + Gmail + Copy */}
        <div className="pb-12 sm:pb-16 border-b border-steel/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <span className="eyebrow eyebrow-dark">
              Say Hello
            </span>
            <LetterStream as="h2" className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Have an <span className="text-gradient-light">idea? Let’s build it.</span>
            </LetterStream>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={CONTACT_INFO.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-white px-5 py-2.5 font-body text-sm font-semibold text-navy-deep shadow-lift transition-all duration-300 ease-brand hover:-translate-y-0.5 hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight sm:text-base"
            >
              <Mail className="w-4 h-4 text-teal shrink-0" />
              <span className="truncate">{CONTACT_INFO.email}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-steel/35 bg-white/5 px-5 py-2.5 font-body text-sm font-semibold text-white backdrop-blur transition-all duration-300 ease-brand hover:-translate-y-0.5 hover:border-steel/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-teal" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-steel" />
                  <span>Copy our email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Middle: Brand summary, Pages, Services, Contact */}
        <div className="py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-b border-steel/15">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="11 11 Digital Solutions — home" className="inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight">
              <span className="inline-flex rounded-[20px] bg-white px-4 py-2.5 shadow-lift">
              <img
                src={logoImg}
                alt="11 11 Digital Solutions"
                className="h-14 w-auto object-contain transition-transform duration-300 ease-brand hover:scale-[1.03] sm:h-16"
              />
              </span>
            </Link>
            <p className="font-body text-sm sm:text-base text-steel/85 leading-relaxed max-w-sm">
              Websites that bring you customers, ads that reach the right people, and short videos people actually watch.
            </p>
            <p className="font-body text-xs text-steel/60">
              {CONTACT_INFO.location}
            </p>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.18em] text-steel/80 after:h-px after:w-6 after:bg-gradient-to-r after:from-highlight/70 after:to-transparent">
              Pages
            </h3>
            <ul className="space-y-1">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="link-underline inline-flex min-h-[44px] items-center font-body text-[15px] text-white/85 transition-all duration-200 hover:translate-x-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.18em] text-steel/80 after:h-px after:w-6 after:bg-gradient-to-r after:from-highlight/70 after:to-transparent">
              Services
            </h3>
            <ul className="space-y-1">
              {SERVICES_MEGA_MENU.map((service) => (
                <li key={service.href}>
                  <Link
                    to={service.href}
                    className="link-underline inline-flex min-h-[44px] items-center font-body text-[15px] text-white/85 transition-all duration-200 hover:translate-x-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.18em] text-steel/80 after:h-px after:w-6 after:bg-gradient-to-r after:from-highlight/70 after:to-transparent">
              Contact
            </h3>
            <ul className="space-y-1">
              <li>
                <a
                  href={`tel:+${CONTACT_INFO.phoneRaw}`}
                  className="group inline-flex min-h-[44px] items-center gap-3 font-body text-[15px] text-white/85 transition-all duration-200 hover:translate-x-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-steel/25 bg-white/5 transition-colors group-hover:border-teal-vivid/60 group-hover:bg-teal-vivid/25"><Phone className="h-4 w-4 text-steel" aria-hidden="true" /></span>
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-3 font-body text-[15px] text-white/85 transition-all duration-200 hover:translate-x-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-steel/25 bg-white/5 transition-colors group-hover:border-[#25D366]/50 group-hover:bg-[#25D366]/15"><MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" /></span>
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-3 font-body text-[15px] text-white/85 transition-all duration-200 hover:translate-x-1 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-steel/25 bg-white/5 transition-colors group-hover:border-steel/60 group-hover:bg-white/10"><Linkedin className="h-4 w-4 text-steel" aria-hidden="true" /></span>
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
                className="wordmark-letter inline-block cursor-default bg-gradient-to-b from-white via-steel to-teal-vivid bg-clip-text text-transparent transition-all duration-300 hover:-translate-y-1 hover:from-highlight hover:via-white hover:to-teal-vivid"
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
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-steel/30 px-3.5 py-1 text-xs font-semibold text-steel transition-all duration-200 hover:border-steel hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
            >
              Motion: {reducedMotion ? 'Reduced' : 'On'}
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-transparent px-3 py-1.5 text-white transition-all duration-300 ease-brand hover:-translate-y-0.5 hover:border-steel/30 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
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
                  stroke="#0E5566"
                  strokeWidth="2"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                />
              </svg>
              <ArrowUp className="absolute h-4 w-4 text-white transition-transform duration-300 ease-brand group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
