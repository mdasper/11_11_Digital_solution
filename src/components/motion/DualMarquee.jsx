import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

import jbHealthcareLogo from '@/assets/projects/client-jb-healthcare.png';
import highlandOriginLogo from '@/assets/projects/client-highland-origin.png';
import fazilGarmentsLogo from '@/assets/projects/client-fazil-garments.png';
import snapitStudioLogo from '@/assets/projects/client-snapit-studio.png';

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
];

function LeafDivider({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`w-4 h-4 shrink-0 ${className}`}
    >
      <path
        d="M12 2C12 2 19 6.5 19 13C19 17.5 15.8 21 12 22C8.2 21 5 17.5 5 13C5 6.5 12 2 12 2Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <path
        d="M12 6V20"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function DualMarquee() {
  const sectionRef = useRef(null);
  const topTrackRef = useRef(null);
  const bottomTrackRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !topTrackRef.current || !bottomTrackRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const topTween = gsap.to(topTrackRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 28,
        ease: 'none',
      });

      const bottomTween = gsap.fromTo(
        bottomTrackRef.current,
        { xPercent: -50 },
        {
          xPercent: 0,
          repeat: -1,
          duration: 32,
          ease: 'none',
        }
      );

      let resetTimer = null;
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = Math.min(Math.abs(self.getVelocity()) / 350, 2.5);
          const targetScale = 1 + velocity;
          topTween.timeScale(targetScale);
          bottomTween.timeScale(targetScale);

          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            gsap.to([topTween, bottomTween], {
              timeScale: 1,
              duration: 0.45,
              ease: 'power2.out',
            });
          }, 120);
        },
      });

      const el = sectionRef.current;
      const pause = () => {
        topTween.pause();
        bottomTween.pause();
      };
      const resume = () => {
        topTween.resume();
        bottomTween.resume();
      };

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

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      aria-label="Services and featured clients"
      className="relative overflow-hidden bg-cloud py-6 sm:py-8"
    >
      <div className="-rotate-1 scale-[1.03] bg-midnight py-5 sm:py-6 border-y border-steel/15 shadow-lg">
        {/* Top Row: Services */}
        <div className="overflow-hidden mb-3.5 sm:mb-4">
          <div
            ref={topTrackRef}
            className="flex w-max items-center will-change-transform"
          >
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center shrink-0">
                {SERVICE_ITEMS.map((service) => (
                  <div
                    key={`${dupIdx}-${service}`}
                    className="flex items-center gap-5 sm:gap-7 px-3 sm:px-5"
                  >
                    <span className="font-heading text-base sm:text-xl md:text-2xl font-semibold tracking-tight text-white whitespace-nowrap">
                      {service}
                    </span>
                    <LeafDivider className="text-teal" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Clients (opposite direction) */}
        <div className="overflow-hidden">
          <div
            ref={bottomTrackRef}
            className="flex w-max items-center will-change-transform"
          >
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center shrink-0">
                {CLIENT_ITEMS.map((client) => (
                  <div
                    key={`${dupIdx}-${client.name}`}
                    tabIndex={dupIdx === 0 ? 0 : -1}
                    className="flex items-center gap-3 sm:gap-4 px-3 sm:px-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-steel rounded-full"
                  >
                    <img
                      src={client.logo}
                      alt={dupIdx === 0 ? client.name : ''}
                      aria-hidden={dupIdx !== 0}
                      loading="lazy"
                      className="h-6 w-6 sm:h-7 sm:w-7 rounded-full object-contain bg-white/95 p-0.5 shrink-0"
                    />
                    <span className="font-body text-sm sm:text-base font-medium tracking-wide text-steel whitespace-nowrap">
                      {client.name}
                    </span>
                    <LeafDivider className="text-steel/60 ml-2 sm:ml-4" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
