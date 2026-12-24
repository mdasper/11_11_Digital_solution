import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clapperboard, Palette, PencilRuler, Rocket, Smartphone } from 'lucide-react';
import { AmbientBackground, Eyebrow, GRADIENT_TEXT } from '@/components/home/premium';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';

import stepSketch from '@/assets/unique/a-step-sketch.jpg';
import stepDesign from '@/assets/unique/a-step-design.jpg';
import stepMobile from '@/assets/unique/a-step-mobile.jpg';
import stepReels from '@/assets/unique/a-step-reels.jpg';
import stepGrowth from '@/assets/unique/a-step-growth.jpg';

const STEPS = [
  {
    step: '01',
    title: 'First Sketch',
    caption: 'Every project starts with a simple plan: what goes where, and why.',
    image: stepSketch,
    alt: 'Hand-drawn website wireframe sketched in a notebook',
    Icon: PencilRuler,
  },
  {
    step: '02',
    title: 'Designed for You',
    caption: 'Colours, fonts and layouts come together, made to fit your brand.',
    image: stepDesign,
    alt: 'Designer shaping a colourful website layout on a laptop',
    Icon: Palette,
  },
  {
    step: '03',
    title: 'Perfect on Phones',
    caption: 'Most customers will see you on a phone. So we design for phones first.',
    image: stepMobile,
    alt: 'Customer browsing a website on a smartphone',
    Icon: Smartphone,
  },
  {
    step: '04',
    title: 'Reels and Ads',
    caption: 'Short videos and smart ads bring people to your website.',
    image: stepReels,
    alt: 'Creator filming a vertical reel on a phone tripod',
    Icon: Clapperboard,
  },
  {
    step: '05',
    title: 'Ready to Grow',
    caption: 'Website, ads and videos, all working together for you.',
    image: stepGrowth,
    alt: 'Analytics dashboard showing a growing online business',
    Icon: Rocket,
  },
];

/**
 * How It Happens — a rich, always-visible five-step process.
 * No pinning, no scroll-gated reveal: every step card is on the page
 * at every screen size, so the section can never look blank.
 */
export default function IdeaToOnlineStory() {
  return (
    <section
      data-theme="light"
      className="relative overflow-x-clip border-b border-navy/10 bg-gradient-to-b from-white via-cloud/60 to-white py-20 sm:py-24"
    >
      <AmbientBackground variant="light" />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <FadeUp>
            <Eyebrow className="mb-4">How It Happens</Eyebrow>
            <LetterStream
              as="h2"
              className="font-display text-3xl font-extrabold tracking-[-0.025em] text-midnight sm:text-4xl lg:text-5xl"
            >
              From your idea to <span className={GRADIENT_TEXT}>online.</span>
            </LetterStream>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-navy/75 sm:text-lg">
              Five clear steps take your business from a first sketch to a website,
              reels and ads that bring in customers.
            </p>
          </FadeUp>
          <FadeUp delay={0.08}>
            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-6 py-3 font-body text-sm font-bold text-white shadow-brand-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-midnight"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </FadeUp>
        </div>

        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {STEPS.map(({ step, title, caption, image, alt, Icon }, i) => (
            <FadeUp key={step} delay={(i % 5) * 0.07} y={28} className="h-full">
              <li className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-navy/10 bg-white shadow-[0_18px_44px_-20px_rgba(29,53,80,0.35)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_56px_-22px_rgba(29,53,80,0.45)] motion-reduce:transform-none">
                <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-cloud">
                  <img
                    src={image}
                    alt={alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(16,42,68,0.68)_100%)]"
                  />
                  <span className="absolute bottom-3 left-4 font-display text-sm font-extrabold tracking-widest text-white">
                    {step}
                  </span>
                  <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-teal shadow-md backdrop-blur-md">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col space-y-1.5 p-6">
                  <span className="font-body text-[11px] font-bold uppercase tracking-[0.18em] text-teal">
                    Step {step} of 05
                  </span>
                  <h3 className="font-display text-xl font-bold text-navy">{title}</h3>
                  <p className="font-body text-sm leading-relaxed text-navy/75">{caption}</p>
                </div>
              </li>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}
