import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { RevealText } from '@/components/motion/RevealText';

function DecorativeShape({ shape = 'ribbon' }) {
  if (shape === 'orbit') {
    return (
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="w-40 h-40 sm:w-56 sm:h-56 text-steel/30"
      >
        <circle cx="100" cy="100" r="76" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="46" fill="none" stroke="#507F91" strokeWidth="2" strokeOpacity="0.45" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 160"
      aria-hidden="true"
      className="w-48 h-32 sm:w-64 sm:h-40 text-teal/25"
    >
      <path
        d="M10 130 C70 20, 150 150, 230 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const PageHero = ({
  breadcrumbs = [],
  eyebrow,
  title,
  intro,
  shape = 'ribbon',
  theme = 'light',
}) => {
  const isDark = theme === 'dark';

  return (
    <section
      data-theme={isDark ? 'dark' : 'light'}
      className={`relative pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden ${
        isDark ? 'bg-midnight text-white' : 'bg-cloud text-navy'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-body">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    {idx > 0 && (
                      <ChevronRight
                        className={`w-3.5 h-3.5 ${isDark ? 'text-steel/60' : 'text-navy/40'}`}
                        aria-hidden="true"
                      />
                    )}
                    {isLast || !crumb.href ? (
                      <span className={isDark ? 'text-steel font-medium' : 'text-teal font-medium'}>
                        {crumb.label}
                      </span>
                    ) : (
                      <Link
                        to={crumb.href}
                        className={`hover:underline ${isDark ? 'text-white/75' : 'text-navy/70'}`}
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            {eyebrow && (
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-body text-xs font-semibold uppercase tracking-[0.18em] ${
                  isDark
                    ? 'border-steel/30 bg-white/5 text-steel'
                    : 'border-steel/50 bg-white text-teal'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                {eyebrow}
              </span>
            )}

            <RevealText>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                {title}
              </h1>
            </RevealText>

            {intro && (
              <p
                className={`font-body text-base sm:text-lg leading-relaxed max-w-2xl ${
                  isDark ? 'text-steel/90' : 'text-navy/75'
                }`}
              >
                {intro}
              </p>
            )}
          </div>

          <div className="hidden lg:block shrink-0 pointer-events-none">
            <DecorativeShape shape={shape} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
