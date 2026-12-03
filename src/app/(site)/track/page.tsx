import type { Metadata } from "next";
import { getOrderByCode } from "@/lib/data";
import { money } from "@/lib/config";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Track your order", robots: { index: false } };

const FLOW = ["pending", "confirmed", "in_progress", "shipped", "delivered"] as const;
const LABEL: Record<string, string> = {
  pending: "Received",
  confirmed: "Confirmed",
  in_progress: "Being made",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default async function TrackPage({ searchParams }: { searchParams: Promise<{ code?: string; email?: string }> }) {
  const { code, email } = await searchParams;
  let order = null;
  let tried = false;
  if (code && email) {
    tried = true;
    const o = await getOrderByCode(code.trim().toUpperCase());
    if (o && o.email.toLowerCase() === email.trim().toLowerCase()) order = o;
  }
  const step = order ? FLOW.indexOf(order.status as (typeof FLOW)[number]) : -1;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-5xl font-medium">Track your order</h1>
      <p className="mt-3 text-ink/60">Enter the order number from your confirmation and the email you used.</p>
      <form className="mt-8 grid gap-4 rounded-3xl bg-white p-6 shadow-lg sm:grid-cols-2" method="get">
        <input name="code" defaultValue={code ?? ""} placeholder="Order number (MRA-…)" required className="field" />
        <input name="email" type="email" defaultValue={email ?? ""} placeholder="Email address" required className="field" />
        <button className="btn-ink h-12 rounded-full sm:col-span-2">Check status</button>
      </form>

      {tried && !order && (
        <p className="mt-6 rounded-2xl bg-rose/20 p-4 text-sm font-semibold text-[#8a2d28]">
          We couldn&apos;t find an order matching those details. Please check them and try again.
        </p>
      )}

      {order && (
        <div className="mt-8 rounded-3xl bg-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl">{order.code}</h2>
            <span className="rounded-full bg-goldlt px-4 py-1 text-sm font-bold">{LABEL[order.status] ?? order.status}</span>
          </div>
          {order.status !== "cancelled" && (
            <ol className="mt-6 grid grid-cols-5 gap-1 text-center text-[0.7rem] font-semibold sm:text-xs">
              {FLOW.map((s, i) => (
                <li key={s}>
                  <div className={`mx-auto mb-2 h-2 rounded-full ${i <= step ? "bg-lagoon" : "bg-sand"}`} />
                  <span className={i <= step ? "text-ink" : "text-ink/40"}>{LABEL[s]}</span>
                </li>
              ))}
            </ol>
          )}
          <div className="mt-6 space-y-1 text-sm">
            {order.items.map((i) => (
              <div key={i.productId} className="flex justify-between">
                <span>{i.name} × {i.qty}</span>
                <span>{money(i.price * i.qty)}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink/50">Placed on {order.createdAt.toLocaleDateString("en-GB", { dateStyle: "long" })}</p>
        </div>
      )}
    </div>
  );
}
