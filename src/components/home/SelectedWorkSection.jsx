import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { AmbientBackground, Eyebrow, GRADIENT_TEXT_LIGHT } from '@/components/home/premium';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import handshake from '@/assets/stock/handshake.jpg';

/**
 * Our Work — neat, aligned 2×2 project grid (no pinned horizontal scroll).
 * Equal-height cards: image on top, title / industry / tagline / tags below,
 * followed by one slim full-width "next story" CTA row.
 */
export default function SelectedWorkSection() {
  return (
    <section
      id="section-work"
      data-theme="dark"
      className="relative overflow-hidden bg-gradient-to-b from-midnight via-[#1D3550] to-midnight py-16 text-white sm:py-20"
    >
      <AmbientBackground variant="dark" />
      <div className="relative z-10 w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        {/* Header row */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <FadeUp>
            <Eyebrow dark className="mb-4">Our Work</Eyebrow>
            <LetterStream as="h2" className="font-display text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-5xl">
              Made for <span className={GRADIENT_TEXT_LIGHT}>real businesses like yours.</span>
            </LetterStream>
          </FadeUp>
          <FadeUp delay={0.08}>
            <Link
              to="/work"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-steel/40 px-5 py-2.5 font-body text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-steel hover:bg-white/10"
            >
              See All Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </FadeUp>
        </div>

        {/* Project grid — equal heights, aligned rows */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project, idx) => (
            <FadeUp key={project.id} delay={(idx % 2) * 0.08} className={`h-full ${idx === PROJECTS.length - 1 && PROJECTS.length % 2 === 1 ? 'md:col-span-2' : ''}`}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-steel/30 motion-reduce:transform-none">
                <Link
                  to={`/work/${project.slug}`}
                  aria-label={`${project.title} case study`}
                  className="relative block shrink-0 overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-midnight">
                    <img
                      src={project.featuredImage || project.mockupImage || project.image}
                      alt={`${project.title} website preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.06]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/60 via-transparent to-transparent"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-midnight/60 px-3 py-1 font-body text-[11px] font-bold uppercase tracking-wider text-steel ring-1 ring-white/20 backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1 font-body text-[11px] font-bold text-white ring-1 ring-white/20 backdrop-blur-md">
                      {project.year}
                    </span>
                    {project.clientLogo && (
                      <span className="absolute bottom-4 left-4 flex h-14 max-w-[62%] items-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_16px_36px_-16px_rgba(14,34,56,0.7)] ring-1 ring-white/60">
                        <img src={project.clientLogo} alt={`${project.client || project.title} logo`} loading="lazy" decoding="async" className="h-full w-auto max-w-[240px] rounded-xl object-contain" />
                      </span>
                    )}
                    <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-teal text-white opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="truncate font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                        {project.industry}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="ml-auto shrink-0 select-none font-display text-3xl font-extrabold leading-none text-transparent"
                      style={{ WebkitTextStroke: '1.2px rgba(159,179,200,0.4)' }}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="mt-4 font-body text-[15px] leading-relaxed text-steel/90">
                    {project.tagline}
                  </p>

                  {project.deliverables?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.deliverables.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-body text-[11px] font-semibold text-steel transition-colors duration-300 group-hover:border-teal/40"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    <Link
                      to={`/work/${project.slug}`}
                      className="group/btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-body text-sm font-bold text-navy shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-cloud hover:shadow-xl"
                    >
                      See the Story
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-steel/40 px-5 py-2.5 font-body text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-steel hover:bg-white/10"
                      >
                        Visit Website
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>

        {/* Slim CTA row */}
        <FadeUp delay={0.1} className="mt-6 lg:mt-8">
          <div className="relative overflow-hidden rounded-[28px] border border-teal/40 shadow-[0_36px_72px_-28px_rgba(0,0,0,0.8)]">
            <img
              src={handshake}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-midnight/95 via-navy/90 to-midnight/70" />
            <div className="relative flex flex-col items-start gap-5 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/20 px-3.5 py-1 font-body text-xs font-bold uppercase tracking-[0.18em] text-steel">
                  Next Story
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Your business could be <span className={GRADIENT_TEXT_LIGHT}>next.</span>
                </h3>
                <p className="mt-2 max-w-xl font-body text-[15px] leading-relaxed text-steel/90">
                  Want a website, ads or videos that truly show how good your business is?
                </p>
              </div>
              <Link
                to="/contact"
                className="group/btn inline-flex shrink-0 items-center gap-2 rounded-full bg-teal px-6 py-3 font-body text-sm font-bold text-white shadow-[0_16px_36px_-12px_rgba(27,154,170,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1B9AAA]"
              >
                Start Your Project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
