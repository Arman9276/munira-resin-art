import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Shipping & Returns" };

export default function ShippingPage() {
  return (
    <LegalPage title="Shipping & Returns" updated="1 January 2026">
      <h2>Processing times</h2>
      <ul>
        <li><b>Ready-to-ship pieces:</b> dispatched within 2–5 working days after your order is confirmed and payment is received.</li>
        <li><b>Made-to-order & custom pieces:</b> usually 7–10 days, plus curing time. Memory frames with preserved flowers take 4–6 weeks.</li>
      </ul>
      <p>These are estimates, not guarantees. We will always tell you the expected timeline when we confirm your order.</p>

      <h2>Shipping costs and delivery</h2>
      <ul>
        <li>Shipping is calculated by weight, size and destination and is shared with you <b>before</b> you pay.</li>
        <li>We ship through local postal services or couriers. Transit times depend on the carrier and destination.</li>
        <li>International buyers are responsible for customs duties, import taxes and fees charged by their country.</li>
        <li>Risk of loss passes to you on delivery. We pack fragile items carefully and can share tracking details when available.</li>
      </ul>

      <h2>Damaged or wrong items</h2>
      <p>
        If your parcel arrives damaged, or you receive the wrong item, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or message us on WhatsApp within <b>48 hours</b> of delivery with photos of the item and packaging. We will repair, replace or refund you.
      </p>

      <h2>Returns of ready-made items</h2>
      <ul>
        <li>You may return unused, undamaged ready-made items within <b>7 days</b> of delivery. Contact us first so we can give you return instructions.</li>
        <li>Return shipping costs are paid by the buyer unless the item was faulty or not as described.</li>
        <li>Refunds are issued to the original payment method within 14 days after we receive the item in its original condition.</li>
      </ul>

      <h2>Items that cannot be returned</h2>
      <ul>
        <li>Custom, personalised and made-to-order pieces (including name plates and memory frames), once work has begun — unless faulty or not as agreed.</li>
        <li>Items damaged through misuse, heat, sunlight or lack of care.</li>
        <li>Natural variations in colour, pattern or tiny bubbles that are part of handmade resin work.</li>
      </ul>

      <h2>Your statutory rights</h2>
      <p>
        This policy does not affect your legal rights. For example, if you live in the EU or UK you may have a statutory right to cancel most distance purchases within 14 days of receiving them (this right does not apply to personalised items), and in all places you have rights if goods are faulty or not as described.
      </p>

      <h2>Order cancellations</h2>
      <p>You can cancel an order request any time before we confirm it. After confirmation, contact us as soon as possible; if production of a custom item has started we may not be able to cancel.</p>

      <p>Questions? <Link href="/contact">Contact us</Link> or read our <Link href="/terms">Terms</Link>.</p>
    </LegalPage>
  );
}
