import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { ensureReady } from "@/db/bootstrap";
import { orders, products } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { ORDER_STATUSES, waLink } from "@/lib/config";
import { confirmationEmail, confirmationWhatsAppText, normalizePhone, sendEmail, sendWhatsApp } from "@/lib/notify";

export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await ctx.params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId)) return Response.json({ error: "Bad id" }, { status: 400 });
  const body = (await req.json().catch(() => ({}))) as { action?: string; status?: string };

  await ensureReady();
  const rows = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
  const order = rows[0];
  if (!order) return Response.json({ error: "Order not found" }, { status: 404 });

  if (body.action === "confirm" || body.action === "resend") {
    const firstConfirm = order.status === "pending";
    const confirmed = firstConfirm
      ? (
          await db
            .update(orders)
            .set({ status: "confirmed", confirmedAt: new Date() })
            .where(eq(orders.id, orderId))
            .returning()
        )[0]
      : order;

    // Reduce stock only on the first confirmation, never below zero.
    if (firstConfirm) {
      for (const item of confirmed.items) {
        await db
          .update(products)
          .set({ stock: sql`GREATEST(${products.stock} - ${item.qty}, 0)` })
          .where(eq(products.id, item.productId));
      }
    }

    const mail = confirmationEmail(confirmed);
    const [emailRes, waRes] = await Promise.all([
      sendEmail({ to: confirmed.email, ...mail }),
      sendWhatsApp(confirmed),
    ]);
    const updated = (
      await db
        .update(orders)
        .set({
          emailStatus: emailRes.ok ? "sent" : "failed",
          whatsappStatus: waRes.ok ? "sent" : waRes.skipped ? "manual" : "failed",
        })
        .where(eq(orders.id, orderId))
        .returning()
    )[0];

    return Response.json({
      ok: true,
      order: updated,
      email: emailRes,
      whatsapp: waRes,
      whatsappLink: waLink(confirmationWhatsAppText(updated), normalizePhone(updated.phone)),
    });
  }

  if (body.action === "status" && body.status && (ORDER_STATUSES as readonly string[]).includes(body.status)) {
    const updated = (await db.update(orders).set({ status: body.status }).where(eq(orders.id, orderId)).returning())[0];
    return Response.json({ ok: true, order: updated });
  }

  if (body.action === "delete") {
    await db.delete(orders).where(eq(orders.id, orderId));
    return Response.json({ ok: true });
  }

  return Response.json({ error: "Unknown action" }, { status: 400 });
}
