import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * FAQ accordion — springy height reveal, gradient-ring open state,
 * full aria wiring (expanded / controls / region).
 */
export const Accordion = ({ items, allowMultiple = false, defaultOpenId = null, className, dark = false }) => {
  const [openIds, setOpenIds] = useState(() => (defaultOpenId ? [defaultOpenId] : []));
  const baseId = useId().replace(/[:]/g, '');
  const reducedMotion = useReducedMotion();

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      if (allowMultiple) {
        return prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      }
      return prev.includes(id) ? [] : [id];
    });
  };

  return (
    <div className={cn('w-full space-y-3.5', className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const buttonId = `${baseId}-btn-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div
            key={item.id}
            className={cn(
              'overflow-hidden rounded-[22px] border transition-all duration-300 ease-brand',
              dark
                ? isOpen
                  ? 'border-teal-vivid/50 bg-navy/80 shadow-lift ring-1 ring-teal-vivid/20'
                  : 'border-steel/20 bg-navy/60 hover:-translate-y-0.5 hover:border-steel/45 hover:bg-navy/80'
                : isOpen
                  ? 'border-teal-vivid/40 bg-white shadow-lift ring-1 ring-teal-vivid/15'
                  : 'border-navy/[0.08] bg-white shadow-card hover:-translate-y-0.5 hover:border-steel/70 hover:shadow-lift'
            )}
          >
            <button
              type="button"
              id={buttonId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-vivid sm:px-7 sm:py-5"
            >
              <span
                className={cn(
                  'font-display text-base font-semibold transition-colors duration-200 sm:text-lg',
                  isOpen ? (dark ? 'text-steel' : 'text-teal-deep') : dark ? 'text-white' : 'text-navy-deep'
                )}
              >
                {item.question}
              </span>
              <span
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-brand',
                  isOpen
                    ? 'rotate-180 bg-brand-grad text-white shadow-brand-glow'
                    : dark
                      ? 'bg-white/10 text-steel ring-1 ring-steel/25'
                      : 'bg-cloud text-teal-deep'
                )}
                aria-hidden="true"
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.38,
                    ease: EASE.out,
                    opacity: { duration: reducedMotion ? 0 : 0.25 },
                  }}
                  className="overflow-hidden"
                >
                  <div className={cn('mx-5 border-t pb-6 pt-4 text-sm leading-relaxed sm:mx-7 sm:text-base', dark ? 'border-white/10 text-steel/95' : 'border-navy/[0.07] text-muted')}>
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
