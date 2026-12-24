import { Link } from 'react-router-dom';
import { ArrowUpRight, Clapperboard, Globe, Megaphone, Scissors } from 'lucide-react';
import { FadeUp } from '@/components/motion/FadeUp';
import { LetterStream } from '@/components/motion/LetterStream';

import jbHealthcareLogo from '@/assets/projects/client-jb-healthcare.png';
import highlandOriginLogo from '@/assets/projects/client-highland-origin.png';
import fazilGarmentsLogo from '@/assets/projects/client-fazil-garments.png';
import snapitStudioLogo from '@/assets/projects/client-snapit-studio.png';
import alfathLogo from '@/assets/projects/client-alfath-online-academy.png';

const CLIENTS = [
  { name: 'Alfath Online Academy', logo: alfathLogo, slug: 'alfath-online-academy' },
  { name: 'JB Healthcare', logo: jbHealthcareLogo, slug: 'jb-healthcare' },
  { name: 'Highland Origin', logo: highlandOriginLogo, slug: 'highland-origin' },
  { name: 'Fazil Garments', logo: fazilGarmentsLogo, slug: 'fazil-garments' },
  { name: 'SNAPIT Studio', logo: snapitStudioLogo, slug: 'snapit-studio' },
];

const SERVICES = [
  { num: '01', title: 'Website Development', line: 'Websites that bring you customers.', href: '/services/websites', Icon: Globe },
  { num: '02', title: 'Digital Marketing', line: 'Ads that reach the right people.', href: '/services/marketing', Icon: Megaphone },
  { num: '03', title: 'Reels Production', line: 'Short videos people actually watch.', href: '/services/reels', Icon: Clapperboard },
  { num: '04', title: 'Video Editing', line: 'Send footage. Get a finished film.', href: '/services/editing', Icon: Scissors },
];

/**
 * Modern client + services strip (replaces the old tilted marquee band).
 * Clean dark section: real client logos in glass pills, then services as an
 * elegant numbered row. No tilt, no clutter, full-width.
 */
export default function DualMarquee() {
  return (
    <section
      data-theme="dark"
      aria-label="Our clients and services"
      className="relative overflow-hidden bg-gradient-to-b from-midnight via-navy to-midnight py-14 text-white sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_90%_at_50%_0%,rgba(27,154,170,0.22),transparent_70%)]"
      />
      <div className="relative w-full px-[clamp(1.25rem,4vw,4.5rem)]">
        <FadeUp>
          <p className="text-center font-body text-[11px] font-bold uppercase tracking-[0.28em] text-steel">
            Trusted by growing businesses
          </p>
          <LetterStream as="h2" className="mt-4 text-center font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-4xl">
            Real clients. Real work.
          </LetterStream>
        </FadeUp>

        <FadeUp delay={0.08}>
          <ul className="mt-7 flex flex-wrap items-stretch justify-center gap-3 sm:gap-4">
            {CLIENTS.map((client) => (
              <li key={client.slug}>
                <Link
                  to={`/work/${client.slug}`}
                  aria-label={`${client.name} case study`}
                  className="group flex h-full items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] py-2 pl-2 pr-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal motion-reduce:transform-none"
                >
                  <span className="flex h-11 w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white px-2 py-1 ring-1 ring-white/40">
                    <img src={client.logo} alt="" aria-hidden="true" loading="lazy" decoding="async" className="max-h-full w-auto max-w-full object-contain" />
                  </span>
                  <span className="whitespace-nowrap font-body text-sm font-semibold tracking-wide text-white/90 transition-colors group-hover:text-white sm:text-[15px]">
                    {client.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:mt-14 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <FadeUp key={service.num} delay={idx * 0.07} className="h-full">
              <Link
                to={service.href}
                className="group flex h-full flex-col bg-midnight/90 p-6 backdrop-blur transition-colors duration-300 hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal sm:p-7"
              >
                <span className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-teal/35 bg-teal/15 text-[#57C4CE] transition-all duration-300 group-hover:bg-teal group-hover:text-white">
                    <service.Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-extrabold tracking-[0.2em] text-steel/60">{service.num}</span>
                </span>
                <span className="mt-5 flex items-center gap-1.5 font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  {service.title}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-teal opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                </span>
                <span className="mt-1.5 font-body text-sm leading-relaxed text-steel/90">{service.line}</span>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
