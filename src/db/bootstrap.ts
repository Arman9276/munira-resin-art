import { sql } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";

/**
 * Creates tables if they do not exist and seeds a starter collection the first
 * time the store is empty. Runs once per server process, so a fresh local setup
 * works with no extra commands.
 */
const g = globalThis as typeof globalThis & { __resinReady?: Promise<void> };

export function ensureReady(): Promise<void> {
  if (!g.__resinReady) {
    g.__resinReady = init().catch((e) => {
      g.__resinReady = undefined;
      throw e;
    });
  }
  return g.__resinReady;
}

async function init() {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS products (
      id serial PRIMARY KEY,
      slug text NOT NULL UNIQUE,
      name text NOT NULL,
      category text NOT NULL,
      mood text NOT NULL DEFAULT 'ocean',
      price integer NOT NULL,
      compare_at_price integer,
      short_description text NOT NULL DEFAULT '',
      description text NOT NULL DEFAULT '',
      details text NOT NULL DEFAULT '',
      images text[] NOT NULL DEFAULT '{}',
      stock integer NOT NULL DEFAULT 1,
      featured boolean NOT NULL DEFAULT false,
      made_to_order boolean NOT NULL DEFAULT false,
      active boolean NOT NULL DEFAULT true,
      created_at timestamp NOT NULL DEFAULT now()
    )`);
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS orders (
      id serial PRIMARY KEY,
      code text NOT NULL UNIQUE,
      customer_name text NOT NULL,
      email text NOT NULL,
      phone text NOT NULL,
      address text NOT NULL,
      city text NOT NULL,
      postal_code text NOT NULL DEFAULT '',
      country text NOT NULL,
      notes text NOT NULL DEFAULT '',
      items jsonb NOT NULL,
      subtotal integer NOT NULL,
      status text NOT NULL DEFAULT 'pending',
      email_status text NOT NULL DEFAULT 'not_sent',
      whatsapp_status text NOT NULL DEFAULT 'not_sent',
      confirmed_at timestamp,
      created_at timestamp NOT NULL DEFAULT now()
    )`);
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS enquiries (
      id serial PRIMARY KEY,
      name text NOT NULL,
      email text NOT NULL,
      phone text NOT NULL DEFAULT '',
      kind text NOT NULL DEFAULT 'general',
      message text NOT NULL,
      status text NOT NULL DEFAULT 'new',
      created_at timestamp NOT NULL DEFAULT now()
    )`);
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS images (
      id text PRIMARY KEY,
      mime text NOT NULL,
      data bytea NOT NULL,
      created_at timestamp NOT NULL DEFAULT now()
    )`);

  // Upgrade the original starter-product JPG paths to the bundled SVG previews.
  // Real photos uploaded from Admin are stored under /api/images/ and are untouched.
  await db.execute(sql`
    UPDATE products
    SET images = ARRAY(
      SELECT CASE
        WHEN image_row.image_url LIKE '/products/%.jpg'
          THEN left(image_row.image_url, length(image_row.image_url) - 4) || '.svg'
        ELSE image_row.image_url
      END
      FROM unnest(images) WITH ORDINALITY AS image_row(image_url, ordinal)
      ORDER BY image_row.ordinal
    )
    WHERE EXISTS (
      SELECT 1 FROM unnest(images) AS old_image(image_url)
      WHERE old_image.image_url LIKE '/products/%.jpg'
    )
  `);

  const res = await db.execute(sql`SELECT count(*)::int AS n FROM products`);
  const n = (res.rows[0] as { n: number }).n;
  if (n === 0) {
    const { SEED_PRODUCTS } = await import("@/lib/seed");
    await db.insert(products).values(SEED_PRODUCTS).onConflictDoNothing();
  }
}
