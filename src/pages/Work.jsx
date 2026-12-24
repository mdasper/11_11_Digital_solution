import React, { useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { Magnetic } from '@/components/motion/Magnetic';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import designDeskImg from '@/assets/stock/design-desk.jpg';
import heroTeamImg from '@/assets/stock/hero-team.jpg';
import studioCameraImg from '@/assets/stock/studio-camera.jpg';
import teamMeetingImg from '@/assets/stock/team-meeting.jpg';

const projectImage = (project) => project.featuredImage || project.mockupImage || project.image;

const Work = () => {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(PROJECTS.map((p) => p.industry).filter(Boolean)))],
    []
  );
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [hoveredProject, setHoveredProject] = useState(null);
  const previewRef = useRef(null);
  const lastX = useRef(0);
  const reduced = useReducedMotion();

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.industry === selectedCategory);
  }, [selectedCategory]);

  const countFor = (cat) =>
    cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.industry === cat).length;

  const handleRowMouseMove = (e) => {
    if (!previewRef.current || reduced) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    const tilt = Math.max(-7, Math.min(7, dx * 0.35));
    const x = Math.min(e.clientX + 28, window.innerWidth - 320);
    const y = Math.max(16, Math.min(e.clientY - 96, window.innerHeight - 220));
    previewRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
  };

  const cardTransition = reduced
    ? { duration: 0 }
    : { duration: 0.55, ease: EASE.out, layout: { duration: 0.55, ease: EASE.out } };

  return (
    <>
      <Helmet>
        <title>Our Work | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="See the websites we have built for real businesses: healthcare, coffee export, garments and video production."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work' },
        ]}
        eyebrow="Our Work"
        title="Real businesses. Real websites. Real results."
        intro="Take a look at live websites we built for a hospital, a coffee exporter, a garment exporter and a video studio."
        shape="ribbon"
        image={designDeskImg}
        imageAlt="Designer crafting a client website at a studio desk"
        imageCaption="Live websites, real clients"
      />

      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-10 text-white sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 top-0 h-72 w-96 rounded-full bg-teal/20 blur-3xl"
        />
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          {/* Controls */}
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by industry">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={isActive}
                    className={`relative min-h-[44px] rounded-full px-4 py-2 font-body text-xs font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 sm:text-sm ${
                      isActive ? 'text-white' : 'bg-white/[0.07] text-white/80 ring-1 ring-steel/25 hover:bg-white/[0.14] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="workFilterPill"
                        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] shadow-[0_14px_30px_-14px_rgba(29,53,80,0.85)]"
                      />
                    )}
                    <span className="relative z-10">
                      {cat}
                      <span className={`ml-1.5 font-mono text-[11px] ${isActive ? 'text-steel' : 'text-steel/80'}`}>
                        {countFor(cat)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 self-start lg:self-auto">
              <span className="font-body text-xs font-medium text-steel/90" aria-live="polite">
                {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
              </span>
              <div className="inline-flex items-center gap-1 rounded-full border border-steel/30 bg-white/[0.06] p-1">
                {[
                  { mode: 'grid', label: 'Grid', Icon: LayoutGrid },
                  { mode: 'list', label: 'List', Icon: List },
                ].map(({ mode, label, Icon }) => {
                  const isActive = viewMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setViewMode(mode)}
                      aria-label={`${label} view`}
                      aria-pressed={isActive}
                      className={`relative inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-1.5 font-body text-xs font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal ${
                        isActive ? 'text-white' : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="workViewPill"
                          transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] ring-1 ring-steel/40"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-theme="light" className="relative min-h-[60vh] overflow-hidden bg-surface py-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 top-24 h-96 w-96 rounded-full bg-steel/25 blur-3xl"
        />
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <AnimatePresence mode="wait" initial={false}>
            {viewMode === 'grid' ? (
              <motion.div
                key="grid"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: reduced ? 0 : 0.4, ease: EASE.out }}
              >
                <motion.div layout={!reduced} className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                  <AnimatePresence mode="popLayout">
                    {filtered.map((project, idx) => (
                      <motion.article
                        layout={!reduced}
                        key={project.id}
                        initial={reduced ? false : { opacity: 0, scale: 0.96, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
                        transition={cardTransition}
                        className={`group flex flex-col justify-between overflow-hidden rounded-[32px] border border-navy/10 bg-cloud shadow-[0_20px_54px_-30px_rgba(14,34,56,0.55)] transition-[box-shadow,border-color] duration-500 hover:border-teal/40 hover:shadow-[0_40px_84px_-36px_rgba(14,34,56,0.65)] motion-reduce:transition-none ${
                          idx === 0 ? 'md:col-span-2' : idx % 2 === 0 ? 'md:mt-10' : ''
                        }`}
                      >
                        <Link
                          to={`/work/${project.slug}`}
                          aria-label={`${project.title} case study`}
                          className={`relative block overflow-hidden bg-midnight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal ${
                            idx === 0 ? 'aspect-[16/10] sm:aspect-[21/9]' : 'aspect-[16/11] sm:aspect-[4/3]'
                          }`}
                        >
                          <img
                            src={projectImage(project)}
                            alt={`${project.title} website`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] motion-reduce:transform-none motion-reduce:transition-none"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(14,34,56,0.18)_0%,transparent_35%,transparent_55%,rgba(14,34,56,0.72)_100%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
                          />
                          <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/30 backdrop-blur-md">
                            {project.industry}
                          </span>
                          {project.year && (
                            <span className="absolute right-5 top-5 rounded-full bg-midnight/45 px-3 py-1.5 font-mono text-[11px] font-bold text-white ring-1 ring-white/25 backdrop-blur-md">
                              {project.year}
                            </span>
                          )}
                          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-white">
                            <span className="flex min-w-0 items-center gap-3">
                              {project.clientLogo && (
                                <span className="flex h-14 max-w-[62%] items-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_16px_36px_-16px_rgba(14,34,56,0.7)] ring-1 ring-white/60 backdrop-blur sm:max-w-[220px]">
                                  <img
                                    src={project.clientLogo}
                                    alt={`${project.client || project.title} logo`}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-auto max-w-[240px] rounded-xl object-contain"
                                  />
                                </span>
                              )}
                              <span className="hidden translate-y-1 font-body text-xs font-semibold uppercase tracking-[0.16em] text-steel opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none sm:block">
                                See the Story
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className="flex h-11 w-11 shrink-0 translate-y-1 items-center justify-center rounded-full bg-white text-navy opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:rotate-45 group-hover:bg-teal group-hover:text-white group-hover:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
                            >
                              <ArrowUpRight className="h-5 w-5" />
                            </span>
                          </span>
                        </Link>

                        <div className="space-y-4 p-6 sm:p-8">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                              {project.industry}
                            </span>
                            <span className="font-mono text-xs font-bold text-navy/40">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                          <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-navy transition-colors duration-300 group-hover:text-teal sm:text-3xl">
                            <Link
                              to={`/work/${project.slug}`}
                              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                            >
                              {project.title}
                            </Link>
                          </h2>
                          <p className="font-body text-sm leading-relaxed text-navy/75 sm:text-base">
                            {project.tagline}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            <Magnetic>
                              <Link
                                to={`/work/${project.slug}`}
                                className="group/btn inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] px-5 py-2.5 font-body text-sm font-semibold text-white shadow-[0_16px_36px_-16px_rgba(29,53,80,0.9)] transition-shadow duration-300 hover:shadow-[0_22px_44px_-16px_rgba(29,53,80,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none"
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
                                className="group/btn inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-navy/20 bg-white/80 px-5 py-2.5 font-body text-sm font-semibold text-navy transition-all duration-300 hover:border-teal/60 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none"
                              >
                                Visit Website
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: reduced ? 0 : 0.4, ease: EASE.out }}
                className="relative"
              >
                <div className="divide-y divide-navy/10 border-y border-navy/10">
                  <AnimatePresence mode="popLayout">
                    {filtered.map((project, idx) => (
                      <motion.div
                        layout={!reduced}
                        key={project.id}
                        initial={reduced ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                        transition={cardTransition}
                      >
                        <Link
                          to={`/work/${project.slug}`}
                          onMouseEnter={() => setHoveredProject(project)}
                          onMouseLeave={() => setHoveredProject(null)}
                          onMouseMove={handleRowMouseMove}
                          className="group -mx-3 flex flex-col justify-between gap-4 rounded-[24px] px-3 py-6 transition-colors duration-300 hover:bg-cloud/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal sm:flex-row sm:items-center sm:py-8"
                        >
                          <div className="flex items-center gap-4 sm:gap-6">
                            <span className="relative block aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-2xl border border-navy/10 bg-midnight shadow-[0_16px_36px_-18px_rgba(14,34,56,0.65)] sm:w-36 lg:w-44">
                              <img
                                src={projectImage(project)}
                                alt={`${project.title} website`}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] motion-reduce:transform-none motion-reduce:transition-none"
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(14,34,56,0.45)_100%)]"
                              />
                            </span>
                            <span className="hidden font-mono text-sm font-bold text-teal md:block">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div>
                              <span className="mb-1 block font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
                                {project.industry}
                                {project.year ? ` · ${project.year}` : ''}
                              </span>
                              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-navy transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 group-hover:text-teal motion-reduce:transform-none motion-reduce:transition-none sm:text-3xl lg:text-4xl">
                                {project.title}
                              </h2>
                              <p className="mt-1.5 max-w-xl font-body text-sm leading-relaxed text-navy/70 sm:hidden lg:block">
                                {project.tagline}
                              </p>
                            </div>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-2.5 font-body text-sm font-semibold text-navy">
                            See the Story
                            <span
                              aria-hidden="true"
                              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-teal group-hover:bg-[linear-gradient(135deg,#146C7E,#1D3550)] group-hover:text-white motion-reduce:transform-none motion-reduce:transition-none"
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </span>
                          </span>
                        </Link>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Floating preview (desktop, pointer only) */}
                <AnimatePresence>
                  {hoveredProject && !reduced && (
                    <div
                      key={hoveredProject.id}
                      ref={previewRef}
                      aria-hidden="true"
                      className="pointer-events-none fixed left-0 top-0 z-50 hidden w-72 will-change-transform md:block"
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.28, ease: EASE.out }}
                        className="relative overflow-hidden rounded-[24px] border border-white/40 bg-midnight shadow-[0_40px_80px_-30px_rgba(14,34,56,0.75)]"
                      >
                        <img
                          src={projectImage(hoveredProject)}
                          alt=""
                          className="aspect-[16/10] w-full object-cover"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(14,34,56,0.85))] px-4 pb-3 pt-8 font-display text-sm font-bold text-white">
                          {hoveredProject.title}
                        </span>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Supporting studio / team imagery */}
      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-14 text-white sm:py-20">
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <FadeUp y={32}>
            <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
              <figure className="group relative aspect-[16/10] overflow-hidden rounded-[32px] border border-steel/25 bg-navy shadow-[0_44px_92px_-40px_rgba(0,0,0,0.85)] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                <img
                  src={heroTeamImg}
                  alt="The 11 11 Digital Solutions team collaborating on client work"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(14,34,56,0.82)_100%)]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                  <span className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-steel">
                    Inside Our Studio
                  </span>
                  <LetterStream as="span" className="mt-1.5 block max-w-md font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                    One team behind every project.
                  </LetterStream>
                </figcaption>
              </figure>

              <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-5 lg:grid-cols-1">
                {[
                  { src: studioCameraImg, alt: 'Cinema camera in the 11 11 production studio', label: 'Production Studio' },
                  { src: teamMeetingImg, alt: 'Team meeting planning a client project', label: 'Strategy & Planning' },
                ].map((frame) => (
                  <figure
                    key={frame.label}
                    className="group relative aspect-[4/3] overflow-hidden rounded-[28px] border border-steel/25 bg-navy shadow-[0_32px_70px_-34px_rgba(0,0,0,0.8)] lg:aspect-auto lg:min-h-[200px]"
                  >
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(14,34,56,0.78)_100%)]"
                    />
                    <figcaption className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] truncate rounded-full bg-white/15 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/30 backdrop-blur-md sm:bottom-5 sm:left-5">
                      {frame.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <FreeAuditCTA />
    </>
  );
};

export default Work;
