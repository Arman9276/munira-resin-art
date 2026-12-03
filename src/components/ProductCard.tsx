"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/db/schema";
import { MOODS, money, SITE, waLink } from "@/lib/config";
import { useCart } from "@/components/CartProvider";

export function toLite(p: Product) {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: p.price,
    image: p.images[0] ?? "/products/hero.svg",
    stock: p.stock,
    madeToOrder: p.madeToOrder,
  };
}

export function HeartButton({ id, className = "" }: { id: number; className?: string }) {
  const { wishlist, toggleWish } = useCart();
  const on = wishlist.includes(id);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWish(id);
      }}
      aria-label={on ? "Remove from favourites" : "Save to favourites"}
      aria-pressed={on}
      className={`grid h-10 w-10 place-items-center rounded-full bg-white/85 shadow-md backdrop-blur transition hover:scale-110 active:scale-90 ${className}`}
    >
      <svg viewBox="0 0 24 24" className={`h-5 w-5 transition ${on ? "scale-110 fill-rose stroke-rose" : "fill-none stroke-ink"}`} strokeWidth="1.8">
        <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.7 1.1 5.6 3.2C13.900 6.100 15.600 5 17.600 5 21 5 23.100 8.400 21.600 11.800 19.500 16.400 12 21 12 21Z" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const { add } = useCart();
  const mood = MOODS.find((m) => m.id === p.mood);
  const soldOut = !p.madeToOrder && p.stock < 1;
  const low = !p.madeToOrder && p.stock > 0 && p.stock <= 3;
  const off = p.compareAtPrice ? Math.round((1 - p.price / p.compareAtPrice) * 100) : 0;
  return (
    <article className="resin-card group flex h-full flex-col overflow-hidden p-3">
      <Link href={`/product/${p.slug}`} className="relative block">
        <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-sand">
          <Image
            src={p.images[0] ?? "/products/hero.svg"}
            alt={p.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {p.images[0]?.endsWith(".svg") && <span className="rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-ink shadow-sm">Illustrative preview</span>}
            {soldOut && <span className="rounded-full bg-ink px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-pearl">Sold out</span>}
            {low && <span className="rounded-full bg-rose px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white">Only {p.stock} left</span>}
            {p.madeToOrder && <span className="rounded-full bg-goldlt px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-ink">Made to order</span>}
            {off > 0 && <span className="rounded-full bg-lagoon px-3 py-1 text-[0.7rem] font-bold text-white">−{off}%</span>}
          </div>
        </div>
      </Link>
      <HeartButton id={p.id} className="absolute right-6 top-6" />
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink/50">
          <span className="h-2 w-2 rounded-full" style={{ background: mood?.color }} />
          {p.category}
        </div>
        <Link href={`/product/${p.slug}`}>
          <h3 className="mt-1.5 font-display text-xl font-medium leading-snug text-ink">{p.name}</h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-ink/60">{p.shortDescription}</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <span className="font-display text-2xl font-semibold text-deep">{money(p.price)}</span>
            {p.compareAtPrice ? <span className="ml-2 text-sm text-ink/40 line-through">{money(p.compareAtPrice)}</span> : null}
          </div>
          <div className="flex gap-2">
            {SITE.whatsapp && (
              <a
                href={waLink(`Hi Munira! I'm interested in "${p.name}" (${money(p.price)}). Is it available?`) ?? "/contact"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${p.name} on WhatsApp`}
                className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366]/12 text-[#128c4a] transition hover:scale-110 hover:bg-[#25D366] hover:text-white"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            )}
            <button
              type="button"
              disabled={soldOut}
              onClick={() => add(toLite(p))}
              className="btn-ink rounded-full px-5 text-sm"
            >
              {soldOut ? "Sold out" : "Add"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M16.004 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.72A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16.004 3Zm0 23.7c-1.95 0-3.86-.53-5.53-1.52l-.4-.24-3.96 1.02 1.06-3.86-.26-.4A10.67 10.67 0 0 1 5.3 16c0-5.9 4.8-10.7 10.7-10.7S26.7 10.1 26.7 16s-4.8 10.7-10.7 10.7Zm5.87-8c-.32-.16-1.9-.94-2.2-1.04-.3-.1-.5-.16-.72.16-.22.32-.83 1.04-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.8-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.62c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.32c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.2 2.01.12.61-.09 1.9-.78 2.16-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37Z" />
    </svg>
  );
}
