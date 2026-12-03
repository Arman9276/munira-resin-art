import { desc } from "drizzle-orm";
import { db } from "@/db";
import { ensureReady } from "@/db/bootstrap";
import { enquiries, orders, products } from "@/db/schema";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  await ensureReady();
  const [o, p, e] = await Promise.all([
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(500),
    db.select().from(products).orderBy(desc(products.createdAt)),
    db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(500),
  ]);
  return Response.json({ orders: o, products: p, enquiries: e });
}
