import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, Smartphone, Sparkles, Film, ShieldCheck } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const WHY_TILES = [
  {
    id: 'direct',
    title: 'Direct Communication',
    description:
      'You speak directly with the person designing and building your project—no layers of account managers or lost context.',
    icon: MessageSquare,
    span: 'lg:col-span-7',
    theme: 'bg-white border-navy/10 text-navy',
    muted: 'text-navy/75',
    badge: 'bg-cloud text-teal border-steel/40',
    micro: 'animate-pulse',
  },
  {
    id: 'mobile',
    title: 'Mobile-First Builds',
    description:
      'Every layout is engineered from 360px upward so it feels fast, legible, and thumb-friendly on real phones.',
    icon: Smartphone,
    span: 'lg:col-span-5',
    theme: 'bg-navy border-steel/20 text-white',
    muted: 'text-steel',
    badge: 'bg-white/10 text-steel border-steel/25',
    micro: 'animate-bounce',
  },
  {
    id: 'motion',
    title: 'Purposeful Motion Design',
    description:
      'Smooth, hardware-accelerated transitions that guide attention and elevate brand perception without slowing down the page.',
    icon: Sparkles,
    span: 'lg:col-span-4',
    theme: 'bg-steel/40 border-navy/15 text-navy',
    muted: 'text-navy/80',
    badge: 'bg-white/80 text-navy border-navy/15',
    micro: 'animate-spin',
  },
  {
    id: 'inhouse',
    title: 'Video & Content In-House',
    description:
      'Websites, reels, and post-production under one roof so your visual identity stays cohesive everywhere.',
    icon: Film,
    span: 'lg:col-span-4',
    theme: 'bg-teal border-white/20 text-white',
    muted: 'text-white/85',
    badge: 'bg-white/15 text-white border-white/25',
    micro: 'animate-pulse',
  },
  {
    id: 'pricing',
    title: 'Clear Pricing & Support',
    description:
      'Transparent project scopes, honest timelines, and dependable post-launch support whenever you need updates.',
    icon: ShieldCheck,
    span: 'lg:col-span-4',
    theme: 'bg-white border-navy/10 text-navy',
    muted: 'text-navy/75',
    badge: 'bg-cloud text-teal border-steel/40',
    micro: 'animate-pulse',
  },
];

export const WhyUsSection = () => {
  const sectionRef = useRef(null);
  const [visibleTiles, setVisibleTiles] = useState({});
  const [isTouch, setIsTouch] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  useEffect(() => {
    if (!isTouch || reducedMotion || !sectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-tile-id');
          if (!id) return;
          setVisibleTiles((prev) => ({ ...prev, [id]: entry.isIntersecting }));
        });
      },
      { threshold: 0.3 }
    );

    const tiles = sectionRef.current.querySelectorAll('[data-tile-id]');
    tiles.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [isTouch, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className="py-20 sm:py-28 bg-cloud relative border-b border-navy/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-steel/50 bg-white px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            Why 11 11
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy tracking-tight">
            Built with care, not templates.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {WHY_TILES.map((tile) => {
            const Icon = tile.icon;
            const activeOnTouch = isTouch && visibleTiles[tile.id] && !reducedMotion;

            return (
              <div
                key={tile.id}
                data-tile-id={tile.id}
                className={`${tile.span} ${tile.theme} group rounded-3xl border p-7 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between gap-6`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${tile.badge}`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        activeOnTouch
                          ? tile.micro
                          : reducedMotion
                            ? ''
                            : `group-hover:${tile.micro}`
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight mb-2">
                    {tile.title}
                  </h3>
                  <p className={`font-body text-sm sm:text-base leading-relaxed ${tile.muted}`}>
                    {tile.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
