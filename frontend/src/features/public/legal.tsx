import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const UPDATED = '23 December 2026';
const EMAIL = 'sejaldharamthok24@gmail.com';

function Summary({ children }: { children: ReactNode }) {
  return (
    <section className="mt-8 rounded-card bg-sage p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-ink">In short</h2>
      {children}
    </section>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group border-b border-line">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
        <h2 className="font-semibold text-ink">{title}</h2>
        <ChevronDown aria-hidden className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}

function LegalPage({ title, other, children }: { title: string; other: ReactNode; children: ReactNode }) {
  useDocumentTitle(title);
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-ink-soft sm:px-6 sm:py-14 [&_a]:font-medium [&_a]:text-brand-text [&_a]:underline [&_li]:mt-2 [&_li]:leading-relaxed [&_p]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:pl-5 [&_ul+p]:mt-3">
      <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]">{title}</h1>
      <p className="mt-3 text-sm text-muted">Last updated {UPDATED}</p>
      {children}
      <p className="mt-8">
        FoodBridge AI is run by Sejal Dharamthok, an individual based in Pune, India. For privacy questions, complaints or help, write to{' '}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. {other}
      </p>
    </article>
  );
}

export function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" other={<>See also our <Link to="/terms">terms and conditions</Link>.</>}>
      <Summary>
        <ul>
          <li>We collect only what is needed to move surplus food safely.</li>
          <li>We never sell your data, show adverts or track you.</li>
          <li>Live location is shared only during a pickup, and only if the representative agrees.</li>
          <li>Ask us to delete your account and we remove your personal data within 30 days.</li>
        </ul>
      </Summary>
      <Section title="What we collect">
        <ul>
          <li><strong>Account:</strong> name, email, password and phone number (optional).</li>
          <li><strong>Organisation:</strong> name, address, map location, licence or registration number, and documents you upload for verification.</li>
          <li><strong>NGO representatives:</strong> contact details, photo, type of photo ID and its last four digits. Never the full number.</li>
          <li><strong>Activity:</strong> donations, requests, pickups, invoices, rewards and questions you ask the AI assistant.</li>
          <li><strong>Location:</strong> a representative’s position during a pickup, with their consent and only while the app is open.</li>
          <li><strong>Security:</strong> IP address, browser type, sign-in times and a record of important actions.</li>
        </ul>
      </Section>
      <Section title="How we use it">
        <p>To run your account, verify organisations, match food with nearby NGOs, confirm pickups, calculate fees and rewards, forecast surplus, resolve disputes and prevent misuse. We use it with your consent, or where the law requires or allows it. Matches and forecasts are suggestions; a person always decides.</p>
      </Section>
      <Section title="Who can see it">
        <ul>
          <li><strong>Donors and NGOs</strong> see what they need for a collection. The donor sees the representative’s name, photo and last four ID digits to check them at the door.</li>
          <li><strong>FoodBridge administrators</strong> see records to verify organisations and resolve problems.</li>
          <li><strong>Service providers:</strong> our hosting company stores the data, possibly outside India. OpenStreetMap receives address searches, and your IP address when a map loads.</li>
          <li><strong>Authorities,</strong> when the law requires it.</li>
          <li><strong>The public</strong> sees total figures only. Donor names appear on the leaderboard only if they choose to.</li>
        </ul>
      </Section>
      <Section title="How long we keep it">
        <ul>
          <li>Live location points: 30 days.</li>
          <li>Ended sign-in sessions: 30 days.</li>
          <li>AI assistant conversations: 90 days.</li>
          <li>Everything else: while your account is open, then up to 30 days after you ask us to delete it.</li>
        </ul>
        <p>We may keep handover, fee, dispute and security records longer where the law or an open dispute requires it.</p>
      </Section>
      <Section title="Security and cookies">
        <p>Connections are encrypted and passwords are stored in a form we cannot read. No service is completely secure, so if a breach affects you, we will tell you and the authorities as the law requires. We use one essential cookie to keep you signed in, and your browser remembers light or dark mode.</p>
      </Section>
      <Section title="Your rights">
        <p>You can ask to see, correct or delete your data, withdraw your consent, name someone to act for you, or raise a complaint. Write to us from your account’s email address. If our answer does not satisfy you, you may complain to the Data Protection Board of India where the law allows. FoodBridge is for adults only; tell us if a child has signed up and we will remove the account.</p>
      </Section>
    </LegalPage>
  );
}

export function TermsPage() {
  return (
    <LegalPage title="Terms and conditions" other={<>By creating an account you accept these terms and our <Link to="/privacy">privacy policy</Link>.</>}>
      <Summary>
        <ul>
          <li>FoodBridge connects food donors with verified NGOs. We never handle the food ourselves.</li>
          <li>You must be 18 or older, and your organisation must be approved first.</li>
          <li>Whoever holds an account is responsible for the safety of the food they give, collect or serve.</li>
          <li>Donors never pay. NGOs pay ₹5 per meal, packet or box, only after both sides confirm the handover.</li>
        </ul>
      </Summary>
      <Section title="Your account">
        <p>Give true details, keep your password private and act only for an organisation you are allowed to represent. You are responsible for what happens through your account. We may ask for documents, and approval is not a guarantee of any organisation or its food.</p>
      </Section>
      <Section title="If you donate food">
        <ul>
          <li>Offer only food that is safe to eat, and describe its quantity, type, preparation time and known allergens honestly.</li>
          <li>Store it properly until pickup.</li>
          <li>Check the representative’s pickup pass and photo ID.</li>
          <li>Hold the licences you need and follow food safety law, including FSSAI rules.</li>
        </ul>
      </Section>
      <Section title="If you collect food">
        <ul>
          <li>Request only what you can collect and serve in time.</li>
          <li>Send an authorised representative with a valid pass and photo ID.</li>
          <li>Inspect the food and refuse anything that looks unsafe.</li>
          <li>Serve it hygienically and free of charge. Never resell it.</li>
        </ul>
      </Section>
      <Section title="Food safety">
        <p>FoodBridge does not inspect, test or certify food. We guide both sides through the pickup, but the decision to give, accept or serve food is yours. If food may be unsafe, stop using it, tell the other organisation and write to us. In a medical emergency, contact emergency services first.</p>
      </Section>
      <Section title="Handover, fees and rewards">
        <ul>
          <li>A handover is complete when both sides confirm the same quantity. If they differ, an administrator reviews it.</li>
          <li>The NGO fee is ₹5 per confirmed meal, packet or box, unless the app shows a different rate. Any tax appears on the invoice.</li>
          <li>Cancelled, rejected, expired or failed collections cost nothing.</li>
          <li>Reward points and certificates have no cash value and are not tax receipts.</li>
        </ul>
      </Section>
      <Section title="What is not allowed">
        <p>False listings, fake identities, misuse of other people’s data, harassment, attempts to break into or disrupt FoodBridge, and anything unlawful. We may suspend accounts that do this or put people at risk. You can ask us to close your account at any time; fees already due remain payable.</p>
      </Section>
      <Section title="Our responsibility">
        <p>FoodBridge is provided as it is and may sometimes be unavailable. Matches, forecasts, distances and AI answers are estimates. Listings marked “Demo data” are samples, not real organisations. As far as the law allows, we are not liable for the food or for what donors, NGOs or representatives do. Nothing here removes rights the law gives you.</p>
      </Section>
      <Section title="Changes and disputes">
        <p>We will tell you in the app about important changes before they apply. Please write to us first about any problem. The laws of India apply, and the courts in Pune, Maharashtra have jurisdiction unless the law lets you go elsewhere.</p>
      </Section>
    </LegalPage>
  );
}
