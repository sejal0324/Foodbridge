import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const UPDATED = '23 December 2026';
const EMAIL = 'sejaldharamthok24@gmail.com';

function Contact() {
  return (
    <>
      <p>For privacy questions, complaints, account closure or help, contact:</p>
      <p>
        Sejal Dharamthok, FoodBridge AI
        <br />
        Pune, Maharashtra, India
        <br />
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <p>Tell us what happened and include any donation, pickup or invoice number. We aim to answer within 30 days, and sooner when food safety is involved.</p>
    </>
  );
}

function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  useDocumentTitle(title);
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 text-ink-soft sm:px-6 sm:py-16 [&_a]:font-medium [&_a]:text-brand-text [&_a]:underline [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_li]:mt-2 [&_li]:leading-relaxed [&_p]:mt-3 [&_p]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
      <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-[2.75rem] sm:leading-[1.1]">{title}</h1>
      <p className="text-sm text-muted">Last updated {UPDATED}</p>
      {children}
    </article>
  );
}

export function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>This policy explains what personal data FoodBridge AI (“FoodBridge”, “we”, “us”) collects, why we collect it, who can see it and the choices you have. It applies to the FoodBridge website and to the app you install from it. FoodBridge is run by Sejal Dharamthok, an individual based in Pune, India, who decides how your data is used and is your contact for any privacy question.</p>

      <h2>Data we collect</h2>
      <ul>
        <li><strong>Account details.</strong> Your full name, email address, phone number (optional) and password.</li>
        <li><strong>Organisation details.</strong> Business or NGO name, type, address, city, state, postal code, map location, operating details, and licence or registration number if you give one.</li>
        <li><strong>Verification documents.</strong> Files you upload so we can check your organisation, such as a food licence or a registration certificate.</li>
        <li><strong>Representative details.</strong> For people who collect food for an NGO: name, contact details, the type of photo ID, its last four digits and a photo, if one is uploaded. We do not store full ID numbers.</li>
        <li><strong>Activity.</strong> Donations, food requests, offers, messages attached to them, pickups, confirmed quantities, delivery reports, invoices, reward points and certificates. Donors can also add daily records of food prepared, sold and left over.</li>
        <li><strong>Live location.</strong> A representative’s location during an active pickup, only after they agree to share it and only while the app is open on their screen.</li>
        <li><strong>Assistant conversations.</strong> The questions you ask the AI assistant and its answers.</li>
        <li><strong>Technical data.</strong> IP address, browser type, sign-in times and a record of important actions, used for security.</li>
      </ul>
      <p>Please do not send us details of the individual people who receive food. FoodBridge asks only for the number of people served.</p>

      <h2>How we use your data</h2>
      <ul>
        <li>To create your account and keep it secure.</li>
        <li>To check that organisations are genuine before they list or collect food.</li>
        <li>To match surplus food with nearby NGOs, using distance, quantity, capacity, food type, urgency, timing and past reliability.</li>
        <li>To verify each pickup with a QR pass or one-time code and a photo ID check.</li>
        <li>To show live progress of a collection to the donor and the NGO involved.</li>
        <li>To calculate service fees, reward points, certificates and impact figures.</li>
        <li>To forecast likely surplus from a donor’s own records and to answer questions in the assistant.</li>
        <li>To send notices about your account and activity, handle disputes, prevent misuse and meet legal duties.</li>
      </ul>
      <p>We use your data because you agreed to it when you signed up, or because the law requires or allows it. We do not sell personal data, show advertising or use your data to advertise to you.</p>

      <h2>Automated suggestions</h2>
      <p>FoodBridge ranks NGOs and suggests how to split donations or plan routes. These are recommendations with reasons shown. A person decides whether to approve a request, accept an offer or follow a route.</p>

      <h2>Who can see your data</h2>
      <ul>
        <li><strong>Other users.</strong> Verified organisations see what they need to arrange a collection, such as your organisation’s name, area, listing or request. For a pickup, the donor sees the representative’s name, photo, ID type and last four digits so the person can be checked at the door.</li>
        <li><strong>Public pages.</strong> We publish total figures such as meals redistributed. A donor’s name appears on the monthly leaderboard only if the donor chooses to be shown.</li>
        <li><strong>FoodBridge administrators.</strong> They can view records to verify organisations, resolve disputes and support users.</li>
        <li><strong>Service providers.</strong> The company that hosts FoodBridge stores the data for us. OpenStreetMap supplies maps and address search and receives the area or address you look for, and your IP address when a map loads.</li>
        <li><strong>Authorities.</strong> We share data when a law, court order or lawful request requires it, or to protect someone’s safety.</li>
      </ul>
      <p>Some providers may keep data on servers outside India. We share only what each one needs to do its job.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Raw live location points are deleted after 30 days.</li>
        <li>Assistant conversations are deleted after 90 days.</li>
        <li>Ended sign-in sessions are deleted after 30 days.</li>
        <li>Account, organisation and activity records are kept while your account is open.</li>
        <li>If you ask us to delete your account, we remove your personal data within 30 days. We may keep records of completed handovers, fees, disputes and security events where we need them to meet a legal duty, resolve a dispute or prevent misuse.</li>
      </ul>

      <h2>How we protect it</h2>
      <p>Connections are encrypted. Passwords are stored in a hashed form that we cannot read. Repeated failed sign-ins lock an account, uploaded documents open only for people allowed to see them, and each user can reach only the records their role permits. No online service can be completely secure. If a breach affects your personal data, we will tell you and the authorities as the law requires.</p>

      <h2>Cookies and storage on your device</h2>
      <p>We use one essential cookie to keep you signed in. Your browser also stores display choices such as light or dark mode. We do not use advertising or tracking cookies.</p>

      <h2>Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>tell you what personal data we hold about you and who has received it;</li>
        <li>correct or complete it;</li>
        <li>delete it;</li>
        <li>stop using it, by withdrawing your consent;</li>
        <li>look into a complaint; and</li>
        <li>record a person who can use these rights for you if you die or become unable to.</li>
      </ul>
      <p>You can edit most details yourself in your profile. For anything else, write to us from the email address on your account so we can confirm it is you. Withdrawing consent does not undo what was done before, and we cannot keep an account open without the data it needs. If you are not satisfied with our answer, you may complain to the Data Protection Board of India where the law allows.</p>

      <h2>Adults only</h2>
      <p>FoodBridge is for people aged 18 or older. We do not knowingly collect data from anyone younger. If you believe a child has created an account, tell us and we will remove it.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy as FoodBridge grows. We will change the date at the top and tell you in the app about important changes before they take effect.</p>

      <h2>Contact and complaints</h2>
      <Contact />
    </LegalPage>
  );
}

export function TermsPage() {
  return (
    <LegalPage title="Terms and conditions">
      <p>These terms are an agreement between you and Sejal Dharamthok, an individual based in Pune, India, who runs FoodBridge AI (“FoodBridge”, “we”, “us”). By creating an account or using FoodBridge you accept them, together with our <Link to="/privacy">privacy policy</Link>. If you do not agree, please do not use FoodBridge.</p>

      <h2>What FoodBridge does</h2>
      <p>FoodBridge is a food redistribution platform for India. It helps restaurants, hotels, caterers and other food businesses (“donors”) offer surplus food to verified non-profit organisations (“NGOs”), and helps both sides arrange and confirm the collection. We provide the platform. We do not prepare, own, store, inspect, buy, sell or transport food, and we are not a party to the arrangement between a donor and an NGO.</p>

      <h2>Who can use it</h2>
      <ul>
        <li>You must be 18 or older and able to enter into a contract.</li>
        <li>If you register an organisation, you confirm that you are allowed to act for it.</li>
        <li>FoodBridge currently serves locations in India.</li>
      </ul>

      <h2>Your account</h2>
      <ul>
        <li>Give accurate details and keep them up to date.</li>
        <li>Keep your password private and do not share your account.</li>
        <li>You are responsible for what is done through your account. Tell us straight away if you think someone else has used it.</li>
      </ul>

      <h2>Verification</h2>
      <p>Every organisation must be approved before it can list, request or collect food. We may ask for documents, reject an application, or suspend an organisation if details are false, out of date or cannot be confirmed. Approval means we reviewed what was submitted. It is not a guarantee of an organisation’s conduct or of the food it handles.</p>

      <h2>Donor responsibilities</h2>
      <ul>
        <li>Offer only food that is safe and fit for people to eat, and that you are allowed to give away.</li>
        <li>Describe it honestly, including quantity, whether it is vegetarian, when it was prepared, how it was stored and any allergens you know of.</li>
        <li>Set a realistic pickup deadline and keep the food in proper conditions until it is collected.</li>
        <li>Check the representative’s pickup pass and photo ID before handing food over.</li>
        <li>Hold every licence your business needs and follow food safety law, including the rules of the Food Safety and Standards Authority of India (FSSAI).</li>
      </ul>

      <h2>NGO responsibilities</h2>
      <ul>
        <li>Request only what you can collect, store and serve in time.</li>
        <li>Send only authorised representatives, carrying a valid pickup pass and photo ID.</li>
        <li>Inspect the food at collection and refuse anything that looks unsafe.</li>
        <li>Transport, store and serve it hygienically, and give it to people in need free of charge. Reselling food received through FoodBridge is not allowed.</li>
        <li>Hold every registration your organisation needs and report quantities and people served truthfully.</li>
      </ul>

      <h2>Food safety</h2>
      <p>The person who signs up and handles an account is responsible for the safety of the food they list, hand over, collect or serve. FoodBridge does not test or certify food. We can explain the pickup procedure and help both sides follow it, but the decision to give, accept or serve food is yours. If you learn that food may be unsafe, stop using it, tell the other organisation and write to us immediately. In a medical emergency, contact emergency services first.</p>

      <h2>Pickups and confirmation</h2>
      <p>A handover is complete when both sides confirm the same quantity in the app. If the quantities differ, the handover is marked as disputed and a FoodBridge administrator reviews it using the records of both sides. Pickup passes are personal, expire and must not be shared.</p>

      <h2>Fees and payment</h2>
      <ul>
        <li>Donors never pay to use FoodBridge.</li>
        <li>NGOs pay a service fee of ₹5 for each meal, packet or box, unless the app shows a different current rate. It covers use of the platform and is not a price for the food.</li>
        <li>The fee applies only to quantities confirmed by both sides. Nothing is charged for requests or collections that are cancelled, rejected, expired or unsuccessful.</li>
        <li>Fees are grouped into invoices that show the amount, any applicable tax and the due date. If you think an invoice is wrong, write to us and we will review it.</li>
      </ul>

      <h2>Rewards and certificates</h2>
      <p>Donors earn points for confirmed handovers at the rates shown in the app. Points, tiers and certificates recognise a contribution. They have no cash value and cannot be sold or transferred, and a certificate is not a tax receipt. We may correct points awarded by mistake or through misuse.</p>

      <h2>Forecasts, matching and the assistant</h2>
      <p>Surplus forecasts, match scores, distances, routes and assistant answers are estimates and can be wrong. The forecasting model is trained on synthetic data. Check important information yourself before acting on it.</p>

      <h2>Sample information</h2>
      <p>FoodBridge may contain sample organisations, listings and figures, marked “Demo data”. They do not describe real organisations or real collections.</p>

      <h2>Acceptable use</h2>
      <p>You must not:</p>
      <ul>
        <li>post false listings, impersonate anyone or upload documents that are not yours;</li>
        <li>harass, discriminate against or endanger any person;</li>
        <li>use another person’s data for anything other than arranging a collection;</li>
        <li>try to get into accounts, records or systems you are not allowed to use, or disrupt the service; or</li>
        <li>use FoodBridge for anything unlawful.</li>
      </ul>

      <h2>Your content and ours</h2>
      <p>You keep ownership of what you submit. You allow us to store, display and process it as needed to run FoodBridge. The FoodBridge name, design and software belong to its owner, and you may not copy or resell them without permission.</p>

      <h2>Suspension and closing your account</h2>
      <p>You can stop using FoodBridge at any time and ask us to close your account. We may suspend or close an account that breaks these terms, puts people at risk or is used for fraud. Where it is safe to do so, we will tell you why. Fees already due remain payable.</p>

      <h2>Availability</h2>
      <p>We work to keep FoodBridge running but cannot promise that it will always be available or free of errors. We may change or withdraw features. Third-party services such as maps have their own terms.</p>

      <h2>Our liability</h2>
      <p>FoodBridge is provided as it is. As far as the law allows, we are not liable for the quality or safety of food, for the acts of donors, NGOs or representatives, for missed or late collections, or for indirect losses. Nothing in these terms removes responsibility that cannot be excluded by law, or any right you have as a consumer.</p>

      <h2>Changes to these terms</h2>
      <p>We may update these terms. We will change the date at the top and tell you in the app about important changes before they take effect. If you keep using FoodBridge after that, the new terms apply.</p>

      <h2>Law and disputes</h2>
      <p>Please write to us first so we can try to settle any problem. These terms follow the laws of India, and the courts in Pune, Maharashtra have jurisdiction, unless the law gives you the right to go elsewhere.</p>

      <h2>Contact</h2>
      <Contact />
    </LegalPage>
  );
}
