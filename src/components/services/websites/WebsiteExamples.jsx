import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { SectionHeader } from '@/components/services/ServiceDetailSections';
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup';
import { Magnetic } from '@/components/motion/Magnetic';

export function WebsiteExamples() {
  return (
    <section data-theme="dark" className="relative overflow-hidden bg-midnight py-16 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-16 h-96 w-96 rounded-full bg-teal/20 blur-3xl"
      />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <SectionHeader eyebrow="Live Examples" title="Websites we have built for real businesses." dark />

        <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {PROJECTS.map((project, idx) => (
            <StaggerItem key={project.id} className={`h-full ${idx % 2 === 1 ? 'md:mt-10' : ''}`}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[32px] border border-steel/20 bg-navy/60 shadow-[0_20px_54px_-30px_rgba(0,0,0,0.75)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-steel/45 hover:bg-navy/80 hover:shadow-[0_40px_84px_-36px_rgba(0,0,0,0.85)] motion-reduce:transform-none motion-reduce:transition-none">
                <Link
                  to={`/work/${project.slug}`}
                  aria-label={`${project.title} case study`}
                  className="relative block aspect-[16/11] overflow-hidden bg-midnight focus-visible:outline-none sm:aspect-[4/3] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal"
                >
                  <img
                    src={project.featuredImage || project.mockupImage || project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(14,34,56,0.15)_0%,transparent_40%,rgba(14,34,56,0.68)_100%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/30 backdrop-blur-md">
                    {project.industry}
                  </span>
                  {project.year && (
                    <span className="absolute right-5 top-5 rounded-full bg-midnight/45 px-3 py-1.5 font-mono text-[11px] font-bold text-white ring-1 ring-white/25 backdrop-blur-md">
                      {project.year}
                    </span>
                  )}
                  {project.clientLogo && (
                    <span className="absolute bottom-5 left-5 flex h-14 max-w-[62%] items-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_16px_36px_-16px_rgba(14,34,56,0.7)] ring-1 ring-white/60 backdrop-blur">
                      <img
                        src={project.clientLogo}
                        alt={`${project.client || project.title} logo`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-auto max-w-[240px] rounded-xl object-contain"
                      />
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-1 items-center justify-center rounded-full bg-white text-navy opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:rotate-45 group-hover:bg-teal group-hover:text-white group-hover:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>

                <div className="space-y-3 p-6 sm:p-8">
                  <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-steel">
                    {project.industry}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-white transition-colors duration-300 group-hover:text-steel">
                    <Link
                      to={`/work/${project.slug}`}
                      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-steel/90">{project.tagline}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <Magnetic>
                      <Link
                        to={`/work/${project.slug}`}
                        className="group/btn inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 font-body text-sm font-semibold text-navy shadow-[0_16px_36px_-16px_rgba(255,255,255,0.5)] transition-all duration-300 hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight active:scale-[0.98] motion-reduce:transition-none"
                      >
                        See the Story
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                      </Link>
                    </Magnetic>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-steel/35 bg-white/[0.06] px-5 py-2.5 font-body text-sm font-semibold text-white transition-all duration-300 hover:border-steel/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight active:scale-[0.98] motion-reduce:transition-none"
                      >
                        Visit Website
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
