import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Play, Pause, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { ABOUT_DATA } from '@/data/about';
import founderImg from '@/assets/founder-asper.jpg';
import { PageHero } from '@/components/layout/PageHero';
import { FreeAuditCTA } from '@/components/motion/FreeAuditCTA';
import { gsap } from '@/lib/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const About = () => {
  const valuesSectionRef = useRef(null);
  const videoRef = useRef(null);
  const videoContainerRef = useRef(null);

  const [activeValueIdx, setActiveValueIdx] = useState(0);
  const [canPin, setCanPin] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const check = () => {
      setCanPin(window.innerWidth >= 768 && window.innerHeight >= 650);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Pinned values section on desktop
  useEffect(() => {
    if (!canPin || reducedMotion || !valuesSectionRef.current) return;

    const ctx = gsap.context(() => {
      const total = ABOUT_DATA.values.length;
      gsap.to({}, {
        scrollTrigger: {
          trigger: valuesSectionRef.current,
          start: 'top top',
          end: `+=${(total - 1) * 450}`,
          pin: true,
          scrub: 0.3,
          onUpdate: (self) => {
            const idx = Math.min(
              total - 1,
              Math.floor(self.progress * total)
            );
            setActiveValueIdx(idx);
          },
        },
      });
    }, valuesSectionRef);

    return () => ctx.revert();
  }, [canPin, reducedMotion]);

  // Play founder video only when in view, pause off-screen
  useEffect(() => {
    const video = videoRef.current;
    const container = videoContainerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = true;
          setIsMuted(true);
          video
            .play()
            .then(() => {
              setIsPlaying(true);
              setHasEnded(false);
            })
            .catch(() => {
              setIsPlaying(false);
            });
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      if (video.ended) video.currentTime = 0;
      video.play();
      setIsPlaying(true);
      setHasEnded(false);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play();
    setIsPlaying(true);
    setHasEnded(false);
  };

  const activeValue = ABOUT_DATA.values[activeValueIdx] || ABOUT_DATA.values[0];

  return (
    <>
      <Helmet>
        <title>About | 11 11 Digital Solutions</title>
        <meta
          name="description"
          content="Learn about 11 11 Digital Solutions—website development, digital marketing, reels production, and video editing from one team."
        />
      </Helmet>

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
        eyebrow={ABOUT_DATA.hero.eyebrow}
        title={ABOUT_DATA.hero.title}
        intro={ABOUT_DATA.hero.intro}
        shape="orbit"
      />

      {/* Story Section */}
      <section data-theme="light" className="py-16 sm:py-24 bg-surface border-b border-navy/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="inline-block font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal mb-3">
              {ABOUT_DATA.story.eyebrow}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              {ABOUT_DATA.story.heading}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4">
            {ABOUT_DATA.story.paragraphs.map((p, idx) => (
              <p key={idx} className="font-body text-base sm:text-lg text-navy/80 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section: Pinned on Desktop, Stacked on Small Screens */}
      {canPin && !reducedMotion ? (
        <section
          ref={valuesSectionRef}
          data-theme={activeValueIdx >= 2 ? 'dark' : 'light'}
          className={`min-h-screen flex items-center transition-colors duration-500 ${activeValue.bg} ${activeValue.text}`}
        >
          <div className="max-w-5xl mx-auto w-full px-5 sm:px-8 lg:px-12 py-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-sm font-bold tracking-widest opacity-75">
                {activeValue.number} / 04
              </span>
              <span className="h-px w-10 bg-current/30" />
              <span className="font-body text-xs font-semibold uppercase tracking-widest opacity-75">
                Our Values
              </span>
            </div>

            <div className="overflow-hidden mb-6">
              <h2
                key={activeValue.word}
                className="font-heading text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight"
              >
                {activeValue.word}
              </h2>
            </div>

            <p className={`font-body text-lg sm:text-2xl max-w-2xl leading-relaxed ${activeValue.muted}`}>
              {activeValue.description}
            </p>
          </div>
        </section>
      ) : (
        <section data-theme="light" className="py-16 bg-cloud">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-6">
            {ABOUT_DATA.values.map((val) => (
              <div
                key={val.word}
                className={`rounded-3xl p-7 sm:p-9 ${val.bg} ${val.text} border border-navy/10 shadow-sm`}
              >
                <span className="font-mono text-xs font-bold tracking-widest opacity-75 block mb-2">
                  {val.number}
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-2">
                  {val.word}
                </h2>
                <p className={`font-body text-base leading-relaxed ${val.muted}`}>
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Founder Section */}
      <section data-theme="light" className="py-20 sm:py-28 bg-surface border-b border-navy/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Founder Photo & Video */}
            <div className="lg:col-span-5 space-y-6">
              <div className="aspect-square rounded-3xl overflow-hidden border border-navy/10 bg-cloud shadow-md">
                <img
                  src={founderImg}
                  alt={ABOUT_DATA.founder.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                ref={videoContainerRef}
                className="relative rounded-3xl overflow-hidden border border-navy/10 bg-midnight shadow-md"
              >
                <video
                  ref={videoRef}
                  src="/founder-video/founder_intro.mp4"
                  poster={founderImg}
                  preload="metadata"
                  muted={isMuted}
                  playsInline
                  onEnded={() => {
                    setIsPlaying(false);
                    setHasEnded(true);
                  }}
                  className="w-full aspect-video object-cover"
                />

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePlayPause}
                      aria-label={isPlaying ? 'Pause founder video' : 'Play founder video'}
                      className="min-w-[44px] min-h-[44px] rounded-full bg-midnight/85 text-white flex items-center justify-center hover:bg-navy transition-colors"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>

                    {hasEnded && (
                      <button
                        type="button"
                        onClick={handleReplay}
                        aria-label="Replay founder video"
                        className="min-w-[44px] min-h-[44px] rounded-full bg-midnight/85 text-white flex items-center justify-center hover:bg-navy transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? 'Unmute founder video' : 'Mute founder video'}
                    className="min-w-[44px] min-h-[44px] rounded-full bg-midnight/85 text-white flex items-center justify-center hover:bg-navy transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Founder Letter */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-steel/50 bg-cloud px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                {ABOUT_DATA.founder.eyebrow}
              </span>

              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy tracking-tight">
                {ABOUT_DATA.founder.headline}
              </h2>

              <blockquote className="border-l-2 border-teal pl-5 font-heading text-lg sm:text-xl text-navy/90 italic">
                “{ABOUT_DATA.founder.quote}”
              </blockquote>

              <div className="space-y-4">
                {ABOUT_DATA.founder.letter.map((para, idx) => (
                  <p key={idx} className="font-body text-base text-navy/80 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-2">
                <div className="font-heading text-lg font-bold text-navy">
                  {ABOUT_DATA.founder.name}
                </div>
                <div className="font-body text-sm text-navy/70">
                  {ABOUT_DATA.founder.role} · {ABOUT_DATA.founder.location}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Marquee */}
      <section data-theme="dark" className="py-10 bg-midnight text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-4">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-steel">
            Tools We Use
          </span>
        </div>
        <div className="flex flex-wrap gap-3 max-w-6xl mx-auto px-5 sm:px-8">
          {ABOUT_DATA.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-steel/25 bg-navy/60 px-4 py-2 font-body text-sm font-medium text-white"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      <FreeAuditCTA />
    </>
  );
};

export default About;
