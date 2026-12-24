import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '@/data/navigation';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const WhatsAppButton = () => {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={CONTACT_INFO.whatsappInquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          initial={reduced ? false : { opacity: 0, y: 24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-[52px] items-center overflow-hidden rounded-full bg-[#25D366] text-white shadow-[0_20px_44px_-16px_rgba(18,140,70,0.75)] ring-1 ring-black/10 transition-shadow duration-300 hover:shadow-[0_26px_54px_-16px_rgba(18,140,70,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
        >
          {!reduced && (
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/35 [animation-duration:2.6s]"
            />
          )}
          <span className="relative flex h-[52px] w-[52px] shrink-0 items-center justify-center">
            <MessageCircle className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none" aria-hidden="true" />
          </span>
          <span className="relative max-w-0 overflow-hidden whitespace-nowrap font-body text-sm font-semibold opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-w-[9rem] group-hover:pr-5 group-hover:opacity-100 group-focus-visible:max-w-[9rem] group-focus-visible:pr-5 group-focus-visible:opacity-100 motion-reduce:transition-none">
            Chat on WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
};

export default WhatsAppButton;
