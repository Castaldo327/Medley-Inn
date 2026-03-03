// ════════════════════════════════════════════════════════════════════════════
// BADGE COMPONENT
// Small inline label — used for room categories, seasons, availability.
// ════════════════════════════════════════════════════════════════════════════

import { cn } from '@/lib/utils';

type BadgeVariant = 'sage' | 'gold' | 'bark' | 'stone' | 'cream';

interface BadgeProps {
  variant?:  BadgeVariant;
  className?: string;
  children:  React.ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  sage:  'badge-sage',
  gold:  'badge-gold',
  bark:  'badge-bark',
  stone: 'bg-[rgba(158,144,133,0.15)] text-[var(--color-stone)]',
  cream: 'bg-[var(--color-cream)] text-[var(--color-bark)]',
};

export default function Badge({ variant = 'sage', className, children }: BadgeProps) {
  return (
    <span className={cn('badge', variantClasses[variant], className)}>
      {children}
    </span>
  );
}