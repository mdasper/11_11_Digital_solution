import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { TESTIMONIALS } from '@/data/testimonials'
import { WordStream } from '@/components/motion/WordStream'
import { cn } from '@/lib/utils'

export const TestimonialsCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    if (isPaused || isExpanded) return
    const timer = setInterval(() => {
      setDirection(1)
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [isPaused, isExpanded, activeIndex])

  const handlePrev = () => {
    setIsExpanded(false)
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const handleNext = () => {
    setIsExpanded(false)
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const goToSlide = (idx) => {
    setIsExpanded(false)
    setDirection(idx > activeIndex ? 1 : -1)
    setActiveIndex(idx)
  }

  const current = TESTIMONIALS[activeIndex]
  const hasLongQuote = current.quote.length > current.shortQuote.length + 20

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -50 : 50,
      opacity: 0,
    }),
  }

  return (
    <section
      id="section-testimonials"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#F5EFEB] via-[#EDF3F7]/60 to-white relative border-b border-black/[0.06] overflow-hidden"
    >
      {/* Subtle Ambient Radial Lighting */}
      <div className="pointer-events-none absolute -top-32 right-10 w-[500px] h-[500px] rounded-full bg-crimson/[0.04] blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-32 left-10 w-[450px] h-[450px] rounded-full bg-crimson/[0.03] blur-[130px]" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 relative z-10">
        {/* Section Header (Compact) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-crimson/[0.08] border border-crimson/25 shadow-sm mb-3">
              <span className="w-2 h-2 rounded-full bg-crimson animate-pulse" />
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] font-extrabold text-crimson">
                || CLIENT ENDORSEMENTS
              </span>
            </div>

            <WordStream
              as="h2"
              className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-[#2F4156]"
            >
              Trusted by leaders who{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#567C8D] via-[#7BA3B8] to-[#2F4156] font-display font-extrabold">
                demand the best
              </span>
              .
            </WordStream>
          </div>

          <p className="text-[#4A6678] text-sm sm:text-base max-w-md">
            Direct feedback from founders and executives who partnered with 11 11.
          </p>
        </div>

        {/* Full-Width Compact Horizontal Split Card */}
        <div
          className="w-full relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative rounded-[24px] sm:rounded-[32px] bg-gradient-to-br from-[#1B2736] via-[#243447] to-[#162230] border border-[#C8D9E6]/20 shadow-[0_20px_55px_rgba(22,34,48,0.3)] p-6 sm:p-10 lg:p-12 overflow-hidden">
            {/* Ambient Glow */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#567C8D]/20 blur-[80px]" />
            <div className="absolute top-0 left-8 right-8 h-[1.5px] bg-gradient-to-r from-transparent via-[#C8D9E6]/50 to-transparent" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Column: Tag + Stars + Quote + Author (7 cols) */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  {/* Top Pill + Stars */}
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="px-3 py-1 rounded-full bg-[#567C8D]/25 border border-[#C8D9E6]/30 text-[10px] sm:text-[11px] font-mono font-bold text-[#C8D9E6] uppercase tracking-widest">
                      {current.serviceTag}
                    </span>
                    <div className="flex items-center gap-1">
                      {[...Array(current.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#C8D9E6] text-[#C8D9E6]" />
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="mb-6">
                    <p className="text-lg sm:text-xl lg:text-2xl font-display font-bold text-white leading-snug tracking-tight">
                      "{isExpanded ? current.quote : current.shortQuote}"
                    </p>
                    {hasLongQuote && (
                      <button
                        type="button"
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="mt-2.5 text-xs font-mono font-bold text-[#C8D9E6] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        {isExpanded ? 'Show less' : 'Read full feedback'}
                      </button>
                    )}
                  </div>

                  {/* Author Row */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-[#567C8D]/35 border border-[#C8D9E6]/40 flex items-center justify-center text-xs sm:text-sm font-mono font-bold text-white shrink-0">
                        {current.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                      </div>
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-white tracking-tight leading-tight">
                          {current.name}
                        </h4>
                        <p className="text-xs text-[#C8D9E6] font-medium mt-0.5">
                          {current.role} · <span className="text-white/75">{current.company}</span>
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-mono text-[#C8D9E6]/70 tracking-widest">
                      0{activeIndex + 1} / 0{TESTIMONIALS.length}
                    </span>
                  </div>
                </div>

                {/* Right Column: Client Visual Showcase Card (5 cols - hidden/compact on small mobile so height stays tight) */}
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#121B26] via-[#1B2736] to-[#243447] border border-[#C8D9E6]/20 aspect-[16/9] sm:aspect-[16/10] flex items-center justify-center p-6 sm:p-8 shadow-inner">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,217,230,0.12),transparent_70%)]" />
                    <img
                      src={current.clientImage}
                      alt={current.company}
                      className="relative z-10 max-h-24 sm:max-h-32 w-auto object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.45)]"
                    />
                    <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8D9E6] animate-pulse" />
                      <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                        {current.company}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Compact Slider Controls */}
          <div className="flex items-center justify-between mt-6 px-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-white border border-[#2F4156]/15 hover:border-[#567C8D] hover:bg-[#2F4156] text-[#2F4156] hover:text-white flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`View testimonial from ${item.company}`}
                  className={cn(
                    'h-2 rounded-full transition-all duration-300 cursor-pointer',
                    activeIndex === idx
                      ? 'w-8 bg-[#2F4156]'
                      : 'w-2 bg-[#567C8D]/35 hover:bg-[#567C8D]/70'
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-white border border-[#2F4156]/15 hover:border-[#567C8D] hover:bg-[#2F4156] text-[#2F4156] hover:text-white flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
