import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '@/data/navigation';
import { Magnetic } from '@/components/motion/Magnetic';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { AmbientBackground, Eyebrow, GRADIENT_TEXT_LIGHT } from '@/components/home/premium';
import teamMeetingImg from '@/assets/stock/team-meeting.jpg';
import heroTeamImg from '@/assets/stock/hero-team.jpg';
import handshakeImg from '@/assets/stock/handshake.jpg';

export const FreeAuditCTA = () => {

  return (
    <section data-theme="dark" className="w-full">
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-navy via-[#1D3550] to-midnight px-[clamp(1.25rem,4vw,4.5rem)] py-24 text-center text-white sm:py-32">
        {/* Real photo backdrop under a deep navy wash — content stays high-contrast */}
        <img
          src={teamMeetingImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(10,26,44,0.96)_0%,rgba(29,53,80,0.92)_52%,rgba(20,108,126,0.82)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,26,44,0.55)_100%)]"
        />
        {/* Layered photo cards flanking the headline on wide screens */}
        <div aria-hidden="true" className="pointer-events-none absolute left-10 top-1/2 hidden w-48 -translate-y-1/2 -rotate-6 xl:block 2xl:left-20 2xl:w-56">
          <img
            src={heroTeamImg}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[24px] border border-white/25 object-cover shadow-[0_36px_70px_-28px_rgba(0,0,0,0.85)]"
          />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-10 top-1/2 hidden w-48 -translate-y-1/2 rotate-6 xl:block 2xl:right-20 2xl:w-56">
          <img
            src={handshakeImg}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[24px] border border-white/25 object-cover shadow-[0_36px_70px_-28px_rgba(0,0,0,0.85)]"
          />
        </div>
        <AmbientBackground variant="dark" />
        {/* Concentric rings behind the headline */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {[340, 540, 760].map((size) => (
            <span
              key={size}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-steel/10"
              style={{ width: size, height: size }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-3xl space-y-7">
          <FadeUp>
            <Eyebrow dark>Ready When You Are</Eyebrow>
          </FadeUp>

          <FadeUp delay={0.08}>
            <LetterStream as="h2" className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-5xl md:text-6xl">
              Let’s make your business{' '}
              <span className={GRADIENT_TEXT_LIGHT}>impossible to ignore.</span>
            </LetterStream>
          </FadeUp>

          <FadeUp delay={0.16}>
            <p className="mx-auto max-w-xl font-body text-base leading-relaxed text-steel/90 sm:text-lg">
              A new website, better ads, or videos people actually watch, tell us your goal and we will plan the next step together.
            </p>
          </FadeUp>

          <FadeUp delay={0.24}>
            <div className="flex flex-col items-center justify-center gap-4 pt-3 sm:flex-row">
              <Magnetic>
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-8 py-4 font-body text-sm font-bold text-navy shadow-[0_20px_44px_-14px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-cloud sm:text-base"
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
                className="inline-flex items-center gap-2 rounded-full border border-steel/40 bg-white/[0.06] px-8 py-4 font-body text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-steel/70 hover:bg-white/10 sm:text-base"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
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
