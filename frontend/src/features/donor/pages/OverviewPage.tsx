import { ArrowRight, HandHeart, Plus, QrCode, Truck } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { QueryState } from '@/components/feedback';
import { Badge, ButtonLink, Card, CardBody, CardHeader, Countdown, DistanceLabel, EmptyState, ErrorState, PageHeader, Skeleton, StatCard, StatusBadge } from '@/components/ui';
import { useDonorAnalytics } from '@/features/analytics/api';
import { UrgencyBadge } from '@/features/assistance/components/AssistanceRequestCard';
import { isOrganisationApproved, useCurrentUser } from '@/features/auth/auth-context';
import { useDonationRequests } from '@/features/donations/api';
import { useRecommendedAssistanceRequests } from '@/features/matching';
import { usePickups } from '@/features/pickups/api';
import { useRewardBalance } from '@/features/rewards/api';
import { formatNumber, formatQuantity, formatWindow } from '@/utils/format';

function greeting(): string {
  const hour = Number(new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', hourCycle: 'h23' }).format(new Date()));
  return hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
}

function SectionLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="inline-flex items-center gap-1 text-sm font-medium text-brand-text hover:underline">
      {children} <ArrowRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}

export default function OverviewPage() {
  const user = useCurrentUser();
  const approved = isOrganisationApproved(user);
  const analytics = useDonorAnalytics();
  const a = analytics.data;

  return (
    <>
      <PageHeader
        title={`${greeting()}, ${user.fullName.split(' ')[0] ?? user.fullName}`}
        description={user.organization ? `Here is what is happening at ${user.organization.name} today.` : undefined}
        actions={
          approved ? (
            <>
              <ButtonLink to="/donor/pickups/verify" variant="outline" leftIcon={<QrCode className="size-4" aria-hidden="true" />}>
                Verify pickup
              </ButtonLink>
              <ButtonLink to="/donor/donations/new" leftIcon={<Plus className="size-4" aria-hidden="true" />}>
                New donation
              </ButtonLink>
            </>
          ) : null
        }
      />

      <div className="space-y-10">
        <NextRequestPanel approved={approved} />
        <div className="grid grid-cols-3 gap-x-4 gap-y-6 sm:gap-x-8">
          <StatCard label="Meals redistributed" value={formatNumber(a?.totals.mealsRedistributed)} hint="Two-way verified handovers" loading={analytics.isPending} />
          <StatCard label="Open donations" value={formatNumber(a?.totals.openDonations)} hint={a ? `${formatNumber(a.totals.donations)} listed in total` : undefined} loading={analytics.isPending} />
          <RewardStat />
        </div>
        {analytics.isError ? <p className="text-sm text-amber-tone">Statistics are unavailable right now.</p> : null}
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <ActivePickupsCard />
          {approved ? <RecommendedRequestsCard /> : null}
        </div>
      </div>
    </>
  );
}

function RewardStat() {
  const balance = useRewardBalance();
  const b = balance.data;
  return (
    <StatCard
      label="Reward points"
      value={b ? formatNumber(b.balance) : '—'}
      hint={b?.nextRateUpgrade ? `${formatNumber(b.nextRateUpgrade.mealsNeeded)} meals until ${b.nextRateUpgrade.pointsPerMeal} points/meal` : balance.isError ? 'Unavailable' : undefined}
      loading={balance.isPending}
    />
  );
}

/** The one thing to do next: the oldest NGO request still waiting for an answer. */
function NextRequestPanel({ approved }: { approved: boolean }) {
  const query = useDonationRequests({ status: 'PENDING', pageSize: 5 });
  const [next] = query.data?.items ?? [];
  const waiting = query.data?.meta.total ?? 0;
  return (
    <section aria-label="Requests waiting for you" className="grid overflow-hidden rounded-3xl bg-sage md:grid-cols-[1fr_18rem]">
      <div className="flex min-h-56 flex-col items-start justify-center p-6 sm:p-10">
        {query.isPending ? (
          <Skeleton className="h-24 w-full max-w-md" />
        ) : query.isError ? (
          <ErrorState compact error={query.error} onRetry={() => void query.refetch()} />
        ) : next ? (
          <>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-medium text-brand-text">
              Requests waiting for you{waiting > 1 ? ` (${waiting})` : ''}
              <Countdown to={next.donation.pickupDeadline} />
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink">
              {next.ngo.name} wants {formatQuantity(next.requestedQuantity, next.donation.unit)}
            </h2>
            <p className="mt-2 text-ink-soft">
              {next.donation.foodName} · {formatNumber(next.ngo.beneficiariesCount)} people served
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to={`/donor/donations/${next.donation.id}`}>Review</ButtonLink>
              {waiting > 1 ? (
                <ButtonLink to="/donor/donations?status=open" variant="outline">
                  Donations
                </ButtonLink>
              ) : null}
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">No pending requests</h2>
            <p className="mt-2 max-w-md text-ink-soft">
              {approved ? 'When an NGO requests your food, approve or reject it here.' : 'You can list food once your organisation is verified.'}
            </p>
          </>
        )}
      </div>
      <div className="relative hidden md:block">
        <img src="/images/home-style-meal.webp" alt="" className="absolute inset-0 size-full object-cover" />
      </div>
    </section>
  );
}

function ActivePickupsCard() {
  const query = usePickups({ active: true });
  return (
    <Card>
      <CardHeader title="Active pickups" icon={<Truck className="size-4" aria-hidden="true" />} actions={<SectionLink to="/donor/pickups">All pickups</SectionLink>} />
      <CardBody>
        <QueryState query={query} empty={<EmptyState compact title="No pickups in progress" description="Assigned NGO representatives appear here before they arrive." />}>
          {(rows) => (
            <ul className="divide-y divide-line">
              {rows.slice(0, 5).map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <Link to={`/donor/pickups/${p.id}`} className="text-sm font-medium text-ink hover:underline">
                      {p.donation.foodName}
                    </Link>
                    <p className="text-xs text-muted">
                      {formatQuantity(p.donation.quantity, p.donation.unit)} · {p.ngo.name} · {p.representative.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={p.status} />
                    {['ASSIGNED', 'EN_ROUTE', 'VERIFIED'].includes(p.status) ? (
                      <ButtonLink to={`/donor/pickups/${p.id}`} size="sm" variant="outline">
                        {p.status === 'VERIFIED' ? 'Confirm handover' : 'Verify'}
                      </ButtonLink>
                    ) : null}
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

function RecommendedRequestsCard() {
  const query = useRecommendedAssistanceRequests();
  return (
    <Card>
      <CardHeader title="NGOs you could help" description="Open requests matched to your usual food and hours" icon={<HandHeart className="size-4" aria-hidden="true" />} actions={<SectionLink to="/donor/assistance">All requests</SectionLink>} />
      <CardBody>
        <QueryState query={query} empty={<EmptyState compact title="No recommended requests right now" />}>
          {(items) => (
            <ul className="divide-y divide-line">
              {items.slice(0, 3).map((r) => (
                <li key={r.request.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link to={`/donor/assistance/${r.request.id}`} className="text-sm font-medium text-ink hover:underline">
                        {r.request.ngoName} needs {formatQuantity(r.request.quantityRemaining, r.request.unit)}
                      </Link>
                      <UrgencyBadge urgency={r.request.urgency} />
                    </div>
                    <p className="text-xs text-muted">
                      {r.request.categoryName} · {formatWindow(r.request.neededFrom, r.request.neededUntil)}
                    </p>
                    <DistanceLabel km={r.distanceKm} source={r.distanceSource} className="text-xs" />
                  </div>
                  {r.score !== null ? <Badge tone="info">match {Math.round(r.score)}</Badge> : null}
                </li>
              ))}
            </ul>
          )}
        </QueryState>
      </CardBody>
    </Card>
  );
}
