import React from 'react';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';

export function WebsiteBeforeAfter() {
  return (
    <section data-theme="light" className="py-16 sm:py-24 bg-cloud border-b border-navy/10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-10">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal block mb-3">
            The Difference
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            Basic layout vs. 11 11 craft.
          </h2>
        </div>

        <BeforeAfterSlider
          ariaLabel="Compare basic layout and 11 11 custom design"
          after={
            <div className="w-full h-full bg-midnight text-white p-6 sm:p-10 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-sm text-steel">11 11 CUSTOM</span>
                <span className="rounded-full bg-teal/30 px-3 py-1 text-xs font-semibold">
                  Tailored UI
                </span>
              </div>
              <div className="space-y-3 max-w-md">
                <div className="font-heading text-2xl sm:text-3xl font-bold">
                  Clear hierarchy & purposeful motion.
                </div>
                <div className="inline-flex rounded-full bg-white text-navy px-4 py-1.5 text-xs font-semibold">
                  Start a Project
                </div>
              </div>
            </div>
          }
          before={
            <div className="w-[min(90vw,56rem)] h-full bg-gray-100 text-gray-600 p-6 sm:p-10 flex flex-col justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-gray-500">
                Generic Template
              </span>
              <div className="space-y-2 max-w-sm">
                <div className="h-6 w-48 bg-gray-300 rounded" />
                <div className="h-3 w-64 bg-gray-200 rounded" />
                <div className="h-8 w-28 bg-gray-300 rounded mt-3" />
              </div>
            </div>
          }
        />
      </div>
    </section>
  );
}
