import type { InputHTMLAttributes, Ref, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { useFieldControl } from './field-context';

export const controlClasses =
  'w-full rounded-xl border border-line-strong bg-surface-raised px-3 text-sm text-ink placeholder:text-faint ' +
  'transition-colors hover:border-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30 ' +
  'disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-red-400/70 aria-[invalid=true]:focus:ring-red-400/30';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>;
}

export function Input({ className, ...props }: InputProps) {
  const a11y = useFieldControl(props);
  return <input {...props} {...a11y} className={cn(controlClasses, 'h-11', className)} />;
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  ref?: Ref<HTMLTextAreaElement>;
}

export function Textarea({ className, rows = 3, ...props }: TextareaProps) {
  const a11y = useFieldControl(props);
  return <textarea rows={rows} {...props} {...a11y} className={cn(controlClasses, 'py-2 leading-relaxed', className)} />;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  ref?: Ref<HTMLSelectElement>;
  options?: { value: string; label: string; disabled?: boolean }[];
  placeholder?: string;
}

export function Select({ className, options, placeholder, children, ...props }: SelectProps) {
  const a11y = useFieldControl(props);
  return (
    <select {...props} {...a11y} className={cn(controlClasses, 'fb-select h-11 appearance-none pr-9', className)}>
      {placeholder !== undefined ? (
        <option value="" disabled>
          {placeholder}
        </option>
      ) : null}
      {options?.map((o) => (
        <option key={o.value} value={o.value} disabled={o.disabled}>
          {o.label}
        </option>
      ))}
      {children}
    </select>
  );
}
