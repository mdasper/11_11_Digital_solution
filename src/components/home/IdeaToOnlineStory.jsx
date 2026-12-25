import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Hammer, HeartHandshake, MessageCircle, PhoneCall, Rocket } from 'lucide-react';
import { AmbientBackground, Eyebrow, GRADIENT_TEXT } from '@/components/home/premium';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';

import journeyMessage from '@/assets/unique/v18-journey-message.jpg';
import journeyCall from '@/assets/unique/v18-journey-call.jpg';
import journeyBuild from '@/assets/unique/v18-journey-build.jpg';
import journeyLaunch from '@/assets/unique/v18-journey-launch.jpg';
import journeySupport from '@/assets/unique/v18-journey-support.jpg';

const STEPS = [
  {
    step: '01',
    title: 'You Message Us',
    caption: 'Send a WhatsApp message or fill the form. Tell us about your business in your own words.',
    image: journeyMessage,
    alt: 'Shop owner sending a chat message from his smartphone',
    Icon: MessageCircle,
  },
  {
    step: '02',
    title: 'Free Call, Clear Quote',
    caption: 'We talk, understand what you need, and give one clear price. No hidden fees, no pressure.',
    image: journeyCall,
    alt: 'Consultant on a free call with a clear quotation on the desk',
    Icon: PhoneCall,
  },
  {
    step: '03',
    title: 'We Build, You Watch',
    caption: 'Our team builds your website, ads and reels, and shows you the progress as it happens.',
    image: journeyBuild,
    alt: 'Team building a website and filming a reel together',
    Icon: Hammer,
  },
  {
    step: '04',
    title: 'You Approve, We Launch',
    caption: 'You check everything first. Only when you are happy do we put it live for customers.',
    image: journeyLaunch,
    alt: 'Client giving thumbs up approving his website launch on a laptop',
    Icon: Rocket,
  },
  {
    step: '05',
    title: 'We Stay With You',
    caption: 'After launch we keep helping with updates, ads and videos, so your business keeps growing.',
    image: journeySupport,
    alt: 'Consultant supporting the client with updates and growth after launch',
    Icon: HeartHandshake,
  },
];

/**
 * What Happens Next — a rich, always-visible five-step journey.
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
            <Eyebrow className="mb-4">What Happens Next</Eyebrow>
            <LetterStream
              as="h2"
              className="font-display text-3xl font-extrabold tracking-[-0.025em] text-midnight sm:text-4xl lg:text-5xl"
            >
              What happens after you <span className={GRADIENT_TEXT}>message us.</span>
            </LetterStream>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-navy/75 sm:text-lg">
              No confusion, no chasing different people. One team handles
              everything, and you always know what happens next.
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
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-105"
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
