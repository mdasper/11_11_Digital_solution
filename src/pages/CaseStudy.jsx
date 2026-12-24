import React, { useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Lock } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import NotFound from '@/pages/NotFound';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';
import { StaggerGroup, StaggerItem } from '@/components/motion/StaggerGroup';
import { Magnetic } from '@/components/motion/Magnetic';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Eyebrow } from '@/components/services/ServiceDetailSections';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import casePlanImg from '@/assets/unique/c-case-plan.jpg';
import caseDesignImg from '@/assets/unique/c-case-design.jpg';
import caseSolutionImg from '@/assets/unique/c-case-solution.jpg';
import caseBuildImg from '@/assets/unique/c-case-build.jpg';
import caseHandshakeImg from '@/assets/unique/c-case-handshake.jpg';
import ctaImg1 from '@/assets/unique/d-cta-case-1.jpg';
import ctaImg2 from '@/assets/unique/d-cta-case-2.jpg';
import ctaImg3 from '@/assets/unique/d-cta-case-3.jpg';

const PROCESS_FRAMES = [
  { src: casePlanImg, alt: 'Team planning the project together', label: 'Plan' },
  { src: caseDesignImg, alt: 'Designer sketching the website wireframes', label: 'Design' },
  { src: caseBuildImg, alt: 'Developer building the website in code', label: 'Build' },
];

const projectImage = (project) => project?.featuredImage || project?.mockupImage || project?.image;

const CaseStudy = () => {
  const { slug } = useParams();
  const heroRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-7%', '7%']);

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    return <NotFound />;
  }

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const features = project.features || project.deliverables || [];
  const serviceList = Array.isArray(project.services)
    ? project.services
    : project.services
      ? [project.services]
      : project.category
        ? [project.category]
        : [];

  return (
    <>
      <Helmet>
        <title>{project.title} | Project Story | 11 11 Digital Solutions</title>
        <meta name="description" content={project.tagline} />
      </Helmet>

      {/* Hero */}
      <section data-theme="light" className="relative overflow-hidden border-b border-navy/10 bg-cloud pb-12 pt-28 sm:pb-16 sm:pt-36">
        <img
          src={projectImage(project)}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-[0.14]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(255,255,255,0.97)_0%,rgba(237,243,247,0.93)_48%,rgba(220,233,241,0.74)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),transparent)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-16 select-none font-display text-[11rem] font-extrabold leading-none tracking-tighter text-white/60"
        >
          {String(projectIndex + 1).padStart(2, '0')}
        </span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-steel/35 blur-3xl"
        />
        <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <FadeUp>
            <Link
              to="/work"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-navy/15 bg-white/80 px-4 py-2 font-body text-sm font-semibold text-navy/80 transition-all duration-300 hover:border-teal/60 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              Back to Our Work
            </Link>
          </FadeUp>

          <FadeUp delay={0.06} className="mt-9 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_-14px_rgba(29,53,80,0.85)]">
              {project.industry}
            </span>
            {serviceList.map((service) => (
              <span
                key={service}
                className="rounded-full border border-steel/60 bg-white/80 px-3.5 py-1.5 font-body text-xs font-semibold text-navy/80"
              >
                {service}
              </span>
            ))}
            {project.year && (
              <span className="rounded-full border border-steel/60 bg-white/80 px-3.5 py-1.5 font-mono text-xs font-bold text-teal">
                {project.year}
              </span>
            )}
          </FadeUp>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <FadeUp delay={0.12}>
                <LetterStream as="h1" className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] text-navy sm:text-6xl lg:text-7xl">
                  {project.title}
                </LetterStream>
                <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-navy/80 sm:text-xl">
                  {project.tagline}
                </p>
              </FadeUp>

          {project.liveUrl && (
            <FadeUp delay={0.18} className="mt-8">
              <Magnetic>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] px-7 py-3.5 font-body text-sm font-semibold text-white shadow-[0_20px_44px_-18px_rgba(29,53,80,0.9)] transition-shadow duration-300 hover:shadow-[0_26px_54px_-18px_rgba(29,53,80,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none"
                >
                  Visit the Live Website
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
                </a>
              </Magnetic>
            </FadeUp>
          )}
            </div>

            <FadeUp delay={0.2} y={24} className="relative min-w-0 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[40px] border border-teal/25 [mask-image:linear-gradient(135deg,black,transparent_72%)]"
              />
              <figure className="group relative aspect-[16/10] overflow-hidden rounded-[32px] border border-white/60 bg-midnight shadow-[0_48px_100px_-42px_rgba(14,34,56,0.8)] ring-1 ring-navy/10 sm:aspect-[16/9] lg:aspect-[20/17]">
                <img
                  src={projectImage(project)}
                  alt={`${project.title} website`}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(14,34,56,0.72)_100%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#146C7E,#A9CBDD,#C9A24B)]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                  <span />
                  <span className="shrink-0 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                    {project.industry}
                  </span>
                </figcaption>
              </figure>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Hero image with parallax inside a browser frame */}
      <section data-theme="dark" className="relative overflow-hidden bg-midnight py-12 text-white sm:py-16">
        <div className="w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <FadeUp className="mb-10">
            <Eyebrow dark>The Finished Website</Eyebrow>
            <LetterStream as="h2" className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-4xl">
              See the website up close.
            </LetterStream>
          </FadeUp>
          <FadeUp y={36}>
            <div
              ref={heroRef}
              className="overflow-hidden rounded-[32px] border border-steel/25 bg-navy shadow-[0_48px_100px_-42px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3.5">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-teal" />
                </span>
                {project.liveUrl && (
                  <span className="mx-auto inline-flex max-w-[72%] items-center gap-1.5 truncate rounded-full bg-white/10 px-4 py-1.5 font-body text-[11px] font-medium text-steel">
                    <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                  </span>
                )}
                <span className="w-10 shrink-0" aria-hidden="true" />
              </div>
              <div className="relative aspect-[16/9] overflow-hidden">
                <motion.img
                  src={projectImage(project)}
                  alt={`${project.title} website homepage`}
                  style={{ y: imageY }}
                  className="absolute -top-[8%] left-0 h-[116%] w-full object-cover will-change-transform"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(159,179,200,0.16)_0%,transparent_42%)]"
                />
              </div>
            </div>
          </FadeUp>

          {/* How it was made: plan / design / build photography */}
          <StaggerGroup className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {PROCESS_FRAMES.map((frame) => (
              <StaggerItem key={frame.label} className="h-full">
                <figure className="group relative aspect-[16/10] overflow-hidden rounded-[28px] border border-steel/25 bg-navy shadow-[0_32px_70px_-34px_rgba(0,0,0,0.8)] sm:aspect-[4/3]">
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(14,34,56,0.78)_100%)]"
                  />
                  <figcaption className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] truncate rounded-full bg-white/15 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-white ring-1 ring-white/30 backdrop-blur-md sm:bottom-5 sm:left-5">
                    {frame.label}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Challenge & solution */}
      <section data-theme="light" className="bg-surface py-16 sm:py-24">
        <div className="w-full px-[clamp(1.25rem,4vw,4.5rem)]">
          <FadeUp className="mb-10">
            <Eyebrow>The Story</Eyebrow>
            <LetterStream as="h2" className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-navy sm:text-4xl">
              The challenge, and how we solved it.
            </LetterStream>
          </FadeUp>
          <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            <StaggerItem className="h-full">
              <SpotlightCard className="group h-full !rounded-[28px] !bg-cloud/80 !p-7 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none sm:!p-9">
                <span className="relative mb-6 block aspect-[21/9] overflow-hidden rounded-[20px] bg-midnight">
                  <img
                    src={caseHandshakeImg}
                    alt="Handshake with the client at the start of the project"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(14,34,56,0.45)_100%)]"
                  />
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-teal">
                  01 · The Challenge
                </span>
                <p className="mt-4 font-body text-base leading-relaxed text-navy/85 sm:text-lg">
                  {project.challenge ||
                    'Build a clear, modern website made for this client and their customers.'}
                </p>
              </SpotlightCard>
            </StaggerItem>
            <StaggerItem className="h-full">
              <div className="group relative h-full overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,#1D3550_0%,#0E2238_100%)] p-7 text-white shadow-[0_36px_76px_-36px_rgba(14,34,56,0.8)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none sm:p-9">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-teal/30 blur-3xl transition-transform duration-700 group-hover:scale-125 motion-reduce:transition-none"
                />
                <span className="relative mb-6 block aspect-[21/9] overflow-hidden rounded-[20px] bg-midnight ring-1 ring-white/20">
                  <img
                    src={caseSolutionImg}
                    alt="Designer shaping the solution as website wireframes"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(14,34,56,0.55)_100%)]"
                  />
                </span>
                <span className="relative font-mono text-xs font-bold uppercase tracking-[0.2em] text-steel">
                  02 · Our Solution
                </span>
                <p className="relative mt-4 font-body text-base leading-relaxed text-white/90 sm:text-lg">
                  {project.solution ||
                    'Designed and built a custom website that works on every phone, with simple menus and easy ways to enquire.'}
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>

          {features.length > 0 && (
            <div className="mt-16 sm:mt-20">
              <FadeUp className="mb-8">
                <Eyebrow>What We Made</Eyebrow>
                <LetterStream as="h2" className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-navy sm:text-3xl">
                  The Best Parts
                </LetterStream>
              </FadeUp>
              <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feat, idx) =>
                  idx === 0 ? (
                    <StaggerItem key={feat} className="sm:col-span-2">
                      <div className="group relative flex h-full min-h-[132px] flex-col justify-between overflow-hidden rounded-[28px] bg-[linear-gradient(140deg,#146C7E_0%,#1D3550_60%,#0E2238_100%)] p-7 text-white shadow-[0_32px_68px_-32px_rgba(14,34,56,0.75)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none">
                        <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-steel">01</span>
                        <p className="mt-8 font-display text-xl font-bold tracking-[-0.02em] sm:text-2xl">{feat}</p>
                      </div>
                    </StaggerItem>
                  ) : (
                    <StaggerItem key={feat} className={`h-full ${idx === features.length - 1 && features.length % 2 === 0 ? 'sm:col-span-2' : ''}`}>
                      <div className="group flex h-full items-start gap-3 rounded-[28px] border border-navy/10 bg-cloud/70 p-6 font-body text-sm font-medium leading-relaxed text-navy/90 shadow-[0_16px_40px_-28px_rgba(14,34,56,0.55)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-teal/40 hover:bg-white motion-reduce:transform-none motion-reduce:transition-none">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-teal shadow-[0_8px_20px_-10px_rgba(29,53,80,0.55)] transition-all duration-300 group-hover:bg-[linear-gradient(135deg,#146C7E,#1D3550)] group-hover:text-white motion-reduce:transition-none">
                          <CheckCircle2 className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="mb-1 block font-mono text-[11px] font-bold tracking-[0.2em] text-teal/80">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          {feat}
                        </span>
                      </div>
                    </StaggerItem>
                  )
                )}
              </StaggerGroup>
            </div>
          )}

          {/* Verified results only — never surface unverified numbers */}
          {project.verified === true && project.results && (
            <div className="mt-16 sm:mt-20">
              <FadeUp className="mb-8">
                <Eyebrow>The Result</Eyebrow>
                <LetterStream as="h2" className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-navy sm:text-3xl">
                  What Changed
                </LetterStream>
              </FadeUp>
              <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {project.results.map((res, idx) => (
                  <StaggerItem key={idx} className="h-full">
                    <div className="relative h-full overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,#1D3550,#0E2238)] p-7 text-white shadow-[0_32px_68px_-34px_rgba(14,34,56,0.8)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none">
                      <div className="font-display text-4xl font-extrabold tabular-nums tracking-[-0.03em]">
                        {res.value}
                      </div>
                      <div className="mt-2 font-body text-sm text-steel">{res.label}</div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          )}
        </div>
      </section>

      {/* Next project */}
      {nextProject && nextProject.slug !== project.slug && (
        <section data-theme="dark" className="relative overflow-hidden bg-midnight py-14 text-white sm:py-20">
          <div className="w-full px-[clamp(1.25rem,4vw,4.5rem)]">
            <FadeUp y={32}>
              <Link
                to={`/work/${nextProject.slug}`}
                className="group relative block overflow-hidden rounded-[32px] bg-navy shadow-[0_44px_92px_-40px_rgba(0,0,0,0.9)] ring-1 ring-steel/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-midnight"
              >
                <img
                  src={projectImage(nextProject)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(14,34,56,0.86)_0%,rgba(14,34,56,0.42)_55%,rgba(14,34,56,0.12)_100%)]"
                />
                <span className="relative flex min-h-[340px] flex-col justify-between gap-8 p-7 text-white sm:min-h-[400px] sm:p-10 lg:min-h-[440px] lg:p-12">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-steel ring-1 ring-white/25 backdrop-blur-md">
                    Next Story
                  </span>
                  <span className="flex flex-wrap items-end justify-between gap-6">
                    <span>
                      <span className="block font-body text-xs font-semibold uppercase tracking-[0.16em] text-steel">
                        {nextProject.industry}
                      </span>
                      <span className="mt-2 block font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
                        {nextProject.title}
                      </span>
                      <span className="mt-3 block max-w-xl font-body text-sm leading-relaxed text-steel sm:text-base">
                        {nextProject.tagline}
                      </span>
                    </span>
                    <span className="inline-flex min-h-[52px] shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-body text-sm font-semibold text-navy shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)] transition-all duration-300 group-hover:bg-cloud">
                      See the Story
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </Link>
            </FadeUp>
          </div>
        </section>
      )}

      <FreeAuditCTA images={[ctaImg1, ctaImg2, ctaImg3]} eyebrow="Like What You See?" headline={<>Want results like <span className="text-teal">{project.title}?</span></>} copy="Every project starts with a simple conversation about your goals. Tell us yours and we will map the next step." />
    </>
  );
};

export default CaseStudy;
