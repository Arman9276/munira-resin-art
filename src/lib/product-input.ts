import { CATEGORIES, MOODS } from "@/lib/config";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function parseProduct(raw: unknown) {
  const b = (raw ?? {}) as Record<string, unknown>;
  const name = str(b.name, 120);
  const price = Math.round(Number(b.price));
  if (!name) return { error: "Name is required" } as const;
  if (!Number.isFinite(price) || price < 0) return { error: "Enter a valid price" } as const;
  const compare = b.compareAtPrice === "" || b.compareAtPrice == null ? null : Math.round(Number(b.compareAtPrice));
  const category = str(b.category, 60);
  const mood = str(b.mood, 30);
  const images = Array.isArray(b.images)
    ? b.images.filter((i): i is string => typeof i === "string" && /^(\/|https:\/\/)/.test(i)).slice(0, 8)
    : [];
  return {
    value: {
      name,
      price,
      compareAtPrice: compare !== null && Number.isFinite(compare) && compare > price ? compare : null,
      category: (CATEGORIES as readonly string[]).includes(category) ? category : CATEGORIES[0],
      mood: MOODS.some((m) => m.id === mood) ? mood : "ocean",
      shortDescription: str(b.shortDescription, 200),
      description: str(b.description, 4000),
      details: str(b.details, 3000),
      images,
      stock: Math.max(0, Math.min(9999, Math.floor(Number(b.stock) || 0))),
      featured: b.featured === true,
      madeToOrder: b.madeToOrder === true,
      active: b.active !== false,
    },
  } as const;
}
