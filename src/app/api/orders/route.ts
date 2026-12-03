import crypto from "node:crypto";
import { inArray } from "drizzle-orm";
import { db } from "@/db";
import { ensureReady } from "@/db/bootstrap";
import { orders, products, type OrderItem } from "@/db/schema";
import { clientIp, rateLimit } from "@/lib/auth";
import { money } from "@/lib/config";
import { notifyOwner } from "@/lib/notify";

export const dynamic = "force-dynamic";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  if (!rateLimit(`order:${clientIp(req)}`, 8, 10 * 60 * 1000)) {
    return Response.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 200).toLowerCase();
  const phone = str(body.phone, 30);
  const address = str(body.address, 300);
  const city = str(body.city, 100);
  const postalCode = str(body.postalCode, 20);
  const country = str(body.country, 100);
  const notes = str(body.notes, 1000);

  if (!name || !address || !city || !country) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 7) {
    return Response.json({ error: "Please enter a valid WhatsApp number with country code." }, { status: 400 });
  }
  if (body.consent !== true) {
    return Response.json({ error: "Please accept the Terms and Privacy Policy." }, { status: 400 });
  }

  const rawItems = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
  const wanted = rawItems
    .map((i) => ({
      id: Number((i as { id?: unknown }).id),
      qty: Math.max(1, Math.min(20, Math.floor(Number((i as { qty?: unknown }).qty) || 1))),
    }))
    .filter((i) => Number.isInteger(i.id));
  if (!wanted.length) return Response.json({ error: "Your cart is empty." }, { status: 400 });

  await ensureReady();
  const rows = await db
    .select()
    .from(products)
    .where(inArray(products.id, wanted.map((w) => w.id)));

  const items: OrderItem[] = [];
  for (const w of wanted) {
    const p = rows.find((r) => r.id === w.id && r.active);
    if (!p) return Response.json({ error: "An item in your cart is no longer available." }, { status: 400 });
    if (!p.madeToOrder && p.stock < w.qty) {
      return Response.json(
        { error: p.stock > 0 ? `Only ${p.stock} left of ${p.name}.` : `${p.name} is sold out.` },
        { status: 400 },
      );
    }
    items.push({ productId: p.id, slug: p.slug, name: p.name, image: p.images[0] ?? "", price: p.price, qty: w.qty });
  }
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const code = `MRA-${Date.now().toString(36).toUpperCase().slice(-5)}${crypto.randomBytes(2).toString("hex").toUpperCase()}`;

  await db.insert(orders).values({
    code,
    customerName: name,
    email,
    phone,
    address,
    city,
    postalCode,
    country,
    notes,
    items,
    subtotal,
  });

  // Best-effort owner alert; never blocks the customer.
  notifyOwner(`New order ${code} — ${money(subtotal)}`, [
    `New order ${code} from ${name}`,
    ...items.map((i) => `${i.name} × ${i.qty} = ${money(i.price * i.qty)}`),
    `Total: ${money(subtotal)}`,
    `WhatsApp: ${phone} · Email: ${email}`,
    `Ship to: ${address}, ${city} ${postalCode}, ${country}`,
    notes ? `Notes: ${notes}` : "",
  ].filter(Boolean)).catch(() => {});

  return Response.json({ ok: true, code });
}
