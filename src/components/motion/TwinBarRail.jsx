import React, { useEffect, useState } from 'react';

export const TwinBarRail = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-hidden="true"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2 pointer-events-none"
    >
      <div className="flex gap-1 h-28 items-end">
        <div className="w-1 h-full rounded-full bg-steel/30 overflow-hidden">
          <div
            className="w-full bg-navy origin-top transition-transform duration-100"
            style={{ height: '100%', transform: `scaleY(${progress})` }}
          />
        </div>
        <div className="w-1 h-full rounded-full bg-steel/30 overflow-hidden">
          <div
            className="w-full bg-teal origin-top transition-transform duration-150"
            style={{ height: '100%', transform: `scaleY(${progress})` }}
          />
        </div>
      </div>
      <span className="font-mono text-[10px] text-navy/60">
        {Math.round(progress * 100)}%
      </span>
    </aside>
  );
};

export default TwinBarRail;
