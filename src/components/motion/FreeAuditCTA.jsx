import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '@/data/navigation';
import { Magnetic } from '@/components/motion/Magnetic';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { AmbientBackground, Eyebrow, GRADIENT_TEXT } from '@/components/home/premium';
import ctaBackdropImg from '@/assets/unique/b-cta-backdrop.jpg';
import ctaLeftImg from '@/assets/unique/b-cta-left.jpg';
import ctaRightImg from '@/assets/unique/b-cta-right.jpg';

/**
 * FreeAuditCTA — closing call-to-action band.
 * Props (all optional, so existing usages keep the default copy):
 *   eyebrow  — small label above the headline (string)
 *   headline — headline content (string or React node, e.g. with a
 *              styled <span> accent); rendered through LetterStream
 *   copy     — supporting paragraph under the headline (string)
 */
export const FreeAuditCTA = ({
  eyebrow = 'Ready When You Are',
  headline = (
    <>
      Let’s make your business{' '}
      <span className={GRADIENT_TEXT}>impossible to ignore.</span>
    </>
  ),
  copy = 'A new website, better ads, or videos people actually watch, tell us your goal and we will plan the next step together.',
  images = [ctaBackdropImg, ctaLeftImg, ctaRightImg],
}) => {

  return (
    <section data-theme="light" className="w-full">
      <div className="relative w-full overflow-hidden border-t border-navy/10 bg-gradient-to-br from-white via-cloud to-[#DCE9F1] px-[clamp(1.25rem,4vw,4.5rem)] py-24 text-center text-navy sm:py-32">
        {/* Real photo backdrop under a light wash — content stays high-contrast */}
        <img
          src={images[0]}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.95)_0%,rgba(237,243,247,0.91)_52%,rgba(220,233,241,0.88)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(169,203,221,0.38)_100%)]"
        />
        {/* Layered photo cards flanking the headline on wide screens */}
        <div aria-hidden="true" className="pointer-events-none absolute left-10 top-1/2 hidden w-48 -translate-y-1/2 -rotate-6 xl:block 2xl:left-20 2xl:w-56">
          <img
            src={images[1]}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[24px] border-[3px] border-white object-cover shadow-[0_36px_70px_-28px_rgba(14,34,56,0.65)]"
          />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-10 top-1/2 hidden w-48 -translate-y-1/2 rotate-6 xl:block 2xl:right-20 2xl:w-56">
          <img
            src={images[2]}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[24px] border-[3px] border-white object-cover shadow-[0_36px_70px_-28px_rgba(14,34,56,0.65)]"
          />
        </div>
        <AmbientBackground variant="light" />
        {/* Concentric rings behind the headline */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {[340, 540, 760].map((size) => (
            <span
              key={size}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-navy/10"
              style={{ width: size, height: size }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-3xl space-y-7">
          <FadeUp>
            <Eyebrow>{eyebrow}</Eyebrow>
          </FadeUp>

          <FadeUp delay={0.08}>
            <LetterStream as="h2" className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-midnight sm:text-5xl md:text-6xl">
              {headline}
            </LetterStream>
          </FadeUp>

          <FadeUp delay={0.16}>
            <p className="mx-auto max-w-xl font-body text-base leading-relaxed text-muted sm:text-lg">
              {copy}
            </p>
          </FadeUp>

          <FadeUp delay={0.24}>
            <div className="flex flex-col items-center justify-center gap-4 pt-3 sm:flex-row">
              <Magnetic>
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-teal-deep to-navy px-8 py-4 font-body text-sm font-bold text-white shadow-[0_20px_44px_-14px_rgba(29,53,80,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_52px_-16px_rgba(20,108,126,0.7)] sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-steel/40 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full"
                  />
                  <span className="relative">Start Your Project</span>
                  <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white/85 px-8 py-4 font-body text-sm font-bold text-navy shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/50 hover:bg-white sm:text-base"
              >
                <MessageCircle className="h-4 w-4 text-[#128C4B]" />
                Chat on WhatsApp
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

export default FreeAuditCTA;
