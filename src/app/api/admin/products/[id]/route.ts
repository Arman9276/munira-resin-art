import { eq } from "drizzle-orm";
import { db } from "@/db";
import { ensureReady } from "@/db/bootstrap";
import { products } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { parseProduct } from "@/lib/product-input";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, ctx: Ctx) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await ctx.params).id);
  const parsed = parseProduct(await req.json().catch(() => ({})));
  if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 400 });
  await ensureReady();
  const row = (await db.update(products).set(parsed.value).where(eq(products.id, id)).returning())[0];
  if (!row) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ ok: true, product: row });
}

export async function DELETE(_req: Request, ctx: Ctx) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await ctx.params).id);
  await ensureReady();
  await db.delete(products).where(eq(products.id, id));
  return Response.json({ ok: true });
}
