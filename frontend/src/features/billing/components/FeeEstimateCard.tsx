import { IndianRupee } from 'lucide-react';
import { Skeleton } from '@/components/ui';
import type { Unit } from '@/types';
import { cn } from '@/utils/cn';
import { formatINR, formatQuantity } from '@/utils/format';
import { useFeeEstimate } from '../api';

/**
 * NGO service-fee estimate (base, tax, total) with the backend's note. Shown
 * wherever an NGO commits to a quantity. Donors are never charged.
 */
export function FeeEstimateCard({ unit, quantity, className }: { unit: Unit; quantity: number; className?: string }) {
  const q = useFeeEstimate(unit, quantity);
  if (!Number.isInteger(quantity) || quantity <= 0) return null;
  return (
    <div className={cn('rounded-xl border border-line bg-wash p-4', className)}>
      <p className="flex items-center gap-2 text-sm font-medium text-ink">
        <IndianRupee className="size-4 text-brand-text" aria-hidden="true" /> Service fee estimate
      </p>
      {q.isPending ? (
        <Skeleton className="mt-3 h-12 w-full" />
      ) : q.isError ? (
        <p className="mt-2 text-sm text-amber-tone">The fee estimate is unavailable right now.</p>
      ) : (
        <>
          <dl className="mt-3 grid grid-cols-2 gap-y-1 text-sm">
            <dt className="text-muted">
              {formatQuantity(q.data.quantity, q.data.unit)} × {formatINR(q.data.unitAmount)}
            </dt>
            <dd className="text-right text-ink tabular-nums">{formatINR(q.data.baseAmount)}</dd>
            <dt className="text-muted">{q.data.tax.applied ? `${q.data.tax.name ?? 'Tax'} (${q.data.tax.ratePercent}%)` : 'Tax'}</dt>
            <dd className="text-right text-ink tabular-nums">{q.data.tax.applied ? formatINR(q.data.tax.amount) : 'Not applied'}</dd>
            <dt className="border-t border-line pt-1 font-medium text-ink">Estimated total</dt>
            <dd className="border-t border-line pt-1 text-right font-semibold text-ink tabular-nums">{formatINR(q.data.totalAmount)}</dd>
          </dl>
          <p className="mt-3 text-xs leading-relaxed text-muted">{q.data.note}</p>
        </>
      )}
    </div>
  );
}
