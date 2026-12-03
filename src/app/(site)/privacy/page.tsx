import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="1 January 2026">
      <p>
        This policy explains what personal data {SITE.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, why, who we share it with and what rights you have. We aim to follow the principles of the EU/UK General Data Protection Regulation (GDPR), the California Consumer Privacy Act (CCPA/CPRA), India&apos;s Digital Personal Data Protection Act 2023 and similar data-protection laws. We are a very small business and we keep data collection to the minimum needed to make and deliver your order.
      </p>

      <h2>1. Who is responsible for your data</h2>
      <p>
        The data controller is <b>{SITE.owner}</b>, trading as {SITE.name}
        {SITE.address ? `, ${SITE.address}` : ""}
        {SITE.country ? `, ${SITE.country}` : ""}. Contact: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>

      <h2>2. What we collect</h2>
      <ul>
        <li><b>Order details:</b> name, email, WhatsApp/phone number, delivery address, items ordered and any notes you add.</li>
        <li><b>Enquiries:</b> name, email, optional phone number and your message.</li>
        <li><b>Messages you send us</b> on WhatsApp or email, including reference photos for custom work.</li>
        <li><b>Technical data:</b> your IP address may be processed briefly by our hosting provider and used for security and abuse prevention (rate limiting).</li>
      </ul>
      <p>We do <b>not</b> collect payment card details on this website, and we do not use advertising or analytics trackers.</p>

      <h2>3. Why we use it and our legal basis</h2>
      <ul>
        <li><b>To process and deliver your order</b>, confirm it by email and WhatsApp, and give you order updates — <i>performance of a contract</i>.</li>
        <li><b>To answer your enquiries</b> — <i>legitimate interests</i> / steps you requested before a contract.</li>
        <li><b>To keep accounting and tax records</b> — <i>legal obligation</i>.</li>
        <li><b>To keep the website secure and prevent abuse</b> — <i>legitimate interests</i>.</li>
      </ul>
      <p>We only send transactional messages about your order or enquiry. We do not send marketing messages unless you explicitly ask for them.</p>

      <h2>4. Cookies and local storage</h2>
      <p>
        We use only strictly necessary browser storage: your bag and favourites are kept in your browser&apos;s local storage so they are still there when you return. This data stays on your device and is not sent to us until you place an order. No tracking or advertising cookies are used, so no cookie-consent banner is required. A secure session cookie is used only on the private staff area.
      </p>

      <h2>5. Who we share data with</h2>
      <p>We never sell your data and we do not &ldquo;share&rdquo; it for cross-context advertising. We use a small number of service providers (processors) strictly to run the shop:</p>
      <ul>
        <li><b>Google (Gmail)</b> — to send order emails and receive messages.</li>
        <li><b>Meta (WhatsApp)</b> — to communicate with you about your order when you contact us there or when we message you about your order.</li>
        <li><b>Hosting and database providers</b> — to store and serve the website and its data.</li>
        <li><b>Couriers / postal services</b> — your name, address and phone number are shared to deliver your parcel.</li>
        <li>Authorities or advisers where required by law.</li>
      </ul>

      <h2>6. International transfers</h2>
      <p>
        Because our providers and couriers operate globally, your data may be processed outside your country. Where required, transfers rely on safeguards such as the EU Standard Contractual Clauses or an adequacy decision.
      </p>

      <h2>7. How long we keep it</h2>
      <ul>
        <li>Order records: for as long as tax and accounting law requires in the country where we are established (commonly 6–7 years).</li>
        <li>Enquiries without an order: up to 12 months, then deleted.</li>
        <li>WhatsApp and email conversations: as long as needed to support your order, then deleted on request unless we must keep them by law.</li>
      </ul>

      <h2>8. Your rights</h2>
      <p>Depending on where you live, you may have the right to:</p>
      <ul>
        <li>access the personal data we hold about you and receive a copy;</li>
        <li>correct inaccurate data, or have it erased (&ldquo;right to be forgotten&rdquo;) where we have no legal reason to keep it;</li>
        <li>restrict or object to certain processing, and withdraw consent at any time;</li>
        <li>data portability;</li>
        <li><b>California residents:</b> to know, delete and correct your personal information, and to opt out of its sale or sharing (we do neither), without discrimination for exercising your rights;</li>
        <li><b>India (DPDP Act):</b> to access, correct and erase your data, to nominate someone to exercise rights on your behalf, and to a grievance redressal — email us and we will respond;</li>
        <li>lodge a complaint with your local data-protection authority.</li>
      </ul>
      <p>To use any right, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We may need to verify your identity and will respond within 30 days.</p>

      <h2>9. Security</h2>
      <p>
        We use encrypted connections (HTTPS), restrict administrative access to the owner, and keep only the data we need. No system is perfectly secure; if a breach affecting your rights occurs, we will notify you and the relevant authority as the law requires.
      </p>

      <h2>10. Children</h2>
      <p>This website is not directed at children under 16, and we do not knowingly collect their data. If you believe a child has given us data, contact us and we will delete it.</p>

      <h2>11. Changes</h2>
      <p>We may update this policy; the date at the top shows the latest version. Material changes will be highlighted on this page.</p>

      <h2>12. Contact</h2>
      <p>
        Questions or complaints? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. See also our <Link href="/terms">Terms &amp; Conditions</Link> and <Link href="/shipping-returns">Shipping &amp; Returns</Link>.
      </p>
    </LegalPage>
  );
}
