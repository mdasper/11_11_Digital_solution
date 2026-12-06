import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, Sparkles, Phone } from 'lucide-react';
import { PRICING_PACKAGES } from '@/data/packages';
import { FAQS } from '@/data/faqs';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { cn } from '@/lib/utils';
import { StreamReveal } from '@/components/motion/StreamReveal';
import { WordStream } from '@/components/motion/WordStream';

const CATEGORY_TABS = [
    { id: 'websites', label: 'Websites & Apps' },
    { id: 'marketing', label: 'Digital Marketing' },
    { id: 'reels', label: 'Reels & Video' },
];

const Pricing = () => {
    const [activeTab, setActiveTab] = useState('websites');

    return (<>
      <Helmet>
        <title>Pricing & Packages | 11 11 Digital Solutions</title>
        <meta name="description" content="Transparent investment pricing for Website Development, Digital Marketing, and Reels Production. Clear deliverables and fixed milestone reviews."/>
      </Helmet>

      <div className="min-h-screen">
        
        {/* 1. HERO SECTION & CATEGORY TABS (Obsidian Dark Stage) */}
        <section className="pt-36 sm:pt-44 pb-16 px-6 sm:px-8 bg-[#141E2B] text-white border-b border-white/[0.08] relative overflow-hidden">
          {/* Ambient Crimson Glow */}
          <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-crimson/20 blur-[160px] rounded-full" />

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-crimson/20 border border-crimson/35 shadow-sm mb-6">
                <Sparkles className="w-3.5 h-3.5 text-crimson animate-pulse" />
                <span className="font-mono text-xs font-bold text-[#C8D9E6] tracking-widest uppercase">
                  TRANSPARENT INVESTMENT
                </span>
              </div>

              <WordStream
                as="h1"
                className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white mb-6 leading-[1.08]"
              >
                Predictable pricing. Zero <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7BA3B8] via-[#C8D9E6] to-[#7BA3B8]">surprises</span>.
              </WordStream>

              <WordStream
                as="p"
                className="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl mx-auto font-normal"
              >
                Choose a calibrated tier or calculate a custom scope below. Every package includes direct access to Mohamed Asper and our core engineering team.
              </WordStream>
            </div>

            {/* Category Tabs in Luxury Glass */}
            <div className="w-full max-w-full overflow-x-auto no-scrollbar flex justify-start sm:justify-center px-2 py-1.5">
              <div className="inline-flex p-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md shadow-lg shrink-0">
                {CATEGORY_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button 
                      key={tab.id} 
                      onClick={() => setActiveTab(tab.id)} 
                      className={cn(
                        'relative px-4 sm:px-7 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 select-none shrink-0',
                        isActive ? 'text-white' : 'text-white/60 hover:text-white'
                      )}
                    >
                      {isActive && (
                        <motion.div 
                          layoutId="activePricingTab" 
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-crimson to-magenta shadow-crimson-glow" 
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 2. PRICING CARDS GRID (Blush Luxury Stage + Velvet Dark Rose Cards) */}
        <section className="bg-gradient-to-b from-[#F5EFEB] via-[#EDF3F7] to-white py-16 sm:py-24 border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              <AnimatePresence mode="wait">
                {PRICING_PACKAGES[activeTab].map((tier, idx) => {
                  const isPopular = tier.isPopular;
                  return (
                    <motion.div 
                      key={tier.id} 
                      initial={{ opacity: 0, y: 20 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, scale: 0.97 }} 
                      transition={{ duration: 0.4, delay: idx * 0.08 }} 
                      className={cn(
                        'relative rounded-[32px] p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 bg-gradient-to-br from-[#243447] via-[#2F4156] to-[#1A2635] border text-white',
                        isPopular
                          ? 'border-2 border-crimson shadow-[0_20px_60px_rgba(86,124,141,0.35)] lg:-translate-y-3'
                          : 'border-crimson/25 shadow-[0_20px_50px_rgba(47,65,86,0.35)] hover:border-crimson/50'
                      )}
                    >
                      {/* Popular Flag Badge */}
                      {isPopular && (
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-crimson to-magenta text-white font-bold text-[11px] uppercase tracking-widest shadow-crimson-glow flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-white animate-pulse"/>
                          <span>Most Popular</span>
                        </div>
                      )}

                      <div>
                        {/* Top Meta */}
                        <div className="mb-6">
                          <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">
                            {tier.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-white/70 leading-relaxed min-h-[40px] font-normal">
                            {tier.tagline}
                          </p>
                        </div>

                        {/* Price Tag */}
                        <div className="mb-8 pb-6 border-b border-white/10">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-sm font-semibold text-crimson">₹</span>
                            <span className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                              {tier.priceINR.toLocaleString('en-IN')}
                            </span>
                            <span className="text-xs sm:text-sm font-medium text-white/60">
                              {tier.period}
                            </span>
                          </div>
                          <div className="text-[11px] text-white/50 mt-1 font-mono">
                            Inclusive of milestone reviews &amp; deployment
                          </div>
                        </div>

                        {/* Feature Bullets */}
                        <div className="space-y-3.5 mb-8">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#C8D9E6] block">
                            Included Deliverables
                          </span>
                          {tier.features.map((feature, fIdx) => (
                            <div key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm">
                              <div className="w-5 h-5 rounded-full bg-crimson/20 border border-crimson/40 flex items-center justify-center shrink-0 mt-0.5 text-crimson">
                                <Check className="w-3 h-3 text-white"/>
                              </div>
                              <span className="text-white/85 leading-snug font-normal">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom CTA Button */}
                      <div className="pt-4">
                        <Link to={`/contact?package=${tier.id}`} className="w-full block">
                          <Button 
                            variant={isPopular ? 'primary' : 'secondary'} 
                            size="lg" 
                            className={cn('w-full justify-center font-bold', !isPopular && 'bg-white/10 hover:bg-white/15 text-white border-white/20')}
                          >
                            <span>{tier.ctaText}</span>
                            <ArrowRight className="w-4 h-4 ml-2"/>
                          </Button>
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 3. FAQ SECTION (Blush Stage) */}
        <section className="py-24 sm:py-32 px-6 sm:px-8 bg-gradient-to-b from-[#F5EFEB] via-white to-[#F5EFEB] border-b border-black/[0.06]">
          <StreamReveal>
            <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-crimson font-bold block mb-3">
                || Frequently Asked Questions
              </span>
              <WordStream
                as="h2"
                className="text-3xl sm:text-5xl font-display font-extrabold text-[#2F4156] mb-4"
              >
                Got questions? We have answers.
              </WordStream>
              <WordStream
                as="p"
                className="text-sm sm:text-base text-[#567C8D]"
              >
                Everything you need to know about our engagement terms, milestones, and deliverables.
              </WordStream>
            </div>

            <Accordion items={FAQS} allowMultiple={false}/>
          </div>
          </StreamReveal>
        </section>

        {/* 5. BESPOKE ENTERPRISE BANNER (High-Impact Velvet Dark Rose Stage) */}
        <section className="py-20 px-6 sm:px-8 bg-gradient-to-br from-[#1C0813] via-[#2F4156] to-[#12050D] text-white border-t border-crimson/25 relative overflow-hidden">
          <StreamReveal>
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C8D9E6] block mb-2">
                BESPOKE &amp; ENTERPRISE
              </span>
              <WordStream
                as="h3"
                className="text-2xl sm:text-4xl font-display font-extrabold text-white mb-3"
              >
                Need something completely custom?
              </WordStream>
              <WordStream
                as="p"
                className="text-xs sm:text-sm text-white/70 leading-relaxed font-normal"
              >
                For custom 3D web applications, multi-location brands, or international export catalogs, speak directly with Mohamed Asper.
              </WordStream>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a href="tel:+919566498072" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-all duration-200">
                <Phone className="w-4 h-4 text-crimson"/>
                <span>Call +91 95664 98072</span>
              </a>

              <Link to="/contact">
                <Button variant="primary" size="lg" className="shadow-crimson-glow font-bold">
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4 ml-2"/>
                </Button>
              </Link>
            </div>
          </div>
          </StreamReveal>
        </section>

      </div>
    </>);
};

export default Pricing;