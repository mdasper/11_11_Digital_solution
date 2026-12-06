import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react'
import { TESTIMONIALS } from '@/data/testimonials'
import { WordStream } from '@/components/motion/WordStream'
import { cn } from '@/lib/utils'

export const TestimonialsCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setDirection(1)
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [isPaused, activeIndex])

  const handlePrev = () => {
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const handleNext = () => {
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const goToSlide = (idx) => {
    setDirection(idx > activeIndex ? 1 : -1)
    setActiveIndex(idx)
  }

  const current = TESTIMONIALS[activeIndex]

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  }

  return (
    <section
      id="section-testimonials"
      className="py-24 sm:py-32 bg-gradient-to-b from-[#F5EFEB] via-[#EDF3F7]/60 to-white relative border-b border-black/[0.06] overflow-hidden"
    >
      {/* Subtle Ambient Radial Lighting */}
      <div className="pointer-events-none absolute -top-40 right-10 w-[600px] h-[600px] rounded-full bg-crimson/[0.04] blur-[150px]" />
      <div className="pointer-events-none absolute -bottom-40 left-10 w-[500px] h-[500px] rounded-full bg-crimson/[0.03] blur-[140px]" />

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-crimson/[0.08] border border-crimson/25 shadow-sm mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-crimson animate-pulse" />
            <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] font-extrabold text-crimson">
              || CLIENT ENDORSEMENTS
            </span>
          </div>

          <WordStream
            as="h2"
            className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#2F4156] mb-4"
          >
            Trusted by leaders who{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#567C8D] via-[#7BA3B8] to-[#2F4156] font-display font-extrabold">
              demand the best
            </span>
            .
          </WordStream>
          <WordStream
            as="p"
            className="text-[#4A6678] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Direct feedback from founders and executives who partnered with 11 11 for flagship digital execution.
          </WordStream>
        </div>

        {/* One-by-One Interactive Testimonial Slider */}
        <div
          className="max-w-4xl mx-auto relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative rounded-[32px] bg-gradient-to-br from-[#243447] via-[#2F4156] to-[#1A2635] border border-[#C8D9E6]/25 shadow-[0_24px_65px_rgba(22,34,48,0.35)] p-7 sm:p-12 md:p-14 overflow-hidden">
            {/* Ambient Glow inside Card */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#567C8D]/20 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#C8D9E6]/10 blur-[80px]" />
            <div className="absolute top-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-[#C8D9E6]/60 to-transparent" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
              >
                {/* Top Row: Stars + Verified Badge / Quote Icon */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(current.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-[#C8D9E6] text-[#C8D9E6]" />
                      ))}
                    </div>
                    {!current.isPlaceholder && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#567C8D]/30 border border-[#C8D9E6]/35 text-[11px] font-mono font-bold text-[#C8D9E6] uppercase tracking-wider">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C8D9E6]" />
                        Verified Client Review
                      </span>
                    )}
                  </div>
                  <Quote className="w-7 h-7 sm:w-8 sm:h-8 text-[#C8D9E6]/30" />
                </div>

                {/* Full Quote Text */}
                <p className="text-sm sm:text-base md:text-lg font-normal text-white/90 leading-relaxed mb-8">
                  "{current.quote}"
                </p>

                {/* Author Row */}
                <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#567C8D]/30 border border-[#C8D9E6]/40 flex items-center justify-center text-sm sm:text-base font-mono font-bold text-white shrink-0 shadow-md">
                      {current.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-display font-bold text-white tracking-tight">
                        {current.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#C8D9E6] font-medium mt-0.5">
                        {current.role} · <span className="text-white/70">{current.company}</span>
                      </p>
                    </div>
                  </div>

                  {/* Counter */}
                  <div className="text-xs font-mono text-[#C8D9E6]/70 tracking-widest">
                    0{activeIndex + 1} / 0{TESTIMONIALS.length}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls: Prev / Dots / Next */}
          <div className="flex items-center justify-between mt-8 px-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full bg-white border border-[#2F4156]/15 hover:border-[#567C8D] hover:bg-[#2F4156] text-[#2F4156] hover:text-white flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`View testimonial from ${item.company}`}
                  className={cn(
                    'h-2.5 rounded-full transition-all duration-300 cursor-pointer',
                    activeIndex === idx
                      ? 'w-9 bg-[#2F4156]'
                      : 'w-2.5 bg-[#567C8D]/35 hover:bg-[#567C8D]/70'
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full bg-white border border-[#2F4156]/15 hover:border-[#567C8D] hover:bg-[#2F4156] text-[#2F4156] hover:text-white flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
