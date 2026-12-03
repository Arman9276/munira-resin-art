"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/db/schema";
import { MOODS, money } from "@/lib/config";

export function MoodPicker({ products }: { products: Product[] }) {
  const [mood, setMood] = useState<string>(MOODS[0].id);
  const active = MOODS.find((m) => m.id === mood)!;
  const matches = products.filter((p) => p.mood === mood).slice(0, 4);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="Pick a mood">
        {MOODS.map((m) => {
          const on = m.id === mood;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setMood(m.id)}
              className={`group flex items-center gap-3 rounded-full border px-5 py-3 text-left transition-all duration-300 ${
                on ? "scale-105 border-transparent bg-ink text-pearl shadow-xl" : "border-ink/10 bg-white text-ink hover:border-ink/30"
              }`}
            >
              <span
                className="h-6 w-6 rounded-full ring-2 ring-white/60 transition-transform group-hover:scale-125"
                style={{ background: `radial-gradient(circle at 30% 30%, #fff, ${m.color})` }}
              />
              <span>
                <span className="block text-sm font-bold leading-tight">{m.label}</span>
                <span className={`block text-xs ${on ? "text-pearl/60" : "text-ink/50"}`}>{m.hint}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={mood}
        className="page-in mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        style={{ ["--mood" as string]: active.color }}
      >
        {matches.length === 0 && (
          <p className="col-span-full text-center text-ink/60">New {active.label.toLowerCase()} pieces are being poured — check back soon.</p>
        )}
        {matches.map((p, i) => (
          <Link
            key={p.id}
            href={`/product/${p.slug}`}
            className="group relative block overflow-hidden rounded-[1.75rem] bg-white shadow-lg"
            style={{ animation: `pageIn .6s ${i * 90}ms both` }}
          >
            <div className="img-zoom relative aspect-[3/4]">
              <Image src={p.images[0] ?? "/products/hero.svg"} alt={p.name} fill sizes="(max-width:1024px) 45vw, 22vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-pearl">
                <p className="font-display text-lg leading-tight">{p.name}</p>
                <p className="mt-1 text-sm font-bold text-goldlt">{money(p.price)}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-center">
        <Link href={`/collection?mood=${mood}`} className="link-u font-bold text-deep">
          See all {active.label} pieces →
        </Link>
      </p>
    </div>
  );
}
