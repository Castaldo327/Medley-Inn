// ════════════════════════════════════════════════════════════════════════════
// BUTTON COMPONENT
// Wraps the .btn CSS classes with a typed React interface.
// Renders as <button> or <a> (via asChild pattern when href is passed).
// ════════════════════════════════════════════════════════════════════════════

import { forwardRef } from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'ghost';
export type ButtonSize    = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?:  ButtonVariant;
  size?:     ButtonSize;
  loading?:  boolean;
  icon?:     React.ReactNode;  // optional leading icon
  iconRight?: React.ReactNode; // optional trailing icon
  className?: string;
  children:  React.ReactNode;
}

// ─── As <button> ─────────────────────────────────────────────────────────────

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

// ─── As <a> / Next Link ──────────────────────────────────────────────────────

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
    external?: boolean;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:   'btn-primary',
  secondary: 'btn-secondary',
  gold:      'btn-gold',
  ghost:     'btn-ghost',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
};

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (props, ref) => {
    const {
      variant  = 'primary',
      size     = 'md',
      loading  = false,
      icon,
      iconRight,
      className,
      children,
      ...rest
    } = props;

    const classes = cn(
      'btn',
      variantClasses[variant],
      sizeClasses[size],
      loading && 'opacity-70 cursor-not-allowed',
      className
    );

    const content = (
      <>
        {loading ? (
          <Loader2 size={14} className="animate-spin" aria-hidden="true" />
        ) : icon ? (
          <span aria-hidden="true">{icon}</span>
        ) : null}
        <span>{children}</span>
        {!loading && iconRight && (
          <span aria-hidden="true">{iconRight}</span>
        )}
      </>
    );

    // Render as Next.js Link
    if ('href' in props && props.href !== undefined) {
      const { href, external, ...linkRest } = rest as ButtonAsLink & { href: string; external?: boolean };
      return (
        <Link
          href={href}
          className={classes}
          ref={ref as React.Ref<HTMLAnchorElement>}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          {...(linkRest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </Link>
      );
    }

    // Render as <button>
    const { onClick, type = 'button', disabled, ...buttonRest } = rest as ButtonAsButton;
    return (
      <button
        type={type}
        className={classes}
        disabled={disabled || loading}
        onClick={onClick}
        ref={ref as React.Ref<HTMLButtonElement>}
        aria-busy={loading}
        {...buttonRest}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;