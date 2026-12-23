import { ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import { Outlet } from 'react-router';
import { ThemeToggle } from '@/components/ui';
import { Logo } from './Logo';

/** Sign-in, registration and password pages: the form beside one photo. */
export function AuthLayout() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,42%)]">
      <div className="flex min-w-0 flex-col">
        <header className="flex h-20 items-center justify-between px-4 sm:px-8">
          <Logo />
          <ThemeToggle />
        </header>
        <main id="main" className="flex flex-1 items-start justify-center px-4 py-8 sm:items-center sm:px-8">
          <Outlet />
        </main>
        <footer className="flex items-center justify-center gap-2 px-4 py-6 text-center text-xs text-faint">
          <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
          Your session is kept in a secure, http-only cookie. Never share your password.
        </footer>
      </div>
      <aside className="sticky top-0 isolate hidden h-dvh items-end overflow-hidden bg-scrim lg:flex">
        <img src="/images/smiling-students.webp" alt="A group of children smiling and waving" className="absolute inset-0 -z-20 size-full object-cover object-[62%_center]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#0c1f16]/90 via-[#0c1f16]/25 to-transparent" aria-hidden="true" />
        <p className="max-w-md p-12 text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-white">Turn Surplus Food Into Someone&apos;s Next Meal.</p>
      </aside>
    </div>
  );
}

export function AuthCard({ title, description, children, wide }: { title: string; description?: ReactNode; children: ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? 'w-full max-w-2xl' : 'w-full max-w-md'}>
      <h1 className="text-3xl font-semibold tracking-tight text-ink">{title}</h1>
      {description ? <p className="mt-2 text-muted">{description}</p> : null}
      <div className="mt-8">{children}</div>
    </div>
  );
}
