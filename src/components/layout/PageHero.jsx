import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { LetterStream } from '@/components/motion/LetterStream';
import { WordStream } from '@/components/motion/WordStream';
import { FadeUp } from '@/components/motion/FadeUp';

function DecorativeShape({ shape = 'ribbon' }) {
  if (shape === 'orbit') {
    return (
      <svg viewBox="0 0 200 200" aria-hidden="true" className="h-44 w-44 text-steel/50 sm:h-56 sm:w-56">
        <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 7" />
        <circle cx="100" cy="100" r="48" fill="none" stroke="#0E5566" strokeWidth="2" strokeOpacity="0.55" />
        <circle cx="100" cy="100" r="20" fill="none" stroke="#C9A24B" strokeWidth="2" strokeOpacity="0.7" />
        <circle cx="178" cy="100" r="5" fill="#0E5566" />
        <circle cx="52" cy="52" r="4" fill="#C9A24B" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 160" aria-hidden="true" className="h-36 w-52 text-teal/35 sm:h-44 sm:w-64">
      <defs>
        <linearGradient id="hero-ribbon" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0E5566" stopOpacity="0.25" />
          <stop offset="60%" stopColor="#146C7E" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#C9A24B" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <path
        d="M10 130 C70 20, 150 150, 230 30"
        fill="none"
        stroke="url(#hero-ribbon)"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M10 148 C80 52, 155 168, 230 58"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="4 7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Premium inner-page hero: breadcrumb pill, eyebrow, display title,
 * intro — over a soft gradient wash with grid, orbs and a decorative
 * shape in a glass tile. Bottom padding is intentionally tight so the
 * hero hands straight into the next section (no empty band).
 *
 * Optional imagery: pass `image` (+ `imageAlt`, optional `imageCaption`)
 * to swap the decorative tile for a large photographic side card over a
 * faint, icy-washed echo of the same photo. The wash stays light at the
 * top/left so navbar logo contrast and title legibility are preserved.
 * Pages that pass no image render exactly as before.
 */
export const PageHero = ({
  breadcrumbs = [],
  eyebrow,
  title,
  intro,
  shape = 'ribbon',
  theme = 'light',
  image,
  imageAlt = '',
  imageCaption,
  compact = false,
}) => {
  const isDark = theme === 'dark';
  const hasImage = Boolean(image);

  return (
    <section
      data-theme={isDark ? 'dark' : 'light'}
      className={`noise relative overflow-hidden ${compact ? 'pb-10 pt-28 sm:pb-12 sm:pt-32' : 'pb-14 pt-36 sm:pb-20 sm:pt-44'} ${
        isDark ? 'mesh-dark bg-dark-grad text-white' : 'bg-[linear-gradient(165deg,#FFFFFF_0%,#EDF3F7_50%,#DCE9F1_100%)] text-navy-deep'
      }`}
    >
      {/* Backdrop: optional photographic wash, grid + gradient orbs + warm accent */}
      {hasImage && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-[0.16]"
          />
          <div
            className={`pointer-events-none absolute inset-0 ${
              isDark
                ? 'bg-[linear-gradient(100deg,rgba(14,34,56,0.96)_0%,rgba(14,34,56,0.88)_48%,rgba(14,34,56,0.62)_100%)]'
                : 'bg-[linear-gradient(100deg,rgba(255,255,255,0.97)_0%,rgba(237,243,247,0.92)_46%,rgba(220,233,241,0.72)_100%)]'
            }`}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(255,255,255,0.85),transparent)]"
            aria-hidden="true"
          />
        </>
      )}
      <div className={`${isDark ? 'bg-grid-dark' : 'bg-grid'} pointer-events-none absolute inset-0`} aria-hidden="true" />
      <div
        className="animate-orb pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-teal-vivid/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-24 h-64 w-64 rounded-full bg-steel/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-40 w-40 rounded-full bg-highlight/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative z-10">
        {breadcrumbs.length > 0 && (
          <FadeUp y={14}>
            <nav aria-label="Breadcrumb" className={compact ? 'mb-4' : 'mb-7'}>
              <ol
                className={`inline-flex flex-wrap items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur ${
                  isDark
                    ? 'border-steel/25 bg-white/[0.06] text-white/80'
                    : 'border-navy/10 bg-white/75 text-navy/75 shadow-card'
                }`}
              >
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <li key={crumb.label} className="inline-flex items-center gap-1">
                      {idx > 0 && (
                        <ChevronRight
                          className={`h-3.5 w-3.5 ${isDark ? 'text-steel/60' : 'text-navy/35'}`}
                          aria-hidden="true"
                        />
                      )}
                      {isLast || !crumb.href ? (
                        <span
                          aria-current="page"
                          className={`font-bold ${isDark ? 'text-highlight' : 'text-teal-deep'}`}
                        >
                          {crumb.label}
                        </span>
                      ) : (
                        <Link
                          to={crumb.href}
                          className={`link-underline rounded transition-colors ${
                            isDark ? 'hover:text-white' : 'hover:text-navy-deep'
                          }`}
                        >
                          {crumb.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          </FadeUp>
        )}

        <div
          className={
            hasImage
              ? compact ? 'grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10' : 'grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12'
              : 'flex flex-col justify-between gap-10 lg:flex-row lg:items-center'
          }
        >
          <div className={hasImage ? 'max-w-4xl lg:col-span-7' : 'max-w-4xl'}>
            {eyebrow && (
              <FadeUp y={14} delay={0.05}>
                <span className={`eyebrow ${isDark ? 'eyebrow-dark' : ''}`}>{eyebrow}</span>
              </FadeUp>
            )}

            <LetterStream
              as="h1"
              delay={0.08}
              className={`${compact ? 'mt-4 text-[2.15rem] sm:text-5xl lg:text-[3.4rem]' : 'mt-5 text-[2.7rem] sm:text-6xl lg:text-[4.6rem]'} font-heading font-extrabold leading-[1.02] tracking-tight ${
                isDark ? 'text-white' : 'text-navy-deep'
              }`}
            >
              {title}
            </LetterStream>

            {intro && (
              <WordStream
                as="p"
                delay={0.35}
                className={`${compact ? 'mt-4 text-[15px] sm:text-base' : 'mt-5 text-base sm:text-lg'} max-w-2xl leading-relaxed ${
                  isDark ? 'text-steel/95' : 'text-muted'
                }`}
              >
                {intro}
              </WordStream>
            )}
          </div>

          {hasImage ? (
            <FadeUp y={24} delay={0.22} className="relative min-w-0 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[40px] border border-teal/25 [mask-image:linear-gradient(135deg,black,transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 -left-5 h-28 w-28 rounded-full bg-teal-vivid/25 blur-2xl"
              />
              <figure className={`group relative overflow-hidden rounded-[32px] border border-white/60 bg-midnight shadow-[0_48px_100px_-42px_rgba(14,34,56,0.8)] ring-1 ring-navy/10 ${compact ? 'aspect-[16/9] lg:aspect-[16/10]' : 'aspect-[16/10] sm:aspect-[16/9] lg:aspect-[20/17]'}`}>
                <img
                  src={image}
                  alt={imageAlt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(14,34,56,0.66)_100%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#146C7E,#A9CBDD,#C9A24B)]"
                />
                {imageCaption && (
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-5 font-body text-xs font-semibold uppercase tracking-[0.16em] text-white sm:p-6">
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-highlight" />
                    <span className="min-w-0 truncate">{imageCaption}</span>
                  </figcaption>
                )}
              </figure>
            </FadeUp>
          ) : (
            <FadeUp y={20} delay={0.22} className="hidden shrink-0 lg:block">
              <div
                className={`animate-float rounded-[28px] border p-6 ${
                  isDark
                    ? 'border-steel/25 bg-white/[0.05] backdrop-blur'
                    : 'glass-light shadow-card'
                }`}
                aria-hidden="true"
              >
                <DecorativeShape shape={shape} />
              </div>
            </FadeUp>
          )}
        </div>
      </div>

      <div className="hairline-grad absolute inset-x-0 bottom-0" aria-hidden="true" />
    </section>
  );
};

export default PageHero;
