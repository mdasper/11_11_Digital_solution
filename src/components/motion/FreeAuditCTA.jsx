import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '@/data/navigation';
import { Magnetic } from '@/components/motion/Magnetic';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const FreeAuditCTA = () => {
  const wrapperRef = useRef(null);
  const blockRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current || !blockRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        blockRef.current,
        {
          borderRadius: '2rem',
          scale: 0.94,
        },
        {
          borderRadius: '0rem',
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 85%',
            end: 'top 30%',
            scrub: 0.6,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={wrapperRef}
      data-theme="dark"
      className="bg-cloud pt-8 sm:pt-12"
    >
      <div
        ref={blockRef}
        className="w-full bg-navy text-white px-5 sm:px-8 lg:px-12 py-20 sm:py-28 text-center shadow-2xl will-change-transform"
      >
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-steel/30 bg-white/10 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-steel">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            Ready When You Are
          </span>

          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Let’s build something worth remembering.
          </h2>

          <p className="font-body text-base sm:text-lg text-steel/90 max-w-xl mx-auto leading-relaxed">
            Whether you need a custom website, targeted marketing, or short-form video production, let’s talk about your next step.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Magnetic>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white text-navy px-7 py-3.5 font-body text-sm sm:text-base font-semibold hover:bg-cloud transition-colors shadow-lg"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnetic>

            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-steel/40 bg-white/5 text-white px-7 py-3.5 font-body text-sm sm:text-base font-semibold hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeAuditCTA;
