import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="1 January 2026">
      <p>
        These terms govern your use of this website and any order you place with <b>{SITE.owner}</b>, trading as {SITE.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the website or placing an order you agree to them. If you do not agree, please do not use the site.
      </p>

      <h2>1. About us</h2>
      <p>
        {SITE.name} is a small handmade-goods business{SITE.country ? ` based in ${SITE.country}` : ""}
        {SITE.address ? ` (${SITE.address})` : ""}. Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>

      <h2>2. Handmade products</h2>
      <p>
        Every item is handmade from epoxy resin and other materials. Colours, patterns, tiny air bubbles, flower placement and sparkle can differ from product photos and from piece to piece. Screens display colours differently. These natural variations are not defects.
      </p>

      <h2>3. How ordering works</h2>
      <ul>
        <li>Placing an order on this site sends us an <b>order request</b>. It is not a binding contract until we confirm it by email and/or WhatsApp.</li>
        <li>We may decline or cancel a request (for example if an item is no longer available, pricing was displayed in error, or we cannot deliver to your area). If you have already paid, you will receive a full refund.</li>
        <li>You must provide accurate contact and delivery details, including a working email and WhatsApp number, so we can confirm and deliver your order.</li>
      </ul>

      <h2>4. Prices and payment</h2>
      <ul>
        <li>Prices are shown in {SITE.currency} and are for the items only. Shipping is quoted separately and shared with your order confirmation before you pay.</li>
        <li>No payment is taken on this website. After confirmation we send payment instructions personally. We begin shipping, or making a custom item, after payment is received.</li>
        <li>Customers outside our country are responsible for any import duties, customs fees or local taxes charged on delivery.</li>
      </ul>

      <h2>5. Custom orders</h2>
      <p>
        Custom items are made to your specification. We will agree the details, price and timeline with you before work begins. Because they are personalised, custom items cannot be cancelled or returned once work has started, unless faulty or not as agreed (this does not affect your statutory rights). See <Link href="/shipping-returns">Shipping &amp; Returns</Link>.
      </p>

      <h2>6. Shipping, delivery and returns</h2>
      <p>Delivery times, risk of loss and your return and refund rights are set out in our <Link href="/shipping-returns">Shipping &amp; Returns</Link> policy, which forms part of these terms.</p>

      <h2>7. Your statutory rights</h2>
      <p>
        Nothing in these terms limits any rights you have under mandatory consumer-protection law where you live — for example the right to goods that are as described and of satisfactory quality, and, in the EU/UK, the right to cancel most distance purchases within 14 days (excluding made-to-order or personalised items).
      </p>

      <h2>8. Safety and care</h2>
      <ul>
        <li>Resin items are decorative. Unless a product says otherwise, they are <b>not food-safe</b>; keep food on a plate or parchment.</li>
        <li>Small items (keychains, jewellery) are <b>not toys</b> and contain small parts. Keep away from children under 3.</li>
        <li>Keep away from long direct sunlight and heat above 50&nbsp;°C. Follow the <Link href="/care-guide">care guide</Link>.</li>
      </ul>

      <h2>9. Intellectual property</h2>
      <p>
        All designs, photographs, text, the logo and other content on this site belong to {SITE.name} or its licensors and are protected by copyright. You may not copy, reproduce or sell them without written permission. Buying a piece does not transfer the copyright in its design. If you send us images or ideas for a custom item, you confirm you have the right to use them.
      </p>

      <h2>10. Acceptable use</h2>
      <p>You agree not to misuse the website: no attempts to disrupt or gain unauthorised access to it, to submit false orders, or to use automated tools to scrape or overload it.</p>

      <h2>11. Limitation of liability</h2>
      <p>
        To the extent allowed by law, we are not liable for indirect or consequential loss, or for delays caused by events outside our reasonable control (such as courier or customs delays, natural events or strikes). Our total liability for any order is limited to the price you paid for it. Nothing excludes or limits liability for death or personal injury caused by negligence, for fraud, or for anything that cannot be excluded by law.
      </p>

      <h2>12. Privacy</h2>
      <p>We handle personal data as described in our <Link href="/privacy">Privacy Policy</Link>.</p>

      <h2>13. Third-party services</h2>
      <p>Orders and enquiries may involve third-party services such as Gmail, WhatsApp and couriers. Their own terms and privacy policies apply to your use of them.</p>

      <h2>14. Changes</h2>
      <p>We may update these terms. The version in force when you place your order applies to that order.</p>

      <h2>15. Governing law and disputes</h2>
      <p>
        These terms are governed by the laws of {SITE.country || "the country in which the seller is established"}, without depriving you of the mandatory consumer protection of the country where you live. We encourage you to contact us first at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> so we can resolve any issue amicably; if that fails, the courts of the relevant jurisdiction will have jurisdiction, subject to your mandatory consumer rights.
      </p>
    </LegalPage>
  );
}
