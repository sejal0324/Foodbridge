import { HandHeart, Navigation, Plus, QrCode, Store, Truck } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { QueryState } from '@/components/feedback';
import { Badge, Banner, ButtonLink, Card, CardBody, CardHeader, Countdown, DistanceLabel, EmptyState, ErrorState, PageHeader, Skeleton, StatCard, StatusBadge } from '@/components/ui';
import { useAssistanceRequests } from '@/features/assistance/api';
import { UrgencyBadge } from '@/features/assistance/components/AssistanceRequestCard';
import { isOrganisationApproved, useCurrentUser } from '@/features/auth/auth-context';
import { useRecommendedDonations } from '@/features/matching';
import { usePickups } from '@/features/pickups/api';
import { formatNumber, formatQuantity } from '@/utils/format';
import { DIETARY_LABELS } from '@/utils/labels';
import { isActiveRepresentative, isNgoOwner, ngoNameOf } from '../access';
import { useNgoAnalytics } from '../api';
import { AssistanceProgress, SectionLink } from '../components/common';
import type { OwnerOnlyRedirectState } from '../guards';

function greeting(): string {
  const hour = Number(new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', hourCycle: 'h23' }).format(new Date()));
  return hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
}

export default function OverviewPage() {
  const user = useCurrentUser();
  const location = useLocation();
  const redirected = (location.state as OwnerOnlyRedirectState | null)?.ownerOnly === true;
  const owner = isNgoOwner(user);
  const firstName = user.fullName.split(' ')[0] ?? user.fullName;

  return (
    <>
      <PageHeader
        title={`${greeting()}, ${firstName}`}
        description={owner ? `Here is what is happening at ${ngoNameOf(user)} today.` : `You collect food on behalf of ${ngoNameOf(user)}.`}
        actions={
          owner && isOrganisationApproved(user) ? (
            <>
              <ButtonLink to="/ngo/marketplace" variant="outline" leftIcon={<Store className="size-4" aria-hidden="true" />}>
                Browse food
              </ButtonLink>
              <ButtonLink to="/ngo/assistance/new" leftIcon={<Plus className="size-4" aria-hidden="true" />}>
                Ask for food
              </ButtonLink>
            </>
          ) : null
        }
      />
      {redirected ? (
        <Banner tone="info" className="mb-6" live>
          That page is available to the NGO’s organisation account only. As a representative you can open your pickups, notifications, the assistant and your account.
        </Banner>
      ) : null}
      {owner ? <OwnerOverview /> : <RepresentativeOverview />}
    </>
  );
}

function OwnerOverview() {
  const user = useCurrentUser();
  const approved = isOrganisationApproved(user);
  const analytics = useNgoAnalytics();
  const a = analytics.data;
  return (
    <div className="space-y-10">
      {approved ? <TopMatchPanel /> : null}
      <div className="grid grid-cols-3 gap-x-4 gap-y-6 sm:gap-x-8">
        <StatCard label="Meals received" value={formatNumber(a?.totals.mealsReceived)} hint="Confirmed by both sides at handover" loading={analytics.isPending} />
        <StatCard label="People served" value={formatNumber(a?.totals.beneficiariesServed)} hint="Reported at delivery" loading={analytics.isPending} />
        <StatCard label="Active collections" value={formatNumber(a?.totals.activeCollections)} hint="Reserved, assigned or on the way" loading={analytics.isPending} />
      </div>
      {analytics.isError ? <p className="text-sm text-amber-tone">Statistics are unavailable right now.</p> : null}
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <ActivePickupsCard title="Active pickups" />
        <OpenAssistanceCard />
      </div>
    </div>
  );
}

function RepresentativeOverview() {
  const user = useCurrentUser();
  const active = isActiveRepresentative(user);
  return (
    <div className="space-y-6">
      {!active ? (
        <Banner tone="warning" title="Your representative authorisation is not active">
          {ngoNameOf(user)} has deactivated or not yet activated your account for collections, so pickup passes and location sharing are unavailable. Contact the NGO.
        </Banner>
      ) : null}
      <div>
        <div className="space-y-6">
          <ActivePickupsCard title="Your active pickups" />
          <Card>
            <CardHeader title="At the pickup" as="h3" icon={<QrCode className="size-4" aria-hidden="true" />} />
            <CardBody>
              <ol className="list-decimal space-y-2 pl-5 text-sm text-ink-soft">
                <li>Open the pickup and generate your QR pass shortly before you arrive (it expires after a short time).</li>
                <li>The donor scans the pass, then you show the photo ID you registered; the donor checks it against the last 4 characters on file.</li>
                <li>Count the food together and confirm the quantity you received in the app.</li>
              </ol>
              <p className="mt-3 flex items-start gap-2 text-xs text-muted">
                <Navigation className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                Location sharing is optional, needs your consent, and works only while the pickup page is open. Arriving at the location never completes a handover.
              </p>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

/** The best open donation for this NGO right now. */
function TopMatchPanel() {
  const query = useRecommendedDonations();
  const top = query.data?.[0];
  return (
    <section aria-label="Recommended for you" className="grid overflow-hidden rounded-3xl bg-sage md:grid-cols-[1fr_18rem]">
      <div className="flex min-h-56 flex-col items-start justify-center p-6 sm:p-10">
        {query.isPending ? (
          <Skeleton className="h-24 w-full max-w-md" />
        ) : query.isError ? (
          <ErrorState compact error={query.error} onRetry={() => void query.refetch()} />
        ) : top ? (
          <>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-medium text-brand-text">
              Recommended for you
              <Countdown to={top.donation.pickupDeadline} />
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink">
              {top.donation.foodName}, {formatQuantity(top.donation.availableQuantity, top.donation.unit)}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 text-ink-soft">
              {top.donation.donorName} · {DIETARY_LABELS[top.donation.dietaryType]}
              <DistanceLabel km={top.distanceKm} source={top.distanceSource} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to={`/ngo/marketplace/${top.donation.id}`}>Request food</ButtonLink>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">No recommendations right now</h2>
            <p className="mt-2 max-w-md text-ink-soft">When a donor near you lists food that fits your profile, it appears here.</p>
          </>
        )}
      </div>
      <div className="relative hidden md:block">
        <img src="/images/thali.webp" alt="" className="absolute inset-0 size-full object-cover object-[75%_center]" />
      </div>
    </section>
  );
}

function OpenAssistanceCard() {
  const query = useAssistanceRequests({ page: 1, pageSize: 5, status: 'OPEN,PARTIALLY_FULFILLED' });
  return (
    <Card>
      <CardHeader title="Your open requests" description="Food you asked donors for" icon={<HandHeart className="size-4" aria-hidden="true" />} actions={<SectionLink to="/ngo/assistance">All requests</SectionLink>} />
      <CardBody>
        <QueryState
          query={query}
          isEmpty={(d) => d.items.length === 0}
          empty={
            <EmptyState
              compact
              title="No open requests"
              description="Ask nearby donors for the food you need; matching donors are notified."
              action={
                <ButtonLink to="/ngo/assistance/new" size="sm">
                  Ask for food
                </ButtonLink>
              }
            />
          }
        >
          {(data) => (
            <ul className="divide-y divide-line">
              {data.items.map((r) => (
                <li key={r.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Link to={`/ngo/assistance/${r.id}`} className="text-sm font-medium text-ink hover:underline">
                      {formatQuantity(r.quantityRequired, r.unit)} · {r.category.name}
                    </Link>
                    <UrgencyBadge urgency={r.urgency} />
                    <StatusBadge status={r.status} />
                  </div>
                  <AssistanceProgress request={r} compact />
                </li>
              ))}
            </ul>
          )}
        </QueryState>
      </CardBody>
    </Card>
  );
}

function ActivePickupsCard({ title }: { title: string }) {
  const query = usePickups({ active: true });
  return (
    <Card>
      <CardHeader title={title} icon={<Truck className="size-4" aria-hidden="true" />} actions={<SectionLink to="/ngo/pickups">All pickups</SectionLink>} />
      <CardBody>
        <QueryState query={query} empty={<EmptyState compact title="No pickups in progress" description="Assigned collections appear here until the food is delivered." />}>
          {(rows) => (
            <ul className="divide-y divide-line">
              {rows.slice(0, 5).map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link to={`/ngo/pickups/${p.id}`} className="text-sm font-medium text-ink hover:underline">
                        {p.donation.foodName}
                      </Link>
                      {p.viewer === 'REPRESENTATIVE' ? <Badge tone="brand">You collect</Badge> : null}
                    </div>
                    <p className="text-xs text-muted">
                      {formatQuantity(p.donation.quantity, p.donation.unit)} · {p.donor.name} · {p.representative.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {['ASSIGNED', 'EN_ROUTE'].includes(p.status) ? <Countdown to={p.donation.pickupDeadline} /> : null}
                    <StatusBadge status={p.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </QueryState>
      </CardBody>
    </Card>
  );
}
