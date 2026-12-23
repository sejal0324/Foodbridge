import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'brand' | 'violet';

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-wash-strong text-ink-soft ring-line',
  success: 'bg-emerald-400/10 text-emerald-tone ring-emerald-400/25',
  warning: 'bg-amber-400/10 text-amber-tone ring-amber-400/30',
  danger: 'bg-red-400/10 text-red-tone ring-red-400/30',
  info: 'bg-sky-400/10 text-sky-tone ring-sky-400/25',
  brand: 'bg-brand-500/15 text-brand-text ring-brand-400/30',
  violet: 'bg-violet-400/10 text-violet-tone ring-violet-400/25',
};

export interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  dot?: boolean;
  title?: string;
}

export function Badge({ tone = 'neutral', children, className, icon, dot, title }: BadgeProps) {
  return (
    <span title={title} className={cn('inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset', tones[tone], className)}>
      {dot ? <span className="size-1.5 rounded-full bg-current" aria-hidden="true" /> : null}
      {icon}
      {children}
    </span>
  );
}
