import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

import jbHealthcareLogo from '@/assets/projects/client-jb-healthcare.png';
import highlandOriginLogo from '@/assets/projects/client-highland-origin.png';
import fazilGarmentsLogo from '@/assets/projects/client-fazil-garments.png';
import snapitStudioLogo from '@/assets/projects/client-snapit-studio.png';
import alfathLogo from '@/assets/projects/client-alfath-online-academy.png';
import { PROJECTS } from '@/data/projects';
import webCode from '@/assets/stock/web-code.jpg';
import designDesk from '@/assets/stock/design-desk.jpg';
import marketing from '@/assets/stock/marketing.jpg';
import podcastReels from '@/assets/stock/podcast-reels.jpg';
import studioCamera from '@/assets/stock/studio-camera.jpg';
import teamMeeting from '@/assets/stock/team-meeting.jpg';

const SERVICE_ITEMS = [
  'Website Development',
  'Digital Marketing',
  'Reels Production',
  'Video Editing',
];

const CLIENT_ITEMS = [
  { name: 'JB Healthcare', logo: jbHealthcareLogo },
  { name: 'Highland Origin', logo: highlandOriginLogo },
  { name: 'Fazil Garments', logo: fazilGarmentsLogo },
  { name: 'SNAPIT Studio', logo: snapitStudioLogo },
  { name: 'Alfath Online Academy', logo: alfathLogo },
];

/* Image band: real studio photography interleaved with client project
   previews, scrolling under the service/client marquee. */
const IMAGE_ITEMS = [
  { src: webCode, label: 'Building websites', alt: 'Developer building a website on a laptop beside a phone' },
  ...PROJECTS.slice(0, 2).map((project) => ({
    src: project.featuredImage || project.mockupImage || project.image,
    label: project.title,
    alt: `${project.title} website preview`,
  })),
  { src: podcastReels, label: 'Reels and podcasts', alt: 'Creator recording a podcast reel into a studio microphone' },
  { src: marketing, label: 'Ads that work', alt: 'Online marketing campaign being reviewed on a tablet' },
  ...PROJECTS.slice(2).map((project) => ({
    src: project.featuredImage || project.mockupImage || project.image,
    label: project.title,
    alt: `${project.title} website preview`,
  })),
  { src: designDesk, label: 'Design with care', alt: 'Designer desk seen from above with sketches and tools' },
  { src: studioCamera, label: 'Filmed by us', alt: 'Broadcast camera on a studio shoot' },
  { src: teamMeeting, label: 'Planned together', alt: 'Team planning around a table with laptops, seen from above' },
];

function DiamondDivider({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`h-3.5 w-3.5 shrink-0 ${className}`}>
      <rect x="6" y="6" width="12" height="12" rx="2.5" transform="rotate(45 12 12)" fill="currentColor" />
    </svg>
  );
}

export default function DualMarquee() {
  const sectionRef = useRef(null);
  const topTrackRef = useRef(null);
  const bottomTrackRef = useRef(null);
  const imageTrackRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !topTrackRef.current || !bottomTrackRef.current || !imageTrackRef.current) {
      return;
    }
    const ctx = gsap.context(() => {
      const topTween = gsap.to(topTrackRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 26,
        ease: 'none',
      });
      const bottomTween = gsap.fromTo(
        bottomTrackRef.current,
        { xPercent: -50 },
        { xPercent: 0, repeat: -1, duration: 30, ease: 'none' }
      );
      const imageTween = gsap.to(imageTrackRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 44,
        ease: 'none',
      });
      const tweens = [topTween, bottomTween, imageTween];

      let resetTimer = null;
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = Math.min(Math.abs(self.getVelocity()) / 350, 2.5);
          const targetScale = 1 + velocity;
          tweens.forEach((tween) => tween.timeScale(targetScale));
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            gsap.to(tweens, { timeScale: 1, duration: 0.45, ease: 'power2.out' });
          }, 120);
        },
      });

      const el = sectionRef.current;
      const pause = () => tweens.forEach((tween) => tween.pause());
      const resume = () => tweens.forEach((tween) => tween.resume());
      el.addEventListener('mouseenter', pause);
      el.addEventListener('mouseleave', resume);
      el.addEventListener('focusin', pause);
      el.addEventListener('focusout', resume);

      return () => {
        if (resetTimer) clearTimeout(resetTimer);
        st.kill();
        el.removeEventListener('mouseenter', pause);
        el.removeEventListener('mouseleave', resume);
        el.removeEventListener('focusin', pause);
        el.removeEventListener('focusout', resume);
      };
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const edgeFade =
    '[mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]';

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      aria-label="Services and featured clients"
      className="relative overflow-hidden border-y border-white/10 bg-gradient-to-b from-midnight via-navy to-midnight py-7 text-white sm:py-9"
    >
      <div className="relative -rotate-1 scale-[1.03] overflow-hidden border-y border-steel/25 bg-gradient-to-r from-teal-deep via-navy to-teal-deep py-6 shadow-[0_30px_60px_-30px_rgba(14,34,56,0.7)] sm:py-7">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_120%_at_50%_0%,rgba(27,154,170,0.35),transparent_70%)]" />

        {/* Top row: services, alternating solid / outline display type */}
        <div className={`relative overflow-hidden ${edgeFade}`}>
          <div ref={topTrackRef} className="flex w-max items-center will-change-transform">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex shrink-0 items-center" aria-hidden={dupIdx !== 0}>
                {SERVICE_ITEMS.map((service, i) => (
                  <div key={`${dupIdx}-${service}`} className="flex items-center gap-6 px-4 sm:gap-9 sm:px-6">
                    <span
                      className={`whitespace-nowrap font-display text-xl font-extrabold tracking-tight sm:text-3xl md:text-4xl ${
                        i % 2 === 0 ? 'text-white' : 'text-transparent'
                      }`}
                      style={
                        i % 2 === 0
                          ? undefined
                          : { WebkitTextStroke: '1.5px rgba(159,179,200,0.85)' }
                      }
                    >
                      {service}
                    </span>
                    <DiamondDivider className="text-[#57C4CE]" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row: clients, opposite direction */}
        <div className={`relative mt-4 overflow-hidden sm:mt-5 ${edgeFade}`}>
          <div ref={bottomTrackRef} className="flex w-max items-center will-change-transform">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex shrink-0 items-center" aria-hidden={dupIdx !== 0}>
                {CLIENT_ITEMS.map((client) => (
                  <div
                    key={`${dupIdx}-${client.name}`}
                    tabIndex={dupIdx === 0 ? 0 : -1}
                    className="flex items-center gap-3 rounded-full px-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-steel sm:gap-3.5 sm:px-6"
                  >
                    <img
                      src={client.logo}
                      alt={dupIdx === 0 ? client.name : ''}
                      aria-hidden={dupIdx !== 0}
                      loading="lazy"
                      className="h-8 w-8 shrink-0 rounded-full bg-white/95 object-contain p-1 ring-1 ring-white/30 sm:h-9 sm:w-9"
                    />
                    <span className="whitespace-nowrap font-body text-sm font-semibold tracking-wide text-steel sm:text-base">
                      {client.name}
                    </span>
                    <DiamondDivider className="ml-3 text-steel/70 sm:ml-5" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Image band: studio photography + client project previews */}
      <div
        className={`relative mt-7 sm:mt-9 ${edgeFade} ${reducedMotion ? 'overflow-x-auto' : 'overflow-hidden'}`}
        aria-label="Studio photography and client project previews"
      >
        <div ref={imageTrackRef} className="flex w-max items-stretch will-change-transform">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5" aria-hidden={dupIdx !== 0}>
              {IMAGE_ITEMS.map((item) => (
                <figure
                  key={`${dupIdx}-${item.label}`}
                  className="group relative aspect-[16/10] w-56 shrink-0 overflow-hidden rounded-[20px] bg-midnight ring-1 ring-white/15 shadow-[0_22px_44px_-20px_rgba(0,0,0,0.65)] sm:w-72 sm:rounded-[24px]"
                >
                  <img
                    src={item.src}
                    alt={dupIdx === 0 ? item.alt : ''}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-safe:group-hover:scale-110"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-midnight/55 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.18em] text-steel backdrop-blur-md">
                    {item.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
