import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrderByCode } from "@/lib/data";
import { SITE, money, waLink } from "@/lib/config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Order received", robots: { index: false } };

export default async function OrderPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const order = await getOrderByCode(code.toUpperCase());
  if (!order) notFound();

  const text = `Hi Munira! I just placed order ${order.code}:\n${order.items
    .map((i) => `• ${i.name} × ${i.qty}`)
    .join("\n")}\nTotal: ${money(order.subtotal)}\nName: ${order.customerName}`;

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 text-center sm:px-6">
      <div className="relative mx-auto grid h-28 w-28 place-items-center">
        <span className="absolute inset-0 animate-morph bg-gradient-to-br from-seafoam to-goldlt" />
        <svg viewBox="0 0 24 24" className="relative h-12 w-12 fill-none stroke-ink" strokeWidth="2.4">
          <path d="m5 12.500 4.500 4.500L19 7.500" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h1 className="mt-8 font-display text-5xl font-medium">Thank you, {order.customerName.split(" ")[0]}!</h1>
      <p className="mt-4 text-lg text-ink/65">
        Your order request <b className="text-ink">{order.code}</b> has reached Munira. She will confirm availability soon and contact you using the details you provided.
      </p>

      <div className="mt-8 rounded-3xl bg-white p-6 text-left shadow-lg">
        {order.items.map((i) => (
          <div key={i.productId} className="flex justify-between border-b border-ink/5 py-2 text-sm last:border-0">
            <span>{i.name} × {i.qty}</span>
            <span className="font-bold">{money(i.price * i.qty)}</span>
          </div>
        ))}
        <div className="mt-3 flex justify-between text-lg font-bold">
          <span>Items total</span>
          <span>{money(order.subtotal)}</span>
        </div>
        <p className="mt-2 text-xs text-ink/50">Shipping cost & payment details are shared personally after confirmation.</p>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        {SITE.whatsapp && (
          <a href={waLink(text) ?? `mailto:${order.email}`} target="_blank" rel="noopener noreferrer" className="flex h-14 w-full max-w-sm items-center justify-center rounded-full bg-[#25D366] font-bold text-white shadow-lg transition hover:-translate-y-0.5">
            Message Munira on WhatsApp for faster confirmation
          </a>
        )}
        <Link href={`/track?code=${order.code}`} className="link-u font-semibold text-deep">Track this order</Link>
        <Link href="/collection" className="text-sm text-ink/60 hover:text-ink">Continue browsing →</Link>
      </div>
      <p className="mt-10 text-xs text-ink/40">Save your order number: {order.code}</p>
    </div>
  );
}
