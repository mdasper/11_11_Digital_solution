import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, SkipForward } from 'lucide-react';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SCENES = [
  {
    step: '01',
    title: 'Rough Wireframe',
    caption: 'Every project starts with clear structure and user flow.',
  },
  {
    step: '02',
    title: 'Designed Website',
    caption: 'Typography, navy and teal tokens, and tailored layouts come together.',
  },
  {
    step: '03',
    title: 'Mobile-First View',
    caption: 'The desktop layout adapts cleanly to real phone screens.',
  },
  {
    step: '04',
    title: 'Reels & Campaigns',
    caption: 'Short-form video and targeted ads surround the site with traffic.',
  },
  {
    step: '05',
    title: 'Ready to Launch',
    caption: 'Everything works together as one connected system.',
  },
];

export default function IdeaToOnlineStory() {
  const sectionRef = useRef(null);
  const [activeScene, setActiveScene] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.to({}, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=2400',
          pin: true,
          scrub: 0.4,
          refreshPriority: 2,
          onUpdate: (self) => {
            const idx = Math.min(SCENES.length - 1, Math.floor(self.progress * SCENES.length));
            setActiveScene(idx);
          },
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const handleSkip = () => {
    const next = document.getElementById('section-work');
    if (!next) return;
    if (window.lenis && typeof window.lenis.scrollTo === 'function') {
      window.lenis.scrollTo(next);
    } else {
      next.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isDesktop || reducedMotion) {
    return (
      <section data-theme="light" className="py-16 sm:py-24 bg-surface border-b border-navy/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
          <div>
            <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal block mb-3">
              The Journey
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              From idea to online.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SCENES.map((scene) => (
              <div key={scene.step} className="rounded-3xl border border-navy/10 bg-cloud p-6 space-y-2">
                <span className="font-mono text-xs font-bold text-teal">{scene.step}</span>
                <h3 className="font-heading text-xl font-bold text-navy">{scene.title}</h3>
                <p className="font-body text-sm text-navy/75">{scene.caption}</p>
              </div>
            ))}
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-6 py-3 font-body text-sm font-semibold hover:bg-midnight transition-colors"
          >
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    );
  }

  const current = SCENES[activeScene] || SCENES[0];
  const isPhone = activeScene >= 2;
  const showSurrounding = activeScene >= 3;
  const isDesigned = activeScene >= 1;

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className="min-h-[100dvh] bg-surface flex flex-col justify-center py-12 border-b border-navy/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full px-8 lg:px-12 space-y-8">
        {/* Header + Skip */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal block mb-2">
              The Journey
            </span>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-navy tracking-tight">
              From idea to online.
            </h2>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-cloud px-4 py-2 text-xs font-semibold text-navy hover:bg-steel/30 transition-colors"
          >
            Skip
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Visual Stage */}
        <div className="relative h-[380px] rounded-3xl border border-navy/10 bg-cloud flex items-center justify-center p-8 overflow-hidden">
          {/* Surrounding Reel & Campaign Cards (Scene 4+) */}
          <div
            className={`absolute left-10 top-10 rounded-2xl border border-steel/40 bg-white p-4 shadow-md transition-all duration-500 ${
              showSurrounding ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8 pointer-events-none'
            }`}
          >
            <div className="text-[11px] font-mono text-teal font-bold">9:16 REEL</div>
            <div className="font-heading text-sm font-bold text-navy mt-1">Brand Hook</div>
          </div>

          <div
            className={`absolute right-10 bottom-10 rounded-2xl border border-steel/40 bg-navy text-white p-4 shadow-md transition-all duration-500 ${
              showSurrounding ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'
            }`}
          >
            <div className="text-[11px] font-mono text-steel font-bold">CAMPAIGN</div>
            <div className="font-heading text-sm font-bold mt-1">Meta & Google Ads</div>
          </div>

          {/* Morphing Frame: Wireframe -> Desktop -> Phone */}
          <div
            className={`transition-all duration-500 rounded-2xl border-2 p-4 flex flex-col justify-between ${
              isPhone ? 'w-48 h-72 rounded-[2rem]' : 'w-[420px] h-64'
            } ${
              isDesigned
                ? 'bg-white border-navy shadow-xl'
                : 'bg-transparent border-dashed border-navy/40'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isDesigned ? 'bg-teal' : 'bg-navy/30'}`} />
              <span className={`w-2 h-2 rounded-full ${isDesigned ? 'bg-steel' : 'bg-navy/30'}`} />
            </div>

            <div className="space-y-2.5 my-auto">
              <div
                className={`h-5 rounded transition-colors duration-500 ${
                  isDesigned ? 'bg-navy w-3/4' : 'border border-dashed border-navy/40 w-3/4'
                }`}
              />
              <div
                className={`h-3 rounded transition-colors duration-500 ${
                  isDesigned ? 'bg-steel w-full' : 'border border-dashed border-navy/30 w-full'
                }`}
              />
              <div
                className={`h-8 rounded-full transition-colors duration-500 ${
                  isDesigned ? 'bg-teal w-28' : 'border border-dashed border-navy/40 w-24'
                }`}
              />
            </div>

            <div className="text-[10px] font-mono text-navy/50">
              {isPhone ? 'MOBILE VIEW' : isDesigned ? 'DESKTOP UI' : 'WIREFRAME'}
            </div>
          </div>
        </div>

        {/* Caption, 5-step indicator, and Scene 5 CTA */}
        <div className="flex items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="font-mono text-xs font-bold text-teal">
              {current.step} / 05 · {current.title}
            </div>
            <p className="font-body text-lg text-navy font-medium">{current.caption}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5" aria-label="Story progress">
              {SCENES.map((s, idx) => (
                <span
                  key={s.step}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeScene ? 'w-8 bg-navy' : 'w-2 bg-steel'
                  }`}
                />
              ))}
            </div>

            {activeScene === SCENES.length - 1 && (
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-5 py-2.5 font-body text-sm font-semibold hover:bg-midnight transition-colors"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
