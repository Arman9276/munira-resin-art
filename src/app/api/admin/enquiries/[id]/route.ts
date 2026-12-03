import { eq } from "drizzle-orm";
import { db } from "@/db";
import { ensureReady } from "@/db/bootstrap";
import { enquiries } from "@/db/schema";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, ctx: Ctx) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await ctx.params).id);
  const body = (await req.json().catch(() => ({}))) as { status?: string };
  const status = body.status === "replied" ? "replied" : "new";
  await ensureReady();
  const row = (await db.update(enquiries).set({ status }).where(eq(enquiries.id, id)).returning())[0];
  return Response.json({ ok: true, enquiry: row });
}

export async function DELETE(_req: Request, ctx: Ctx) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await ctx.params).id);
  await ensureReady();
  await db.delete(enquiries).where(eq(enquiries.id, id));
  return Response.json({ ok: true });
}
