import { ArrowRight, ChevronDown, QrCode, Scale, TrendingUp, Truck, type LucideIcon } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Badge, Banner, ButtonLink, Skeleton, TabPanel, Tabs } from '@/components/ui';
import { usePublicImpact } from '@/features/analytics/api';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { formatDateTime, formatNumber } from '@/utils/format';

interface Point {
  title: string;
  body: string;
}

const STAGES: (Point & { icon: LucideIcon })[] = [
  { icon: TrendingUp, title: 'Predict', body: 'Estimate likely surplus from your own daily records.' },
  { icon: Scale, title: 'Match', body: 'Rank nearby NGOs with an explainable, weighted score.' },
  { icon: QrCode, title: 'Verify', body: 'QR pass, one-time code and an ID check at handover.' },
  { icon: Truck, title: 'Redistribute', body: 'Live tracking until the NGO confirms delivery.' },
];

const PROBLEMS: (Point & { image: { src: string; alt: string; position: string } })[] = [
  { title: "No shared picture", body: "Surplus appears late in the day and disappears into the bin before anyone hears about it. FoodBridge publishes it to matched NGOs within minutes.", image: { src: "/images/child-with-bowl.webp", alt: "A small child sitting with a metal bowl", position: "object-[50%_30%]" } },
  { title: "Trust at the handover", body: "Donors need to know who is collecting. Each pickup requires a single-use QR pass and a photo-ID check of the representative.", image: { src: "/images/elderly-man.webp", alt: "An elderly man sitting on the street beside a blue wall", position: "object-left" } },
  { title: "Logistics and timing", body: "Cooked food has a short window. Pickup deadlines, partial quantities and live tracking keep collections realistic and on time.", image: { src: "/images/children-waiting-to-eat.webp", alt: "Rows of children sitting with plates while food is served", position: "object-center" } },
];

const AI_FEATURES: Point[] = [
  { title: "Surplus forecasting", body: "Estimates a donor’s likely surplus per meal period from their own daily records, with an approximate range. The current model is trained on synthetic data and says so. A forecast is never a donation." },
  { title: "Explainable matching", body: "A weighted score across distance, quantity, capacity, dietary fit, urgency, timing and reliability, with a per-criterion breakdown and plain-language reasons. Distances are labelled as straight-line estimates unless road data is available." },
  { title: "Optimisation", body: "Suggests how to split a donation across several NGO requests, and plans multi-stop collection routes for NGOs. Suggestions are reviewed and confirmed by a person." },
  { title: "Assistant", body: "Ask about your donations, requests, forecasts or rewards. It answers only from your own data through permission-checked tools and cannot change anything without your confirmation." },
];

const DONOR_BENEFITS: Point[] = [
  { title: "Always free", body: "Listing food, matching and verified collection cost donors nothing. Donors are never charged." },
  { title: "Reward points", body: "10 points for every verified meal, 15 points per meal after 500 lifetime meals, and 10 points per verified packet or box order. Points come only from two-way verified handovers." },
  { title: "Impact certificates", body: "Download certificates for any period, backed by the verified ledger. Appear by name on the monthly leaderboard only if you opt in." },
];

const NGO_BENEFITS: Point[] = [
  { title: "₹5 per redistributed unit", body: "A transparent service fee of ₹5 per meal, packet or box, charged only for food collected through a two-way verified handover. Nothing is charged for cancelled, rejected, expired or unsuccessful collections." },
  { title: "Ask for what you need", body: "Post requirements by quantity, diet and urgency, accept partial offers from several donors, and see exactly what is still open." },
  { title: "Verified, tracked collections", body: "Representatives carry a single-use QR pass, live tracking shows progress (never stale data as live), and delivery confirmation closes the loop." },
];

const DONOR_STEPS: Point[] = [
  { title: 'List the food', body: 'Name, category, quantity in meals, packets or boxes, storage and a pickup deadline. The donor confirms the food is fit to donate.' },
  { title: 'Matched NGOs are notified', body: 'Eligible NGOs are ranked by distance, capacity, needs and reliability, with the reasons shown.' },
  { title: 'Approve requests, even partially', body: 'Split one donation across several NGOs. Quantities are reserved atomically, so nothing is promised twice.' },
  { title: 'Verified pickup', body: 'The representative shows a QR pass; the donor checks the photo ID before handing over.' },
  { title: 'Two-way confirmation', body: 'Both sides confirm the quantity. Matching numbers complete the handover; a mismatch is reviewed by FoodBridge.' },
  ];

const NGO_STEPS: Point[] = [
  { title: 'Post a requirement', body: 'Quantity, dietary needs, urgency, people served and the time window it is needed in.' },
  { title: 'Likely donors are found', body: 'Donors who are open, nearby and usually have matching surplus are invited to help.' },
  { title: 'Donors offer full or partial quantities', body: 'Several donors can each cover part of the need; the NGO accepts the offers that fit.' },
  { title: 'Donor confirms the food is ready', body: 'The actual quantity is confirmed and reserved before anyone travels.' },
  { title: 'Collection and delivery', body: 'The same verified pickup, live tracking and delivery confirmation as Workflow A.' },
  ];

function Section({ id, eyebrow, title, intro, children, className }: { id?: string; eyebrow?: string; title: string; intro?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`scroll-mt-20 py-12 sm:py-24 ${className ?? ''}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {eyebrow ? <p className="mb-3 font-medium text-brand-text">{eyebrow}</p> : null}
        <h2 id={id ? `${id}-title` : undefined} className="max-w-3xl text-3xl font-semibold tracking-tight text-balance text-ink sm:text-[2.75rem] sm:leading-[1.1]">
          {title}
        </h2>
        {intro ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p> : null}
        <div className="mt-8 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}

function Points({ items, className }: { items: Point[]; className: string }) {
  return (
    <ul className={className}>
      {items.map((p) => (
        <li key={p.title}>
          <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Three points side by side; on phones, a list where each one opens on tap. */
function Benefits({ items, name }: { items: Point[]; name: string }) {
  return (
    <>
      <Points items={items} className="hidden gap-10 md:grid md:grid-cols-3" />
      <Accordion items={items} name={name} className="md:hidden" />
    </>
  );
}

function Accordion({ items, name, className }: { items: Point[]; name: string; className?: string }) {
  return (
    <div className={`divide-y divide-line border-y border-line ${className ?? ''}`}>
      {items.map((f, i) => (
        <details key={f.title} name={name} open={i === 0} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {f.title}
            <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="mt-3 leading-relaxed text-muted">{f.body}</p>
        </details>
      ))}
    </div>
  );
}

function Steps({ steps }: { steps: Point[] }) {
  return (
    <ol className="flex flex-col gap-6">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sage text-sm font-semibold text-brand-text tabular-nums" aria-hidden="true">
            {i + 1}
          </span>
          <div className="pt-1">
            <p className="font-semibold text-ink">{s.title}</p>
            <p className="mt-1 leading-relaxed text-muted">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Both workflows, one at a time. */
function HowItWorks() {
  const [side, setSide] = useState<'donor' | 'ngo'>('donor');
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div className="min-w-0">
        <Tabs
          label="Choose a workflow"
          idPrefix="workflow"
          value={side}
          onChange={setSide}
          items={[
            { value: 'donor', label: 'Workflow A: A donor lists surplus food' },
            { value: 'ngo', label: 'Workflow B: An NGO posts what it needs' },
          ]}
        />
        <TabPanel value={side} idPrefix="workflow" className="mt-8">
          <Steps steps={side === 'donor' ? DONOR_STEPS : NGO_STEPS} />
        </TabPanel>
      </div>
      <img src="/images/handing-over-food.webp" alt="A volunteer hands food to people waiting in line" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover object-[70%_center] max-lg:aspect-[3/2]" />
    </div>
  );
}

function ImpactStats() {
  const impact = usePublicImpact();
  const stats = impact.data
    ? [
        { label: 'Meals redistributed', value: impact.data.mealsRedistributed },
        { label: 'Verified handovers', value: impact.data.verifiedHandovers },
        { label: 'People served', value: impact.data.beneficiariesServed },
        { label: 'Verified donors', value: impact.data.verifiedDonors },
        { label: 'Verified NGOs', value: impact.data.verifiedNgos },
      ]
    : [];
  if (impact.isError) return <Banner tone="warning">Live impact statistics are unavailable right now. Please check back shortly.</Banner>;
  return (
    <div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-5">
        {impact.isPending
          ? Array.from({ length: 5 }, (_, i) => (
              <div key={i}>
                <Skeleton className="h-12 w-20" />
                <Skeleton className="mt-3 h-4 w-28" />
              </div>
            ))
          : stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 mt-2 text-muted">{s.label}</dt>
                <dd className="text-5xl leading-none font-semibold tracking-tight text-ink">{formatNumber(s.value)}</dd>
              </div>
            ))}
      </dl>
      {impact.data ? (
        <p className="mt-10 text-sm text-faint">
          Counted only from two-way verified handovers. Updated {formatDateTime(impact.data.generatedAt)}.
          {impact.data.dataLabel !== 'REAL' ? (
            <Badge tone="violet" className="ml-2">
              Includes demo data
            </Badge>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}

export default function LandingPage() {
  useDocumentTitle('Turn surplus food into someone’s next meal');
  return (
    <>
      <section className="bg-sage">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8">
          <div>
            <p className="font-medium text-brand-text">Predict. Match. Redistribute.</p>
            <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-ink sm:text-6xl">Turn Surplus Food Into Someone&apos;s Next Meal.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              FoodBridge AI connects restaurants, hotels and caterers across India with verified NGOs. Donors list surplus food for free, NGOs post what they actually need, and every
              collection is verified from pickup to delivery.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/register?type=DONOR" size="lg" rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}>
                Donate surplus food
              </ButtonLink>
              <ButtonLink to="/register?type=NGO" size="lg" variant="outline">
                Register your NGO
              </ButtonLink>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">Free for donors, available across India. Every organisation is verified before it can list or collect food.</p>
          </div>
          <img src="/images/smiling-students.webp" alt="A group of children smiling and waving" fetchPriority="high" className="aspect-[4/3] w-full rounded-3xl object-cover lg:aspect-[1/1.02]" />
        </div>
      </section>

      <section aria-label="One collection, end to end" className="border-b border-line">
        <p className="mx-auto max-w-6xl px-4 pt-12 font-medium text-muted sm:px-6 lg:px-8">One collection, end to end</p>
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-7 px-4 pt-6 pb-10 sm:pb-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STAGES.map((s) => (
            <li key={s.title}>
              <s.icon className="size-6 text-brand-text" aria-hidden="true" />
              <p className="mt-3 text-lg font-semibold text-ink">{s.title}</p>
              <p className="mt-1 text-sm text-muted sm:text-base">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="problem-title" className="py-12 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative isolate flex min-h-[26rem] sm:min-h-[34rem] items-end overflow-hidden rounded-3xl bg-scrim">
            <img src="/images/children-together.webp" alt="Children sitting together on the floor, looking up" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#0c1f16]/95 via-[#0c1f16]/65 to-[#0c1f16]/45 sm:to-transparent" aria-hidden="true" />
            <div className="max-w-3xl p-6 text-white sm:p-12">
              <p className="mb-3 font-medium text-white/85">The problem</p>
              <h2 id="problem-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.08]">
                Good food is thrown away while shelters run short
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/90">
                Food businesses across India often end the day with safe, cooked food they cannot sell. Nearby NGOs need exactly that food, but coordination fails: nobody knows what
                is available, when it can be collected, or whether the person at the door is really from the NGO.
              </p>
            </div>
          </div>
          <ul className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:mt-12 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
            {PROBLEMS.map((p) => (
              <li key={p.title} className="w-[78%] shrink-0 snap-start md:w-auto">
                <img src={p.image.src} alt={p.image.alt} loading="lazy" className={`aspect-[4/3] w-full rounded-2xl object-cover ${p.image.position}`} />
                <h3 className="mt-5 text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="how-it-works" eyebrow="How it works" title="Two ways food finds the right place" className="bg-wash">
        <HowItWorks />
      </Section>

      <section id="ai" aria-labelledby="ai-title" className="scroll-mt-20 py-12 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <p className="mb-3 font-medium text-brand-text">AI capabilities</p>
            <h2 id="ai-title" className="text-3xl font-semibold tracking-tight text-balance text-ink sm:text-[2.75rem] sm:leading-[1.1]">
              AI that explains itself, and knows its limits
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              AI on FoodBridge recommends; people decide. Every score shows its reasons, every estimate is labelled as an estimate, and core features keep working when the AI service
              is offline.
            </p>
          </div>
          <Accordion items={AI_FEATURES} name="ai-features" />
        </div>
      </section>

      <Section id="donors" eyebrow="For donors" title="Free for donors, with recognition that adds up" className="bg-wash">
        <Benefits items={DONOR_BENEFITS} name="donor-benefits" />
      </Section>

      <Section id="ngos" eyebrow="For NGOs" title="Food you can plan around, with a fee you can predict">
        <Benefits items={NGO_BENEFITS} name="ngo-benefits" />
      </Section>

      <Section id="impact" eyebrow="Impact" title="Measured from verified handovers only" className="border-t border-line">
        <ImpactStats />
      </Section>

      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl bg-sage lg:grid-cols-[1.2fr_0.8fr]">
            <div className="p-8 sm:p-12">
              <h2 className="text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">Ready to redistribute your surplus?</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
                Register in minutes, wherever you are in India. Once FoodBridge verifies your organisation, you can list food or post requirements, and every verified meal earns
                recognition.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/register?type=DONOR" size="lg">
                  I have surplus food
                </ButtonLink>
                <ButtonLink to="/register?type=NGO" size="lg" variant="outline">
                  We collect food for people in need
                </ButtonLink>
              </div>
            </div>
            <div className="relative h-64 lg:h-auto">
              <img src="/images/home-style-meal.webp" alt="Bowls of curry and rice" loading="lazy" className="absolute inset-0 size-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
