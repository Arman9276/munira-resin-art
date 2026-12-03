"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/db/schema";
import { CATEGORIES, MOODS } from "@/lib/config";
import { useCart } from "@/components/CartProvider";
import { ProductCard } from "@/components/ProductCard";

type Sort = "featured" | "new" | "low" | "high";

export function CollectionView({
  products,
  initialCategory,
  initialMood,
  initialFav,
}: {
  products: Product[];
  initialCategory: string;
  initialMood: string;
  initialFav: boolean;
}) {
  const { wishlist } = useCart();
  const [category, setCategory] = useState(initialCategory);
  const [mood, setMood] = useState(initialMood);
  const [fav, setFav] = useState(initialFav);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const list = useMemo(() => {
    let r = products.filter((p) => {
      if (category && p.category !== category) return false;
      if (mood && p.mood !== mood) return false;
      if (fav && !wishlist.includes(p.id)) return false;
      if (q) {
        const s = q.toLowerCase();
        if (!`${p.name} ${p.category} ${p.shortDescription} ${p.description} ${p.details}`.toLowerCase().includes(s)) return false;
      }
      return true;
    });
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "new") r = [...r].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    return r;
  }, [products, category, mood, fav, q, sort, wishlist]);

  const chip = (on: boolean) =>
    `whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
      on ? "border-ink bg-ink text-pearl shadow-md" : "border-ink/10 bg-white text-ink/70 hover:border-ink/30"
    }`;

  return (
    <div>
      <div className="sticky top-[68px] z-30 -mx-4 border-y border-ink/5 bg-pearl/90 px-4 py-4 backdrop-blur-md sm:mx-0 sm:rounded-3xl sm:border sm:px-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 fill-none stroke-ink/40" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.500-3.500" strokeLinecap="round" />
            </svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search clocks, coasters, pendants…"
              className="field !pl-12"
              aria-label="Search products"
            />
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field lg:!w-52" aria-label="Sort">
            <option value="featured">Featured first</option>
            <option value="new">Newest</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
          <button className={chip(!category)} onClick={() => setCategory("")}>All</button>
          {CATEGORIES.map((c) => (
            <button key={c} className={chip(category === c)} onClick={() => setCategory(category === c ? "" : c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
          <button className={chip(fav)} onClick={() => setFav(!fav)}>
            ♥ Favourites {wishlist.length ? `(${wishlist.length})` : ""}
          </button>
          {MOODS.map((m) => (
            <button key={m.id} className={chip(mood === m.id)} onClick={() => setMood(mood === m.id ? "" : m.id)}>
              <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full" style={{ background: m.color }} />
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="font-semibold text-ink/50" aria-live="polite">
          Showing {list.length} {list.length === 1 ? "piece" : "pieces"}
        </p>
        {(q || category || mood || fav || sort !== "featured") && (
          <button
            type="button"
            className="rounded-full border border-ink/15 bg-white px-4 py-2 font-semibold text-ink/70 transition hover:border-lagoon hover:text-deep"
            onClick={() => { setCategory(""); setMood(""); setFav(false); setQ(""); setSort("featured"); }}
          >
            Reset all filters
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="mt-6 rounded-[2rem] bg-white p-12 text-center">
          <div className="mx-auto mb-4 h-16 w-16 animate-morph bg-gradient-to-br from-seafoam to-goldlt" />
          <h3 className="font-display text-2xl">Nothing here yet</h3>
          <p className="mt-2 text-ink/60">
            {fav ? "Tap the heart on any piece to save it here." : "Try clearing a filter — or ask for a custom piece."}
          </p>
          <button
            className="btn-ink mt-6 rounded-full px-6 py-3 text-sm"
            onClick={() => {
              setCategory("");
              setMood("");
              setFav(false);
              setQ("");
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <div key={p.id} className="page-in" style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
              <ProductCard p={p} priority={i < 4} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
