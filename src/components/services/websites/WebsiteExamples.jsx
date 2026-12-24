import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';

export function WebsiteExamples() {
  return (
    <section data-theme="light" className="py-16 sm:py-24 bg-surface border-b border-navy/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal block mb-3">
            Live Examples
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight">
            Websites we’ve shipped.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-3xl border border-navy/10 bg-cloud overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div className="aspect-[16/10] bg-midnight overflow-hidden">
                <img
                  src={project.featuredImage || project.mockupImage || project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-3">
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-teal">
                  {project.industry}
                </span>
                <h3 className="font-heading text-2xl font-bold text-navy">
                  {project.title}
                </h3>
                <p className="font-body text-sm text-navy/75">
                  {project.tagline}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-navy hover:text-teal transition-colors"
                  >
                    Case Study
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
