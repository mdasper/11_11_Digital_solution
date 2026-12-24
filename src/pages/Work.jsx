import React, { useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';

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

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.industry === selectedCategory);
  }, [selectedCategory]);

  const handleRowMouseMove = (e) => {
    if (!previewRef.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    const tilt = Math.max(-8, Math.min(8, dx * 0.4));
    previewRef.current.style.transform = `translate3d(${e.clientX + 24}px, ${e.clientY - 90}px, 0) rotate(${tilt}deg)`;
  };

  return (
    <>
      <Helmet>
        <title>Work | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Selected websites and digital projects built by 11 11 Digital Solutions."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work' },
        ]}
        eyebrow="Selected Work"
        title="Websites built for real businesses."
        intro="Explore our live client websites across healthcare, export, apparel, and creative production."
        shape="ribbon"
      />

      <section data-theme="light" className="py-12 sm:py-20 bg-surface min-h-[60vh]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Controls: Filter Chips + View Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 sm:mb-12">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative min-h-[40px] rounded-full px-4 py-1.5 font-body text-xs sm:text-sm font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-navy/75 hover:text-navy bg-cloud'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="workFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-navy"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-1 rounded-full bg-cloud p-1 border border-steel/40 self-start">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === 'grid' ? 'bg-navy text-white' : 'text-navy/70 hover:text-navy'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === 'list' ? 'bg-navy text-white' : 'text-navy/70 hover:text-navy'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                List
              </button>
            </div>
          </div>

          {/* Grid View */}
          {viewMode === 'grid' ? (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((project, idx) => (
                <motion.article
                  layout
                  key={project.id}
                  className={`rounded-3xl border border-navy/10 bg-cloud overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow ${
                    idx % 2 === 1 ? 'md:mt-8' : ''
                  }`}
                >
                  <Link to={`/work/${project.slug}`} className="block aspect-[16/10] bg-midnight overflow-hidden group">
                    <img
                      src={project.featuredImage || project.mockupImage || project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-body text-xs font-semibold uppercase tracking-wider text-teal">
                        {project.industry}
                      </span>
                      <span className="font-mono text-xs text-navy/50">0{idx + 1}</span>
                    </div>
                    <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                      {project.title}
                    </h2>
                    <p className="font-body text-sm sm:text-base text-navy/75 leading-relaxed">
                      {project.tagline}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-5 py-2.5 font-body text-sm font-semibold hover:bg-midnight transition-colors"
                      >
                        Case Study
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-navy/20 px-4 py-2.5 font-body text-sm font-semibold text-navy hover:bg-white transition-colors"
                        >
                          Visit Site
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            /* List View */
            <div className="relative divide-y divide-navy/10 border-y border-navy/10">
              {filtered.map((project, idx) => (
                <Link
                  key={project.id}
                  to={`/work/${project.slug}`}
                  onMouseEnter={() => setHoveredProject(project)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onMouseMove={handleRowMouseMove}
                  className="group py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-cloud/60 px-3 -mx-3 rounded-2xl transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={project.featuredImage || project.mockupImage || project.image}
                      alt={project.title}
                      loading="lazy"
                      className="md:hidden w-16 h-12 rounded-lg object-cover shrink-0 border border-navy/10"
                    />
                    <div>
                      <span className="font-mono text-xs text-teal block mb-1">
                        0{idx + 1} · {project.industry}
                      </span>
                      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy group-hover:text-teal transition-colors">
                        {project.title}
                      </h2>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 font-body text-sm font-semibold text-navy">
                    View Case Study
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}

              {/* Floating Preview (Desktop) */}
              {hoveredProject && (
                <div
                  ref={previewRef}
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none fixed top-0 left-0 z-50 w-72 rounded-2xl overflow-hidden border border-navy/15 bg-midnight shadow-2xl transition-opacity duration-150"
                >
                  <img
                    src={hoveredProject.featuredImage || hoveredProject.mockupImage || hoveredProject.image}
                    alt=""
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <FreeAuditCTA />
    </>
  );
};

export default Work;
