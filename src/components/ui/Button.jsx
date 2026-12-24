import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Brand button. Primary = vivid-teal → navy gradient with shine sweep,
 * lift and glow; secondary = glass; ghost = quiet. Works as a router
 * Link (`to`), external anchor (`href`) or native button, forwarding
 * all extra props (onClick etc.) in every mode.
 */
export const Button = ({
  variant = 'primary',
  size = 'md',
  to,
  href,
  icon = true,
  type = 'button',
  children,
  className,
  ...props
}) => {
  const sizeClasses = {
    sm: 'min-h-[40px] px-4 py-2 text-xs font-semibold tracking-wide',
    md: 'min-h-[48px] px-6 py-3 text-sm font-semibold tracking-wide',
    lg: 'min-h-[56px] px-8 py-4 text-base font-bold tracking-wide',
  };

  const variantClasses = {
    primary:
      'bg-brand-grad text-white shadow-brand-glow hover:bg-brand-grad-hover hover:shadow-brand-glow-lg hover:-translate-y-0.5',
    secondary:
      'border border-navy/15 bg-white/85 text-navy-deep shadow-card backdrop-blur-sm hover:-translate-y-0.5 hover:border-teal/50 hover:bg-white hover:text-teal-deep hover:shadow-lift',
    glass:
      'border border-white/20 bg-white/[0.06] text-white backdrop-blur-md hover:-translate-y-0.5 hover:border-teal-vivid/60 hover:bg-white/10 hover:text-teal-vivid',
    ghost:
      'bg-transparent text-navy-deep hover:bg-cloud hover:text-teal-deep',
    light:
      'bg-white text-navy-deep shadow-lift hover:-translate-y-0.5 hover:bg-ivory',
    dark:
      'bg-dark-grad text-white shadow-lift hover:-translate-y-0.5 hover:shadow-brand-glow-lg',
  };

  const baseClasses = cn(
    'group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-body',
    'transition-all duration-300 ease-brand active:scale-[0.97]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-vivid focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-55',
    sizeClasses[size] || sizeClasses.md,
    variantClasses[variant] || variantClasses.primary,
    className
  );

  const content = (
    <>
      {variant === 'primary' && (
        <span
          className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-brand group-hover:translate-x-[120%]"
          aria-hidden="true"
        />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && (
          <ArrowUpRight
            className="h-4 w-4 shrink-0 transition-transform duration-300 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        )}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={baseClasses} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={baseClasses} {...props}>
      {content}
    </button>
  );
};

export default Button;
