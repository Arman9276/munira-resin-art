import { db } from "@/db";
import { ensureReady } from "@/db/bootstrap";
import { enquiries } from "@/db/schema";
import { clientIp, rateLimit } from "@/lib/auth";
import { notifyOwner } from "@/lib/notify";

export const dynamic = "force-dynamic";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  if (!rateLimit(`enq:${clientIp(req)}`, 6, 10 * 60 * 1000)) {
    return Response.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  // Honeypot for bots
  if (str(body.website, 50)) return Response.json({ ok: true });

  const name = str(body.name, 120);
  const email = str(body.email, 200).toLowerCase();
  const phone = str(body.phone, 30);
  const message = str(body.message, 3000);
  const kind = body.kind === "custom" ? "custom" : "general";

  if (!name || message.length < 5) {
    return Response.json({ error: "Please add your name and a short message." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (body.consent !== true) {
    return Response.json({ error: "Please accept the Privacy Policy to continue." }, { status: 400 });
  }

  await ensureReady();
  await db.insert(enquiries).values({ name, email, phone, kind, message });
  notifyOwner(`New ${kind === "custom" ? "custom order" : ""} enquiry from ${name}`, [
    `From: ${name} <${email}>${phone ? ` · ${phone}` : ""}`,
    message,
  ]).catch(() => {});

  return Response.json({ ok: true });
}
