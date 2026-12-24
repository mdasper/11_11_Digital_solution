import React from 'react';
import { Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Premium device frames. Supports both APIs used across the site:
 *   <DeviceMockup type="laptop" title="1111digital.in">{children}</DeviceMockup>
 *   <DeviceMockup type="phone" imageSrc={src} alt="…" />
 */
export const DeviceMockup = ({
  type,
  imageSrc,
  alt = '',
  title,
  children,
  className,
  scrollOnHover = true,
}) => {
  const screen = children ? (
    <div className="h-full w-full [&>img]:h-full [&>img]:w-full [&>img]:object-cover">{children}</div>
  ) : imageSrc ? (
    <img
      src={imageSrc}
      alt={alt}
      loading="lazy"
      style={{ minHeight: '100%' }}
      className={cn(
        'w-full object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transform-none motion-reduce:transition-none',
        scrollOnHover && 'group-hover/device:-translate-y-[18%]'
      )}
    />
  ) : null;

  if (type === 'phone') {
    return (
      <div
        className={cn(
          'group/device relative mx-auto aspect-[9/19.5] w-full max-w-[260px] overflow-hidden rounded-[42px] border border-white/25 bg-[#0E2238] p-2 shadow-[0_36px_80px_-30px_rgba(14,34,56,0.75)] ring-1 ring-navy/30',
          className
        )}
      >
        <span
          aria-hidden="true"
          className="absolute right-[-2px] top-28 z-30 h-16 w-[3px] rounded-full bg-white/25"
        />
        <span
          aria-hidden="true"
          className="absolute left-[-2px] top-24 z-30 h-10 w-[3px] rounded-full bg-white/25"
        />
        <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-surface">
          {screen}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.16)_0%,transparent_38%)]"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-2.5 z-30 flex h-[22px] w-24 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2.5"
          >
            <span className="h-2 w-2 rounded-full bg-[#1D3550] ring-1 ring-white/15" />
          </span>
        </div>
      </div>
    );
  }

  // Laptop / browser frame
  return (
    <div className={cn('group/device relative mx-auto w-full max-w-[720px]', className)}>
      <div className="relative overflow-hidden rounded-t-[20px] border border-white/25 bg-[#0E2238] p-2 shadow-[0_40px_90px_-34px_rgba(14,34,56,0.8)] ring-1 ring-navy/30 sm:p-2.5">
        {title && (
          <div className="flex items-center gap-3 px-2 pb-2 pt-1 sm:px-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-teal" />
            </span>
            <span className="mx-auto inline-flex max-w-[70%] items-center gap-1.5 truncate rounded-full bg-white/10 px-3.5 py-1 font-body text-[11px] font-medium tracking-wide text-steel">
              <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="truncate">{title}</span>
            </span>
            <span className="w-10 shrink-0" aria-hidden="true" />
          </div>
        )}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-surface">
          {screen}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(159,179,200,0.14)_0%,transparent_42%)] opacity-70 transition-opacity duration-700 group-hover/device:opacity-40 motion-reduce:transition-none"
          />
        </div>
      </div>
      {/* Base */}
      <div
        aria-hidden="true"
        className="relative -left-[2%] flex h-3.5 w-[104%] justify-center rounded-b-[16px] bg-[linear-gradient(180deg,#1D3550,#0E2238)] shadow-[0_24px_44px_-20px_rgba(14,34,56,0.8)] sm:h-4"
      >
        <span className="h-1 w-24 rounded-b-md bg-black/45" />
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-7 left-1/2 h-6 w-3/4 -translate-x-1/2 rounded-full bg-navy/25 blur-xl"
      />
    </div>
  );
};

export default DeviceMockup;
