import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export const BeforeAfterSlider = ({
  before,
  after,
  ariaLabel = 'Compare before and after',
  className = 'h-72 sm:h-96',
}) => {
  const [position, setPosition] = useState(50);

  const handleMove = (clientX, rect) => {
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition(Math.round((x / rect.width) * 100));
  };

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={position}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 5));
        if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 5));
      }}
      onMouseMove={(e) => {
        if (e.buttons !== 1) return;
        handleMove(e.clientX, e.currentTarget.getBoundingClientRect());
      }}
      onTouchMove={(e) => {
        if (!e.touches[0]) return;
        handleMove(e.touches[0].clientX, e.currentTarget.getBoundingClientRect());
      }}
      className={`relative rounded-3xl overflow-hidden border border-navy/15 bg-white shadow-lg select-none cursor-ew-resize focus:outline-none focus-visible:ring-2 focus-visible:ring-teal ${className}`}
    >
      <div className="absolute inset-0">{after}</div>

      <div
        style={{ width: `${position}%` }}
        className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-teal"
      >
        {before}
      </div>

      <div
        style={{ left: `${position}%` }}
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-teal text-white shadow-lg flex items-center justify-center pointer-events-none"
      >
        <MoveHorizontal className="w-4 h-4" />
      </div>
    </div>
  );
};

export default BeforeAfterSlider;
