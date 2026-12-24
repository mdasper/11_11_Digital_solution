import React, { useState } from 'react';
import { WEBSITES_DATA } from '@/data/websites';

export function WebsiteTypesGrid() {
  const [activeId, setActiveId] = useState(WEBSITES_DATA.types[0].id);

  return (
    <section data-theme="light" className="py-16 sm:py-24 bg-surface border-b border-navy/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal block mb-3">
            What We Build
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            Websites tailored to your goal.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WEBSITES_DATA.types.map((type) => {
            const isExpanded = activeId === type.id;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => setActiveId(type.id)}
                onMouseEnter={() => setActiveId(type.id)}
                aria-expanded={isExpanded}
                className={`text-left rounded-3xl border p-6 transition-all duration-300 flex flex-col justify-between gap-4 ${
                  isExpanded
                    ? 'bg-navy text-white border-navy shadow-lg'
                    : 'bg-cloud text-navy border-steel/40 hover:border-teal'
                }`}
              >
                <div>
                  <h3 className="font-heading text-xl font-bold mb-2">
                    {type.title}
                  </h3>
                  <p
                    className={`font-body text-sm leading-relaxed ${
                      isExpanded ? 'text-steel' : 'text-navy/75'
                    }`}
                  >
                    {type.summary}
                  </p>
                </div>

                {isExpanded && (
                  <p className="font-body text-xs sm:text-sm text-white/90 pt-3 border-t border-white/15 leading-relaxed">
                    {type.details}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
