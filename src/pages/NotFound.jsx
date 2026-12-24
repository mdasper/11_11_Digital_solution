import React, { useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import logoImg from '@/assets/logo-light-enhanced.png';
import { Magnetic } from '@/components/motion/Magnetic';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const QUICK_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const NotFound = () => {
  const reduced = useReducedMotion();
  const stageRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (reduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setTilt({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 14,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * -10,
    });
  };

  const rise = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.75, delay: reduced ? 0 : delay, ease: EASE.out },
  });

  return (
    <>
      <Helmet>
        <title>Page Not Found | 11 11 Digital Solutions</title>
      </Helmet>

      <section
        data-theme="light"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="relative flex min-h-[86vh] items-center justify-center overflow-hidden bg-cloud px-5 py-28 text-center"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-steel/35 blur-3xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 bottom-8 select-none font-display text-[10rem] font-extrabold leading-none tracking-tighter text-white/50"
        >
          11
        </span>

        <div className="relative mx-auto w-full max-w-xl">
          <motion.div {...rise(0)} className="mb-8 flex justify-center">
            <span className="eyebrow">Page Not Found</span>
          </motion.div>
          <motion.div {...rise(0)} ref={stageRef} className="relative mx-auto w-fit [perspective:900px]">
            {/* Orbit rings */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-teal/35 sm:h-80 sm:w-80 ${
                reduced ? '' : 'animate-spin [animation-duration:36s]'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-steel/60 sm:h-60 sm:w-60 ${
                reduced ? '' : 'animate-spin [animation-direction:reverse] [animation-duration:24s]'
              }`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 sm:h-80 sm:w-80"
            >
              <span
                className={`absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal shadow-[0_0_0_6px_rgba(27,154,170,0.18)] ${
                  reduced ? '' : 'animate-pulse'
                }`}
              />
            </span>

            <motion.div
              animate={reduced ? undefined : { rotateY: tilt.x, rotateX: tilt.y }}
              transition={{ type: 'spring', stiffness: 140, damping: 16 }}
              className="relative flex select-none items-center justify-center gap-2 font-display text-8xl font-extrabold tracking-[-0.05em] text-navy [transform-style:preserve-3d] sm:gap-4 sm:text-[10rem]"
              aria-hidden="true"
            >
              <span className="bg-[linear-gradient(160deg,#146C7E,#0E2238)] bg-clip-text text-transparent drop-shadow-[0_24px_36px_rgba(29,53,80,0.35)]">
                4
              </span>
              <motion.img
                src={logoImg}
                alt=""
                animate={reduced ? undefined : { y: [0, -12, 0], rotate: [0, -3, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-20 w-auto object-contain drop-shadow-[0_24px_36px_rgba(29,53,80,0.4)] sm:h-32"
              />
              <span className="bg-[linear-gradient(160deg,#146C7E,#0E2238)] bg-clip-text text-transparent drop-shadow-[0_24px_36px_rgba(29,53,80,0.35)]">
                4
              </span>
            </motion.div>
            <span className="sr-only">404</span>
          </motion.div>

          <motion.h1
            {...rise(0.12)}
            className="mt-10 font-display text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl"
          >
            Sorry, this page is not here.
          </motion.h1>

          <motion.p {...rise(0.2)} className="mx-auto mt-4 max-w-md font-body text-base leading-relaxed text-navy/75">
            The link may be old, or typed wrong. Go back home, or take a look at our recent work.
          </motion.p>

          <motion.div {...rise(0.28)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <Link
                to="/"
                className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] px-7 py-3 font-body text-sm font-semibold text-white shadow-[0_20px_44px_-18px_rgba(29,53,80,0.9)] transition-shadow duration-300 hover:shadow-[0_26px_54px_-18px_rgba(29,53,80,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                Go Back Home
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/work"
                className="group inline-flex min-h-[52px] items-center gap-2 rounded-full border border-navy/20 bg-white px-7 py-3 font-body text-sm font-semibold text-navy shadow-[0_16px_36px_-20px_rgba(14,34,56,0.5)] transition-all duration-300 hover:border-teal/60 hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none"
              >
                See Our Work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              </Link>
            </Magnetic>
          </motion.div>

          <motion.nav
            {...rise(0.36)}
            aria-label="Quick links"
            className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 border-t border-navy/10 pt-7"
          >
            {QUICK_LINKS.map((link, idx) => (
              <React.Fragment key={link.to}>
                {idx > 0 && <span className="h-1 w-1 rounded-full bg-teal/50" aria-hidden="true" />}
                <Link
                  to={link.to}
                  className="inline-flex min-h-[40px] items-center rounded-full px-3 font-body text-sm font-semibold text-navy/70 transition-colors duration-300 hover:bg-white hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal motion-reduce:transition-none"
                >
                  {link.label}
                </Link>
              </React.Fragment>
            ))}
          </motion.nav>
        </div>
      </section>
    </>
  );
};

export default NotFound;
