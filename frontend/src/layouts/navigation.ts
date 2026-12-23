import {
  Award,
  BarChart3,
  Bot,
  HandHeart,
  LayoutDashboard,
  Truck,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import type { Role } from '@/types';
// NGO area (aliased so they never clash with other areas' icon imports).
import {
  Store as NgoMarketplaceIcon,
} from 'lucide-react';
import { isNgoOwner, isRepresentativeOnly } from '@/features/ngo/access';
import type { Me } from '@/types';

/**
 * Sidebar navigation per role. The NGO and admin areas add their entries to
 * their own arrays below (paths must live under /ngo/* and /admin/*).
 *
 * - `end`: exact match for the active state (use for the area's index route).
 * - `requiresApproval`: shown but marked as locked while the organisation is not APPROVED.
 */
export interface NavTab {
  label: string;
  to: string;
  requiresApproval?: boolean;
}

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
  requiresApproval?: boolean;
  /** Related pages behind this one entry, shown as a tab bar at the top of each of them. */
  tabs?: NavTab[];
  /** Optional: show the entry only to some users of the role (e.g. NGO owners vs representatives). */
  visible?: (user: Me) => boolean;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export const DONOR_NAV: NavSection[] = [
  {
    items: [
      { label: 'Overview', to: '/donor', icon: LayoutDashboard, end: true },
      { label: 'Donations', to: '/donor/donations', icon: UtensilsCrossed },
      { label: 'NGO requests', to: '/donor/assistance', icon: HandHeart, requiresApproval: true },
      { label: 'Pickups', to: '/donor/pickups', icon: Truck },
      {
        label: 'Insights',
        to: '/donor/analytics',
        icon: BarChart3,
        tabs: [
          { label: 'Analytics', to: '/donor/analytics' },
          { label: 'Forecast & records', to: '/donor/forecast' },
          { label: 'Rewards', to: '/donor/rewards' },
        ],
      },
      { label: 'AI assistant', to: '/donor/assistant', icon: Bot },
    ],
  },
];

/**
 * NGO area. Owners (organisation accounts) see everything; representative-only
 * accounts see their pickups, notifications, the assistant and their account.
 */
const ngoOwner = (user: Me) => isNgoOwner(user);
const ngoRepresentativeOnly = (user: Me) => isRepresentativeOnly(user);
export const NGO_NAV: NavSection[] = [
  {
    items: [
      { label: 'Overview', to: '/ngo', icon: LayoutDashboard, end: true },
      { label: 'Marketplace', to: '/ngo/marketplace', icon: NgoMarketplaceIcon, requiresApproval: true, visible: ngoOwner },
      {
        label: 'Requests',
        to: '/ngo/assistance',
        icon: HandHeart,
        requiresApproval: true,
        visible: ngoOwner,
        tabs: [
          { label: 'Assistance requests', to: '/ngo/assistance' },
          { label: 'My requests', to: '/ngo/requests' },
        ],
      },
      {
        // Pickups stay open while verification is pending; the other tabs explain what is locked.
        label: 'Collections',
        to: '/ngo/pickups',
        icon: Truck,
        visible: ngoOwner,
        tabs: [
          { label: 'Pickups', to: '/ngo/pickups' },
          { label: 'Collections', to: '/ngo/collections', requiresApproval: true },
          { label: 'Route planning', to: '/ngo/planning', requiresApproval: true },
          { label: 'Representatives', to: '/ngo/representatives', requiresApproval: true },
        ],
      },
      { label: 'My pickups', to: '/ngo/pickups', icon: Truck, visible: ngoRepresentativeOnly },
      {
        label: 'Insights',
        to: '/ngo/analytics',
        icon: BarChart3,
        visible: ngoOwner,
        tabs: [
          { label: 'Analytics', to: '/ngo/analytics' },
          { label: 'Billing', to: '/ngo/billing' },
        ],
      },
      { label: 'AI assistant', to: '/ngo/assistant', icon: Bot },
    ],
  },
];

/** Sections with the entries this user may see (sections left empty are dropped). */
export function visibleNavSections(sections: NavSection[], user: Me): NavSection[] {
  return sections
    .map((section) => ({ ...section, items: section.items.filter((item) => !item.visible || item.visible(user)) }))
    .filter((section) => section.items.length > 0);
}

// Admin area icons (aliased so they never clash with other areas' icon imports).
import {
  ShieldCheck as AdminVerificationsIcon,
  SlidersHorizontal as AdminSettingsIcon,
} from 'lucide-react';

/** Admin area (/admin/*, role ADMIN). */
export const ADMIN_NAV: NavSection[] = [
  {
    items: [
      { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
      {
        label: 'Verifications',
        to: '/admin/verifications',
        icon: AdminVerificationsIcon,
        tabs: [
          { label: 'Verifications', to: '/admin/verifications' },
          { label: 'Users', to: '/admin/users' },
        ],
      },
      {
        label: 'Donations',
        to: '/admin/donations',
        icon: UtensilsCrossed,
        tabs: [
          { label: 'Donations', to: '/admin/donations' },
          { label: 'Assistance requests', to: '/admin/assistance' },
        ],
      },
      {
        label: 'Pickups',
        to: '/admin/pickups',
        icon: Truck,
        tabs: [
          { label: 'Pickups & verification', to: '/admin/pickups' },
          { label: 'Disputes', to: '/admin/disputes' },
        ],
      },
      {
        label: 'Rewards & billing',
        to: '/admin/rewards',
        icon: Award,
        tabs: [
          { label: 'Rewards', to: '/admin/rewards' },
          { label: 'Billing', to: '/admin/billing' },
        ],
      },
      {
        label: 'Platform',
        to: '/admin/ai',
        icon: AdminSettingsIcon,
        tabs: [
          { label: 'AI performance', to: '/admin/ai' },
          { label: 'Settings', to: '/admin/settings' },
          { label: 'Audit log', to: '/admin/audit' },
          { label: 'System health', to: '/admin/system' },
        ],
      },
      { label: 'AI assistant', to: '/admin/assistant', icon: Bot },
    ],
  },
];

/** True when `pathname` belongs to this entry (its own page, a sub-page, or one of its tabs). */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  const within = (to: string) => pathname === to || pathname.startsWith(`${to}/`);
  if (item.end) return pathname === item.to;
  return within(item.to) || (item.tabs ?? []).some((t) => within(t.to));
}

/** The tab bar for a page, or nothing on detail pages and pages without siblings. */
export function navTabsFor(sections: NavSection[], pathname: string): { label: string; tabs: NavTab[] } | undefined {
  const item = sections.flatMap((s) => s.items).find((i) => i.tabs?.some((t) => t.to === pathname));
  return item?.tabs ? { label: item.label, tabs: item.tabs } : undefined;
}

export const NAVIGATION: Record<Role, NavSection[]> = {
  DONOR: DONOR_NAV,
  NGO: NGO_NAV,
  ADMIN: ADMIN_NAV,
};

/** Role-specific analytics endpoint; its `dataLabel` drives the "Demo data" pill in the top bar. */
export const ROLE_ANALYTICS_ENDPOINT: Record<Role, string> = {
  DONOR: '/analytics/donor',
  NGO: '/analytics/ngo',
  ADMIN: '/analytics/admin',
};

export const ROLE_LABEL: Record<Role, string> = { DONOR: 'Donor', NGO: 'NGO', ADMIN: 'Admin' };

/** `/donor` + `notifications` → `/donor/notifications`. */
export function rolePath(role: Role, sub = ''): string {
  const base = { DONOR: '/donor', NGO: '/ngo', ADMIN: '/admin' }[role];
  return sub ? `${base}/${sub.replace(/^\//, '')}` : base;
}
