"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/db/schema";
import { MOODS, SITE, money, waLink } from "@/lib/config";
import { useCart } from "@/components/CartProvider";
import { HeartButton, WhatsAppIcon, toLite } from "@/components/ProductCard";

export function ProductView({ p }: { p: Product }) {
  const { add } = useCart();
  const [idx, setIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const imgs = p.images.length ? p.images : ["/products/hero.svg"];
  const soldOut = !p.madeToOrder && p.stock < 1;
  const max = p.madeToOrder ? 20 : Math.max(p.stock, 1);
  const mood = MOODS.find((m) => m.id === p.mood);

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand shadow-2xl">
          {imgs.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`${p.name} — view ${i + 1}`}
              fill
              priority={i === 0}
              sizes="(max-width:1024px) 100vw, 50vw"
              className={`object-cover transition-opacity duration-700 ${i === idx ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <HeartButton id={p.id} className="absolute right-4 top-4" />
        </div>
        {imgs[0]?.endsWith(".svg") && (
          <p className="mt-3 rounded-xl bg-goldlt/35 px-4 py-3 text-sm text-ink/70">
            This is an illustrative preview. Upload a photo of your actual handmade piece in Admin → Products before publishing it for customers.
          </p>
        )}
        {imgs.length > 1 && (
          <div className="mt-4 flex gap-3">
            {imgs.map((src, i) => (
              <button
                key={src}
                onClick={() => setIdx(i)}
                aria-label={`Show image ${i + 1}`}
                className={`relative h-20 w-16 overflow-hidden rounded-xl border-2 transition ${
                  i === idx ? "border-gold scale-105" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill sizes="70px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-ink/50">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: mood?.color }} />
          {p.category} · {mood?.label}
        </div>
        <h1 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">{p.name}</h1>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="font-display text-4xl font-semibold text-deep">{money(p.price)}</span>
          {p.compareAtPrice ? <span className="text-lg text-ink/40 line-through">{money(p.compareAtPrice)}</span> : null}
        </div>
        <p className="mt-5 text-lg leading-relaxed text-ink/70">{p.description}</p>

        <div className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
          {p.madeToOrder ? (
            <span className="rounded-full bg-goldlt px-4 py-1.5 text-ink">Made to order · poured for you</span>
          ) : soldOut ? (
            <span className="rounded-full bg-ink px-4 py-1.5 text-pearl">Sold out</span>
          ) : p.stock <= 3 ? (
            <span className="rounded-full bg-rose/20 px-4 py-1.5 text-[#a03d37]">Only {p.stock} left</span>
          ) : (
            <span className="rounded-full bg-lagoon/15 px-4 py-1.5 text-deep">In stock</span>
          )}
          <span className="rounded-full bg-sand px-4 py-1.5">Handmade · one of a kind</span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="flex h-14 items-center rounded-full border border-ink/15 bg-white">
            <button className="h-14 w-12 text-xl" aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span className="w-8 text-center font-bold" aria-live="polite">{qty}</span>
            <button className="h-14 w-12 text-xl" aria-label="Increase" onClick={() => setQty(Math.min(max, qty + 1))}>+</button>
          </div>
          <button disabled={soldOut} onClick={() => add(toLite(p), qty)} className="btn-gold h-14 flex-1 rounded-full px-8 text-base sm:flex-none">
            {soldOut ? "Sold out" : "Add to bag"}
          </button>
        </div>
        {SITE.whatsapp && (
          <a
            href={waLink(`Hi Munira! I'm interested in "${p.name}" (${money(p.price)}). ${SITE.url}/product/${p.slug}\nIs it available?`) ?? "/contact"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex h-14 items-center justify-center gap-3 rounded-full bg-[#25D366] font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            <WhatsAppIcon className="h-6 w-6" /> Enquire about this on WhatsApp
          </a>
        )}

        <div className="mt-10 space-y-3">
          <details open className="group rounded-2xl border border-ink/10 bg-white p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
              Details & care <span className="text-xl transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-ink/70">{p.details || "Handmade epoxy resin. See our care guide."}</p>
          </details>
          <details className="group rounded-2xl border border-ink/10 bg-white p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
              How ordering works <span className="text-xl transition group-open:rotate-45">+</span>
            </summary>
            <ol className="mt-3 list-decimal space-y-1 pl-5 leading-relaxed text-ink/70">
              <li>Add to your bag and send your order request — no payment is taken online.</li>
              <li>Munira confirms availability. You receive a confirmation by email and WhatsApp.</li>
              <li>Shipping cost and payment details are shared personally; your piece ships after payment.</li>
            </ol>
          </details>
          <details className="group rounded-2xl border border-ink/10 bg-white p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
              Handmade, so variations are normal <span className="text-xl transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink/70">
              Resin art is poured by hand. Colours, patterns, small bubbles or tiny sparkle differences are part of its character, and photos are a faithful guide, not an exact copy.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}
