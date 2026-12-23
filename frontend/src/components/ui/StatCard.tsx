import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Skeleton } from './States';

export interface StatCardProps {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  loading?: boolean;
  className?: string;
}

/** One key figure: a large number over its label, without a box around it. */
export function StatCard({ label, value, hint, loading, className }: StatCardProps) {
  return (
    <div className={cn('flex min-w-0 flex-col py-1', className)}>
      <p className="order-2 mt-1.5 text-[13px] leading-tight font-medium text-ink-soft sm:text-sm">{label}</p>
      {loading ? <Skeleton className="h-10 w-24" /> : <p className="order-1 text-3xl leading-none sm:text-4xl font-semibold tracking-tight text-ink">{value}</p>}
      {hint ? <p className="order-3 mt-0.5 hidden text-sm text-muted sm:block">{hint}</p> : null}
    </div>
  );
}
