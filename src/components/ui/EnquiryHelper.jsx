import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HelpCircle, X, ArrowLeft, RotateCcw, MessageCircle, ArrowRight, Check } from 'lucide-react';
import { HELPER_QUESTIONS, getRecommendations } from '@/data/enquiryHelper';
import { CONTACT_INFO } from '@/data/navigation';
import { EASE } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const STORAGE_KEY = '1111_enquiry_helper';

export const EnquiryHelper = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [summary, setSummary] = useState('');
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // ignore
    }
  }, [answers]);

  useEffect(() => {
    if (!open) return;
    if (window.lenis && typeof window.lenis.stop === 'function') {
      window.lenis.stop();
    }
    panelRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (window.lenis && typeof window.lenis.start === 'function') {
        window.lenis.start();
      }
    };
  }, [open]);

  const isReview = step >= HELPER_QUESTIONS.length;
  const currentQ = HELPER_QUESTIONS[step];
  const { recommendations, matchedProject } = getRecommendations(answers);
  const progress = isReview ? 100 : Math.round((step / HELPER_QUESTIONS.length) * 100);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleSelect = (value) => {
    const nextAnswers = { ...answers, [currentQ.id]: value };
    setAnswers(nextAnswers);
    if (step + 1 >= HELPER_QUESTIONS.length) {
      const { recommendations: recs } = getRecommendations(nextAnswers);
      const recNames = recs.map((r) => `${r.title} (${r.price})`).join(', ');
      setSummary(
        `Guided Enquiry Summary:\n• Business: ${nextAnswers.businessType || '-'}\n• Presence: ${nextAnswers.onlinePresence || '-'}\n• Goal: ${nextAnswers.mainGoal || '-'}\n• Timeline: ${nextAnswers.timeline || '-'}\n• Budget: ${nextAnswers.budget || '-'}\n• Suggested: ${recNames || 'Custom'}`
      );
    }
    setDirection(1);
    setStep((s) => s + 1);
  };

  const handleRestart = () => {
    setAnswers({});
    setDirection(-1);
    setStep(0);
    setSummary('');
  };

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(summary)}`;

  const panelMotion = reduced
    ? { initial: false, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 44, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 32, scale: 0.98 },
      };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Help Me Choose a service"
        aria-haspopup="dialog"
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[5.5rem] z-40 inline-flex h-[52px] items-center gap-2 rounded-full border border-steel/40 bg-[linear-gradient(135deg,#1D3550,#0E2238)] px-4 font-body text-xs font-semibold text-white shadow-[0_20px_44px_-18px_rgba(14,34,56,0.8)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_26px_54px_-18px_rgba(14,34,56,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.97] motion-reduce:transform-none motion-reduce:transition-none sm:px-5"
      >
        <HelpCircle className="h-[18px] w-[18px] shrink-0 text-steel" aria-hidden="true" />
        <span className="hidden sm:inline">Help Me Choose</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Guided service helper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-midnight/70 p-0 backdrop-blur-md sm:items-center sm:p-4"
            onClick={close}
          >
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              onClick={(e) => e.stopPropagation()}
              {...panelMotion}
              transition={{ duration: reduced ? 0 : 0.45, ease: EASE.out }}
              className="max-h-[88dvh] w-full space-y-5 overflow-y-auto rounded-t-[28px] border border-navy/15 bg-white p-6 pb-[max(2rem,env(safe-area-inset-bottom))] text-navy shadow-[0_44px_100px_-36px_rgba(14,34,56,0.8)] focus:outline-none sm:max-w-lg sm:rounded-[28px] sm:p-7 sm:pb-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-steel/50 bg-cloud px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-teal">
                    {isReview ? 'Our Suggestion for You' : `Step ${step + 1} of ${HELPER_QUESTIONS.length}`}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleRestart}
                      aria-label="Restart helper"
                      className="flex h-11 w-11 items-center justify-center rounded-full text-navy/70 transition-colors hover:bg-cloud hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={close}
                      aria-label="Close helper"
                      className="flex h-11 w-11 items-center justify-center rounded-full text-navy/70 transition-colors hover:bg-cloud hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div
                  className="mt-4 h-1.5 overflow-hidden rounded-full bg-cloud"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  aria-label="Helper progress"
                >
                  <motion.div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#146C7E,#1D3550)]"
                    initial={false}
                    animate={{ width: `${Math.max(progress, 6)}%` }}
                    transition={{ duration: reduced ? 0 : 0.55, ease: EASE.out }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={isReview ? 'review' : currentQ?.id}
                  custom={direction}
                  initial={reduced ? false : { opacity: 0, x: 28 * direction }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, x: -28 * direction }}
                  transition={{ duration: reduced ? 0 : 0.35, ease: EASE.out }}
                >
                  {!isReview && currentQ ? (
                    <div className="space-y-4">
                      <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">
                        {currentQ.question}
                      </h2>
                      <div className="grid grid-cols-1 gap-2.5">
                        {currentQ.options.map((opt) => {
                          const selected = answers[currentQ.id] === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => handleSelect(opt.value)}
                              aria-pressed={selected}
                              className={`group flex min-h-[52px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left font-body text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal active:scale-[0.99] motion-reduce:transition-none ${
                                selected
                                  ? 'border-navy bg-[linear-gradient(135deg,#1D3550,#0E2238)] text-white shadow-[0_16px_36px_-18px_rgba(14,34,56,0.8)]'
                                  : 'border-steel/40 bg-cloud/70 text-navy hover:-translate-y-px hover:border-teal/60 hover:bg-white hover:shadow-[0_14px_30px_-20px_rgba(29,53,80,0.55)] motion-reduce:transform-none'
                              }`}
                            >
                              <span>{opt.label}</span>
                              <span
                                aria-hidden="true"
                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 motion-reduce:transition-none ${
                                  selected ? 'bg-teal text-white' : 'bg-white text-transparent ring-1 ring-navy/15 group-hover:text-teal'
                                }`}
                              >
                                <Check className="h-3.5 w-3.5" />
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      {step > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setDirection(-1);
                            setStep((s) => Math.max(0, s - 1));
                          }}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2 font-body text-xs font-semibold text-navy/70 transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          Back
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">
                        Best fit for you
                      </h2>

                      <div className="space-y-2.5">
                        {recommendations.map((rec) => (
                          <div
                            key={rec.id}
                            className="rounded-2xl border border-steel/40 bg-cloud/70 p-4 transition-all duration-300 hover:border-teal/50 hover:bg-white hover:shadow-[0_16px_36px_-24px_rgba(29,53,80,0.6)] motion-reduce:transition-none"
                          >
                            <div className="flex items-center justify-between gap-2 font-display font-bold text-navy">
                              <span>{rec.title}</span>
                              <span className="shrink-0 rounded-full bg-white px-2.5 py-1 font-body text-xs font-bold text-teal ring-1 ring-steel/40">
                                {rec.price}
                              </span>
                            </div>
                            <p className="mt-1.5 font-body text-xs leading-relaxed text-navy/75">{rec.reason}</p>
                          </div>
                        ))}
                      </div>

                      {matchedProject && (
                        <div className="flex items-center justify-between gap-3 rounded-2xl border border-navy/10 bg-white p-4">
                          <div>
                            <div className="font-mono text-[11px] font-bold tracking-[0.14em] text-teal">
                              A SIMILAR PROJECT
                            </div>
                            <div className="mt-0.5 font-display text-sm font-bold text-navy">{matchedProject.title}</div>
                          </div>
                          <Link
                            to={`/work/${matchedProject.slug}`}
                            onClick={() => setOpen(false)}
                            className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full bg-cloud px-4 font-body text-xs font-semibold text-navy transition-colors hover:bg-steel/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                          >
                            View
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      )}

                      <div>
                        <label htmlFor="helper-summary" className="mb-1.5 block font-body text-xs font-semibold text-navy/70">
                          Your Summary (you can edit it)
                        </label>
                        <textarea
                          id="helper-summary"
                          rows={4}
                          value={summary}
                          onChange={(e) => setSummary(e.target.value)}
                          className="w-full rounded-2xl border border-navy/15 bg-cloud/70 p-3.5 font-body text-xs leading-relaxed text-navy transition-all duration-300 focus:border-teal focus:bg-white focus:outline-none focus:ring-4 focus:ring-teal/15 motion-reduce:transition-none"
                        />
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-body text-xs font-semibold text-midnight shadow-[0_16px_36px_-18px_rgba(18,140,70,0.8)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          Send on WhatsApp
                        </a>
                        <Link
                          to={`/contact?estimate=${encodeURIComponent(summary)}`}
                          onClick={() => setOpen(false)}
                          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] px-5 py-2.5 font-body text-xs font-semibold text-white shadow-[0_16px_36px_-18px_rgba(29,53,80,0.85)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none"
                        >
                          Go to the Contact Form
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EnquiryHelper;
