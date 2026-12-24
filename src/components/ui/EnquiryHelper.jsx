import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, X, ArrowLeft, RotateCcw, MessageCircle, ArrowRight } from 'lucide-react';
import { HELPER_QUESTIONS, getRecommendations } from '@/data/enquiryHelper';
import { CONTACT_INFO } from '@/data/navigation';

const STORAGE_KEY = '1111_enquiry_helper';

export const EnquiryHelper = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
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
    setStep((s) => s + 1);
  };

  const handleRestart = () => {
    setAnswers({});
    setStep(0);
    setSummary('');
  };

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.phoneRaw}?text=${encodeURIComponent(summary)}`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Help me choose a service"
        className="fixed bottom-5 right-20 z-40 inline-flex items-center gap-2 h-12 rounded-full bg-navy text-white px-4 shadow-lg border border-steel/30 text-xs font-semibold hover:bg-midnight transition-colors"
      >
        <HelpCircle className="w-4 h-4 text-steel" />
        <span className="hidden sm:inline">Help me choose</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Guided service helper"
          className="fixed inset-0 z-50 bg-midnight/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => {
            setOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <div
            ref={panelRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-white text-navy border border-navy/15 p-6 pb-8 sm:p-7 shadow-2xl space-y-5 max-h-[85dvh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-teal">
                {isReview ? 'Recommendation' : `Step ${step + 1} of ${HELPER_QUESTIONS.length}`}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  aria-label="Restart helper"
                  className="p-2 rounded-full hover:bg-cloud text-navy/70"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close helper"
                  className="p-2 rounded-full hover:bg-cloud text-navy/70"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!isReview && currentQ ? (
              <div className="space-y-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                  {currentQ.question}
                </h2>
                <div className="grid grid-cols-1 gap-2.5">
                  {currentQ.options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelect(opt.value)}
                      className={`text-left rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors ${
                        answers[currentQ.id] === opt.value
                          ? 'bg-navy text-white border-navy'
                          : 'bg-cloud text-navy border-steel/40 hover:border-teal'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/70 hover:text-navy"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-navy">
                  Suggested for you
                </h2>

                <div className="space-y-2.5">
                  {recommendations.map((rec) => (
                    <div key={rec.id} className="rounded-2xl bg-cloud border border-steel/40 p-4">
                      <div className="flex items-center justify-between gap-2 font-heading font-bold text-navy">
                        <span>{rec.title}</span>
                        <span className="text-teal">{rec.price}</span>
                      </div>
                      <p className="text-xs text-navy/75 mt-1">{rec.reason}</p>
                    </div>
                  ))}
                </div>

                {matchedProject && (
                  <div className="rounded-2xl border border-navy/10 p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-mono text-teal">RELATED PROJECT</div>
                      <div className="font-heading text-sm font-bold">{matchedProject.title}</div>
                    </div>
                    <Link
                      to={`/work/${matchedProject.slug}`}
                      onClick={() => setOpen(false)}
                      className="text-xs font-semibold text-navy hover:underline"
                    >
                      View
                    </Link>
                  </div>
                )}

                <div>
                  <label htmlFor="helper-summary" className="block text-xs font-semibold text-navy/70 mb-1">
                    Editable Summary
                  </label>
                  <textarea
                    id="helper-summary"
                    rows={4}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="w-full rounded-xl border border-navy/15 bg-cloud p-3 text-xs text-navy focus:outline-none focus:border-teal"
                  />
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-midnight px-5 py-2.5 text-xs font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send via WhatsApp
                  </a>
                  <Link
                    to={`/contact?estimate=${encodeURIComponent(summary)}`}
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-5 py-2.5 text-xs font-semibold"
                  >
                    Move to Contact Form
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default EnquiryHelper;
