import { db } from "@/db";
import { ensureReady } from "@/db/bootstrap";
import { products } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { parseProduct } from "@/lib/product-input";
import { slugify } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = parseProduct(await req.json().catch(() => ({})));
  if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 400 });
  await ensureReady();
  const base = slugify(parsed.value.name);
  const slug = `${base}-${Math.random().toString(36).slice(2, 6)}`;
  const row = (await db.insert(products).values({ ...parsed.value, slug }).returning())[0];
  return Response.json({ ok: true, product: row });
}
