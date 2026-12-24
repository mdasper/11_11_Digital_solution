import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import NotFound from '@/pages/NotFound';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';

const CaseStudy = () => {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    return <NotFound />;
  }

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const features = project.features || project.deliverables || [];

  return (
    <>
      <Helmet>
        <title>{project.title} | Case Study | 11 11 Digital Solutions</title>
        <meta name="description" content={project.tagline} />
      </Helmet>

      {/* Hero */}
      <section data-theme="light" className="pt-28 pb-12 sm:pt-36 sm:pb-16 bg-cloud border-b border-navy/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold text-navy/75 hover:text-navy transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Work
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-white border border-steel/40 px-3.5 py-1 font-body text-xs font-semibold uppercase tracking-wider text-teal">
              {project.industry}
            </span>
            {project.services && (
              <span className="font-body text-xs text-navy/70">
                {Array.isArray(project.services) ? project.services.join(' · ') : project.services}
              </span>
            )}
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-navy tracking-tight">
            {project.title}
          </h1>

          <p className="font-body text-lg sm:text-xl text-navy/80 max-w-2xl leading-relaxed">
            {project.tagline}
          </p>

          {project.liveUrl && (
            <div className="pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-6 py-3 font-body text-sm font-semibold hover:bg-midnight transition-colors"
              >
                Visit Live Site
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Hero Mockup */}
      <section data-theme="light" className="py-12 sm:py-16 bg-surface">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-3xl border border-navy/10 bg-midnight overflow-hidden shadow-xl">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            </div>
            <img
              src={project.featuredImage || project.mockupImage || project.image}
              alt={project.title}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section data-theme="light" className="py-12 sm:py-20 bg-surface border-b border-navy/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="rounded-3xl bg-cloud border border-steel/40 p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-teal">
              The Challenge
            </span>
            <p className="font-body text-base text-navy/85 leading-relaxed">
              {project.challenge || 'Create a clear, modern web presence tailored to the client’s audience and goals.'}
            </p>
          </div>

          <div className="rounded-3xl bg-cloud border border-steel/40 p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-teal">
              Our Solution
            </span>
            <p className="font-body text-base text-navy/85 leading-relaxed">
              {project.solution || 'Designed and built a responsive custom website with clear navigation and direct enquiry paths.'}
            </p>
          </div>
        </div>

        {/* Key Features */}
        {features.length > 0 && (
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 mt-12">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy mb-6">
              Key Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-start gap-2.5 rounded-2xl border border-navy/10 bg-cloud/60 p-4 text-sm font-body text-navy/85"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Verified Results Only */}
        {project.verified === true && project.results && (
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 mt-12">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy mb-6">
              Verified Outcomes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.results.map((res, idx) => (
                <div key={idx} className="rounded-2xl bg-navy text-white p-6">
                  <div className="font-heading text-3xl font-bold">{res.value}</div>
                  <div className="font-body text-sm text-steel">{res.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Next Project */}
      {nextProject && (
        <section data-theme="light" className="py-16 bg-cloud">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-widest text-teal block mb-2">
                Next Project
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy">
                {nextProject.title}
              </h2>
            </div>
            <Link
              to={`/work/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-6 py-3 font-body text-sm font-semibold hover:bg-midnight transition-colors self-start sm:self-auto"
            >
              View Case Study
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      <FreeAuditCTA />
    </>
  );
};

export default CaseStudy;
