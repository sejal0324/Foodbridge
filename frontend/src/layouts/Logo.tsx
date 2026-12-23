import { Link } from 'react-router';
import { cn } from '@/utils/cn';

export function Logo({ to = '/', compact, className }: { to?: string; compact?: boolean; className?: string }) {
  return (
    <Link to={to} className={cn('inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-brand-400', className)} aria-label="FoodBridge AI home">
      <svg viewBox="0 0 34 34" className="size-8 shrink-0" aria-hidden="true">
        <rect width="34" height="34" rx="10" className="fill-brand-600" />
        <path d="M6 22c3-9 19-9 22 0M12 16.4V22M17 15V22M22 16.4V22" className="stroke-on-brand" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
      {compact ? null : <span className="text-lg font-semibold tracking-tight text-ink">FoodBridge <span className="text-brand-text">AI</span></span>}
    </Link>
  );
}
