import React from 'react';
import { STATS } from '@/data/stats';
import { Counter } from '@/components/motion/Counter';
import { Globe, Briefcase, Layers } from 'lucide-react';

const STAT_ICONS = [Globe, Briefcase, Layers];

export const StatsBand = () => {
  return (
    <section
      data-theme="dark"
      className="py-20 sm:py-24 bg-midnight border-y border-white/10 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex justify-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/15">
            <span className="w-2 h-2 rounded-full bg-teal" />
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-steel uppercase">
              By The Numbers
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STATS.map((stat, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center p-7 sm:p-9 rounded-3xl bg-navy/70 border border-steel/20 shadow-lg"
              >
                <div className="w-12 h-12 rounded-2xl bg-teal/20 border border-teal/35 flex items-center justify-center mb-5 text-steel">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="font-heading text-5xl sm:text-6xl font-bold text-white mb-2 tracking-tight">
                  <Counter
                    end={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>

                <h3 className="font-heading text-lg font-semibold text-white mb-1">
                  {stat.label}
                </h3>
                <p className="font-body text-sm text-steel/85 max-w-xs">
                  {stat.sublabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsBand;
