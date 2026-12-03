"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { money, SITE, waLink } from "@/lib/config";
import { useCart } from "@/components/CartProvider";

export function CartView() {
  const { items, subtotal, setQty, remove, clear, ready } = useCart();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      address: fd.get("address"),
      city: fd.get("city"),
      postalCode: fd.get("postalCode"),
      country: fd.get("country"),
      notes: fd.get("notes"),
      consent: fd.get("consent") === "on",
      items: items.map((i) => ({ id: i.id, qty: i.qty })),
    };
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setBusy(false);
        return;
      }
      clear();
      router.push(`/order/${data.code}`);
    } catch {
      setError("Network problem. Please check your connection and try again.");
      setBusy(false);
    }
  }

  if (!ready) return <div className="h-96" />;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <div className="mx-auto mb-6 h-24 w-24 animate-morph bg-gradient-to-br from-seafoam to-goldlt" />
        <h2 className="font-display text-4xl">Your bag is empty</h2>
        <p className="mt-3 text-ink/60">Beautiful things are waiting. Go and find the piece that speaks to you.</p>
        <Link href="/collection" className="btn-gold mt-8 inline-block rounded-full px-8 py-4">Browse the collection</Link>
      </div>
    );
  }

  const waText = `Hi Munira! I'd like to order:\n${items.map((i) => `• ${i.name} × ${i.qty} (${money(i.price * i.qty)})`).join("\n")}\nTotal: ${money(subtotal)}`;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <ul className="space-y-4">
          {items.map((i) => (
            <li key={i.id} className="flex gap-4 rounded-3xl bg-white p-3 shadow-sm sm:p-4">
              <Link href={`/product/${i.slug}`} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-sand sm:h-32 sm:w-28">
                <Image src={i.image} alt={i.name} fill sizes="120px" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <Link href={`/product/${i.slug}`} className="font-display text-lg leading-snug">{i.name}</Link>
                <p className="text-sm text-ink/50">{money(i.price)} each</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex h-10 items-center rounded-full border border-ink/15">
                    <button className="h-10 w-10" aria-label="Decrease" onClick={() => setQty(i.id, i.qty - 1)}>−</button>
                    <span className="w-6 text-center text-sm font-bold">{i.qty}</span>
                    <button className="h-10 w-10" aria-label="Increase" onClick={() => setQty(i.id, i.qty + 1)}>+</button>
                  </div>
                  <span className="font-display text-xl font-semibold text-deep">{money(i.price * i.qty)}</span>
                </div>
              </div>
              <button onClick={() => remove(i.id)} aria-label={`Remove ${i.name}`} className="self-start rounded-full p-2 text-ink/40 transition hover:bg-rose/20 hover:text-ink">✕</button>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-3xl bg-sand p-6">
          <div className="flex justify-between text-lg font-bold"><span>Items total</span><span>{money(subtotal)}</span></div>
          <p className="mt-2 text-sm leading-relaxed text-ink/60">
            Shipping is quoted personally based on your location and shared with your confirmation. No payment is taken on this website.
          </p>
        </div>
        {SITE.whatsapp && (
          <a href={waLink(waText) ?? "/contact"} target="_blank" rel="noopener noreferrer" className="mt-4 flex h-14 items-center justify-center gap-2 rounded-full border-2 border-[#25D366] font-bold text-[#128c4a] transition hover:bg-[#25D366] hover:text-white">
            Prefer to chat? Send this bag on WhatsApp
          </a>
        )}
      </div>

      <form onSubmit={submit} className="resin-card h-fit space-y-4 p-6 hover:translate-y-0 sm:p-8">
        <h2 className="font-display text-3xl">Your details</h2>
        <p className="text-sm text-ink/60">We use these only to confirm and deliver your order.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block sm:col-span-2"><span className="mb-1 block text-sm font-semibold">Full name *</span>
            <input name="name" required autoComplete="name" className="field" /></label>
          <label className="block"><span className="mb-1 block text-sm font-semibold">Email *</span>
            <input name="email" type="email" required autoComplete="email" className="field" placeholder="you@email.com" /></label>
          <label className="block"><span className="mb-1 block text-sm font-semibold">WhatsApp number *</span>
            <input name="phone" type="tel" required autoComplete="tel" className="field" placeholder="+91 98765 43210" /></label>
          <label className="block sm:col-span-2"><span className="mb-1 block text-sm font-semibold">Delivery address *</span>
            <input name="address" required autoComplete="street-address" className="field" /></label>
          <label className="block"><span className="mb-1 block text-sm font-semibold">City *</span>
            <input name="city" required autoComplete="address-level2" className="field" /></label>
          <label className="block"><span className="mb-1 block text-sm font-semibold">Postal code</span>
            <input name="postalCode" autoComplete="postal-code" className="field" /></label>
          <label className="block sm:col-span-2"><span className="mb-1 block text-sm font-semibold">Country *</span>
            <input name="country" required autoComplete="country-name" className="field" /></label>
          <label className="block sm:col-span-2"><span className="mb-1 block text-sm font-semibold">Notes (colours, gift message…)</span>
            <textarea name="notes" rows={3} className="field" /></label>
        </div>
        <label className="flex items-start gap-3 text-sm text-ink/70">
          <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 accent-[#17a398]" />
          <span>
            I agree to the <Link href="/terms" className="font-semibold underline" target="_blank">Terms</Link> and{" "}
            <Link href="/privacy" className="font-semibold underline" target="_blank">Privacy Policy</Link>, and I understand that this is an order request that {SITE.owner} will confirm.
          </span>
        </label>
        {error && <p role="alert" className="rounded-xl bg-rose/20 p-3 text-sm font-semibold text-[#8a2d28]">{error}</p>}
        <button disabled={busy} className="btn-gold h-14 w-full rounded-full text-base">
          {busy ? "Sending your order…" : `Send order request · ${money(subtotal)}`}
        </button>
      </form>
    </div>
  );
}
