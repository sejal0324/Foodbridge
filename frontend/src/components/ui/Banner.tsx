import { AlertTriangle, CheckCircle2, Database, Info, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type BannerTone = 'info' | 'warning' | 'danger' | 'success' | 'demo';

const styles: Record<BannerTone, { box: string; icon: ReactNode }> = {
  info: { box: 'bg-sky-400/10 text-ink', icon: <Info className="size-5 text-sky-tone" aria-hidden="true" /> },
  warning: { box: 'bg-amber-400/10 text-ink', icon: <AlertTriangle className="size-5 text-amber-tone" aria-hidden="true" /> },
  danger: { box: 'bg-red-400/10 text-ink', icon: <XCircle className="size-5 text-red-tone" aria-hidden="true" /> },
  success: { box: 'bg-emerald-400/10 text-ink', icon: <CheckCircle2 className="size-5 text-emerald-tone" aria-hidden="true" /> },
  demo: { box: 'bg-violet-400/10 text-ink', icon: <Database className="size-5 text-violet-tone" aria-hidden="true" /> },
};

export interface BannerProps {
  tone?: BannerTone;
  title?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  className?: string;
  icon?: ReactNode;
  /** Use role="alert" for errors the user must notice immediately. */
  live?: boolean;
}

/** Inline message block: info, warning, danger, success, or a "demo data" notice. */
export function Banner({ tone = 'info', title, children, actions, className, icon, live }: BannerProps) {
  const s = styles[tone];
  return (
    <div role={live ? (tone === 'danger' ? 'alert' : 'status') : undefined} className={cn('flex gap-3 rounded-xl px-4 py-3 text-sm', s.box, className)}>
      <div className="mt-0.5 shrink-0">{icon ?? s.icon}</div>
      <div className="min-w-0 flex-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        {children ? <div className={cn('leading-relaxed opacity-90', title ? 'mt-0.5' : undefined)}>{children}</div> : null}
        {actions ? <div className="mt-3 flex flex-wrap gap-2">{actions}</div> : null}
      </div>
    </div>
  );
}
