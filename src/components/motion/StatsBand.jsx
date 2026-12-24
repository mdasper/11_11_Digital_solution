import React from 'react';
import { STATS } from '@/data/stats';
import { Counter } from '@/components/motion/Counter';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { AmbientBackground, Eyebrow, GRADIENT_TEXT, GRADIENT_TEXT_LIGHT } from '@/components/home/premium';
import { Globe, Briefcase, Layers } from 'lucide-react';
import statsBandTeamImg from '@/assets/unique/c-stats-band-team.jpg';

const STAT_ICONS = [Globe, Briefcase, Layers];

export const StatsBand = () => {
  return (
    <section
      data-theme="light"
      className="relative overflow-hidden border-y border-navy/10 bg-gradient-to-b from-white via-cloud to-[#EDF3F7] py-20 text-navy sm:py-28"
    >
      {/* Subtle real-photo texture beneath the light wash; cards stay opaque */}
      <img
        src={statsBandTeamImg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(237,243,247,0.78)_50%,rgba(255,255,255,0.90)_100%)]"
      />
      <AmbientBackground variant="light" />
      <div className="relative z-10 w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <FadeUp className="mb-12 flex flex-col items-center text-center sm:mb-14">
          <Eyebrow>Small Team, Real Work</Eyebrow>
          <LetterStream as="h2" className="mt-5 font-display text-3xl font-extrabold tracking-[-0.025em] text-midnight sm:text-4xl md:text-5xl">
            Real work, in simple numbers.
          </LetterStream>
        </FadeUp>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
          {STATS.map((stat, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <FadeUp key={stat.label} delay={idx * 0.12} y={32}>
                <div
                  className={`group relative h-full overflow-hidden rounded-[28px] p-8 text-center transition-all duration-500 hover:-translate-y-1.5 hover:border-teal/40 sm:p-10 ${
                    idx === 1
                      ? 'border border-white/10 bg-gradient-to-b from-navy to-midnight shadow-[0_36px_72px_-32px_rgba(14,34,56,0.75)]'
                      : 'border border-navy/15 bg-white shadow-card'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 left-1/2 h-32 w-48 -translate-x-1/2 rounded-full bg-teal-vivid/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className={`relative mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
                      idx === 1
                        ? 'border border-white/15 bg-white/10 text-[#8FD8E2]'
                        : 'border border-teal/25 bg-gradient-to-br from-cloud to-steel/40 text-teal-deep'
                    }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className={`relative mb-2 font-display text-6xl font-extrabold tracking-tight sm:text-7xl ${idx === 1 ? GRADIENT_TEXT_LIGHT : GRADIENT_TEXT}`}>
                    <Counter end={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </div>
                  <LetterStream as="h3" className={`relative mb-1.5 font-display text-lg font-bold ${idx === 1 ? 'text-white' : 'text-navy-deep'}`}>
                    {stat.label}
                  </LetterStream>
                  <p className={`relative mx-auto max-w-xs font-body text-sm leading-relaxed ${idx === 1 ? 'text-steel' : 'text-muted'}`}>
                    {stat.sublabel}
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-teal/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsBand;
