import { and, desc, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { ensureReady } from "@/db/bootstrap";
import { orders, products, type Product } from "@/db/schema";

export async function getProducts(): Promise<Product[]> {
  await ensureReady();
  return db
    .select()
    .from(products)
    .where(eq(products.active, true))
    .orderBy(desc(products.featured), desc(products.createdAt));
}

export async function getFeatured(limit = 4): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.featured).slice(0, limit);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  await ensureReady();
  const rows = await db
    .select()
    .from(products)
    .where(and(eq(products.slug, slug), eq(products.active, true)))
    .limit(1);
  return rows[0] ?? null;
}

export async function getRelated(product: Product, limit = 4): Promise<Product[]> {
  await ensureReady();
  const rows = await db
    .select()
    .from(products)
    .where(and(eq(products.active, true), ne(products.id, product.id)))
    .orderBy(desc(products.featured));
  const score = (p: Product) =>
    (p.mood === product.mood ? 2 : 0) + (p.category === product.category ? 1 : 0);
  return rows.sort((a, b) => score(b) - score(a)).slice(0, limit);
}

export async function getOrderByCode(code: string) {
  await ensureReady();
  const rows = await db.select().from(orders).where(eq(orders.code, code)).limit(1);
  return rows[0] ?? null;
}

export function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "item"
  );
}
