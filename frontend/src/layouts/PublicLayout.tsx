import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, Outlet } from 'react-router';
import { Button, ButtonLink, ThemeToggle } from '@/components/ui';
import { homePathFor, useAuth } from '@/features/auth/auth-context';
import { Logo } from './Logo';

const NAV = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#ai', label: 'AI capabilities' },
  { href: '/#donors', label: 'For donors' },
  { href: '/#ngos', label: 'For NGOs' },
  { href: '/#impact', label: 'Impact' },
];

/** Marketing pages: top navigation and footer. */
export function PublicLayout() {
  const { status, user } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-50 rounded-md bg-brand-600 px-3 py-2 text-sm text-on-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <header className="sticky top-0 z-30 bg-sage/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <Link key={n.href} to={n.href} className="rounded-md px-3 py-2 text-sm text-ink-soft hover:bg-wash hover:text-ink">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            {status === 'authenticated' && user ? (
              <ButtonLink to={homePathFor(user)} size="sm">
                Open dashboard
              </ButtonLink>
            ) : (
              <>
                <ButtonLink to="/login" variant="ghost" size="sm">
                  Sign in
                </ButtonLink>
                <ButtonLink to="/register" size="sm">
                  Get started
                </ButtonLink>
              </>
            )}
          </div>
          <div className="flex items-center md:hidden">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </Button>
          </div>
        </div>
        {open ? (
          <div id="mobile-nav" className="border-t border-line px-4 py-3 md:hidden">
            <nav aria-label="Primary mobile" className="flex flex-col">
              {NAV.map((n) => (
                <Link key={n.href} to={n.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm text-ink-soft hover:bg-wash">
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 flex gap-2">
              {status === 'authenticated' && user ? (
                <ButtonLink to={homePathFor(user)} size="sm" className="flex-1">
                  Open dashboard
                </ButtonLink>
              ) : (
                <>
                  <ButtonLink to="/login" variant="outline" size="sm" className="flex-1">
                    Sign in
                  </ButtonLink>
                  <ButtonLink to="/register" size="sm" className="flex-1">
                    Get started
                  </ButtonLink>
                </>
              )}
            </div>
          </div>
        ) : null}
      </header>
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted">Predict. Match. Redistribute. FoodBridge AI connects food businesses across India with verified NGOs so surplus food reaches people instead of bins.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Platform</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link to="/#how-it-works" className="hover:text-ink">
                How it works
              </Link>
            </li>
            <li>
              <Link to="/#ai" className="hover:text-ink">
                AI capabilities
              </Link>
            </li>
            <li>
              <Link to="/#impact" className="hover:text-ink">
                Impact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Get started</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link to="/register?type=DONOR" className="hover:text-ink">
                Register as a donor
              </Link>
            </li>
            <li>
              <Link to="/register?type=NGO" className="hover:text-ink">
                Register an NGO
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-ink">
                Sign in
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-faint sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} FoodBridge AI. Donors remain responsible for the food they donate; FoodBridge does not certify food safety.</p>
          <p className="flex shrink-0 gap-4">
            <Link to="/privacy" className="hover:text-ink">
              Privacy policy
            </Link>
            <Link to="/terms" className="hover:text-ink">
              Terms and conditions
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
