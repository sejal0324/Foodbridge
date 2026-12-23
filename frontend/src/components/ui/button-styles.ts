import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors select-none ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 ' +
  'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand-600 text-on-brand hover:bg-brand-700 active:bg-brand-800',
  secondary: 'bg-wash-strong text-ink hover:bg-wash-strong active:bg-line-strong',
  outline: 'border border-line-strong bg-transparent text-ink hover:bg-wash hover:border-line-strong',
  ghost: 'bg-transparent text-ink-soft hover:bg-wash hover:text-ink',
  danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
  link: 'bg-transparent p-0 h-auto text-brand-text underline-offset-4 hover:underline',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base',
  icon: 'size-10',
  'icon-sm': 'size-8',
};

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', extra?: string): string {
  return cn(base, variants[variant], variant === 'link' ? 'text-sm' : sizes[size], extra);
}

