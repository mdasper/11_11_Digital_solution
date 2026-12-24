import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const BeforeAfterSlider = ({
  before,
  after,
  ariaLabel = 'Compare before and after',
  className = 'h-72 sm:h-96',
}) => {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef(null);
  const reduced = useReducedMotion();

  const updateFromClientX = (clientX) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition(Math.round((x / rect.width) * 100));
  };

  return (
    <div
      ref={frameRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={position}
      aria-valuetext={`${position}%`}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 5));
        if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 5));
        if (e.key === 'Home') setPosition(0);
        if (e.key === 'End') setPosition(100);
      }}
      onPointerDown={(e) => {
        setDragging(true);
        e.currentTarget.setPointerCapture?.(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className={`group relative touch-pan-y select-none overflow-hidden rounded-[28px] border border-navy/15 bg-white shadow-[0_30px_70px_-32px_rgba(14,34,56,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 ${
        dragging ? 'cursor-grabbing' : 'cursor-ew-resize'
      } ${className}`}
    >
      <div className="absolute inset-0">{after}</div>

      {/* Clip (not width) so the "before" layer never squishes while dragging. */}
      <div
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="absolute inset-0"
        aria-hidden="true"
      >
        {before}
      </div>

      <div
        style={{ left: `${position}%` }}
        className="pointer-events-none absolute inset-y-0 z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_18px_rgba(14,34,56,0.55)]" />
        <span
          className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[linear-gradient(135deg,#146C7E,#1D3550)] text-white ring-4 ring-white/85 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            dragging
              ? 'scale-110 shadow-[0_18px_40px_-12px_rgba(14,34,56,0.7)]'
              : 'shadow-[0_14px_32px_-12px_rgba(14,34,56,0.65)] group-hover:scale-105'
          }`}
        >
          <MoveHorizontal className="h-5 w-5" />
        </span>
      </div>

      {!reduced && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-midnight/70 px-3.5 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition-opacity duration-300 ${
            dragging ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Drag to compare
        </span>
      )}
    </div>
  );
};

export default BeforeAfterSlider;
