import nodemailer from "nodemailer";
import { SITE, money, waLink } from "@/lib/config";
import type { Order } from "@/db/schema";

/* ---------------------------------------------------------------- Email -- */

function transporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass: pass.replace(/\s/g, "") },
  });
}

export async function sendEmail(opts: {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const t = transporter();
  if (!t) return { ok: false, error: "Email not configured (GMAIL_USER / GMAIL_APP_PASSWORD)" };
  try {
    await t.sendMail({
      from: `"${SITE.name}" <${process.env.GMAIL_USER}>`,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      text: opts.text,
      replyTo: opts.replyTo ?? SITE.email,
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Email failed" };
  }
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function confirmationEmail(order: Order) {
  const rows = order.items
    .map(
      (i) => `<tr>
        <td style="padding:10px 0;border-bottom:1px solid #efe6d8;color:#0a1a24">${esc(i.name)} <span style="color:#7a8a90">× ${i.qty}</span></td>
        <td style="padding:10px 0;border-bottom:1px solid #efe6d8;text-align:right;color:#0a1a24">${money(i.price * i.qty)}</td></tr>`,
    )
    .join("");
  const wa = SITE.whatsapp ? waLink(`Hi Munira! About my order ${order.code}`) : "";
  const html = `<!doctype html><html><body style="margin:0;background:#f3ebe0;font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:600px;margin:0 auto;padding:24px">
    <div style="background:linear-gradient(135deg,#0a1a24,#0e4a50);border-radius:20px 20px 0 0;padding:32px;text-align:center">
      <div style="font-family:Georgia,serif;font-size:30px;color:#f1d58a;font-style:italic">${esc(SITE.short)}</div>
      <div style="letter-spacing:6px;font-size:11px;color:#9fe3da;margin-top:4px">RESIN ART</div>
    </div>
    <div style="background:#fffdf9;padding:32px;border-radius:0 0 20px 20px">
      <h1 style="font-family:Georgia,serif;font-size:26px;color:#0a1a24;margin:0 0 8px">Your order is confirmed ✨</h1>
      <p style="color:#41555c;line-height:1.6">Hi ${esc(order.customerName)}, thank you for choosing handmade. Your order <b>${esc(order.code)}</b> has been confirmed and Munira has started preparing it.</p>
      <table style="width:100%;border-collapse:collapse;margin:20px 0">${rows}
        <tr><td style="padding:14px 0;font-weight:bold;color:#0a1a24">Items total</td><td style="padding:14px 0;text-align:right;font-weight:bold;color:#0a1a24">${money(order.subtotal)}</td></tr>
      </table>
      <p style="color:#41555c;line-height:1.6;font-size:14px"><b>Delivering to:</b><br>${esc(order.address)}, ${esc(order.city)} ${esc(order.postalCode)}, ${esc(order.country)}</p>
      <p style="color:#41555c;line-height:1.6;font-size:14px">Shipping cost, payment details and the estimated delivery date will be shared with you personally by Munira on WhatsApp or email. Every piece is handmade, so small natural variations make yours one of a kind.</p>
      ${wa ? `<p style="text-align:center;margin:28px 0"><a href="${wa}" style="background:#0a1a24;color:#f1d58a;text-decoration:none;padding:14px 26px;border-radius:999px;font-weight:bold">Chat with Munira on WhatsApp</a></p>` : ""}
      <p style="color:#7a8a90;font-size:12px;line-height:1.5;margin-top:24px">Questions? Reply to this email or write to ${esc(SITE.email)}.<br>${esc(SITE.name)} · ${esc(SITE.owner)}</p>
    </div>
  </div></body></html>`;
  const text = `Hi ${order.customerName},\n\nYour order ${order.code} is confirmed.\n\n${order.items
    .map((i) => `- ${i.name} x${i.qty}: ${money(i.price * i.qty)}`)
    .join("\n")}\n\nItems total: ${money(order.subtotal)}\n\nMunira will share shipping cost, payment details and the delivery estimate personally.\n\n— ${SITE.name}`;
  return { html, text, subject: `Order ${order.code} confirmed — ${SITE.name}` };
}

export async function notifyOwner(subject: string, lines: string[]) {
  const to = process.env.GMAIL_USER || SITE.email;
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px">${lines
    .map((l) => `<p style="margin:6px 0;color:#0a1a24">${esc(l)}</p>`)
    .join("")}<p style="color:#7a8a90;font-size:12px">Open the admin panel at /admin to manage this.</p></div>`;
  return sendEmail({ to, subject, html, text: lines.join("\n") });
}

/* ------------------------------------------------------------- WhatsApp -- */

export function normalizePhone(phone: string) {
  return phone.replace(/[^\d]/g, "").replace(/^00/, "");
}

export function confirmationWhatsAppText(order: Order) {
  return (
    `Hi ${order.customerName}! ✨ Your order ${order.code} with ${SITE.name} is confirmed.\n\n` +
    order.items.map((i) => `• ${i.name} × ${i.qty} — ${money(i.price * i.qty)}`).join("\n") +
    `\n\nItems total: ${money(order.subtotal)}\n` +
    `I'll share shipping cost, payment details and delivery time here shortly. Thank you for supporting handmade! 💙\n— Munira`
  );
}

/**
 * Sends the confirmation through the free WhatsApp Cloud API (Meta) when it is
 * configured. If it is not configured, the admin panel falls back to a one-tap
 * wa.me link that opens WhatsApp with the message pre-filled.
 */
export async function sendWhatsApp(order: Order): Promise<{ ok: boolean; error?: string; skipped?: boolean }> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneId) return { ok: false, skipped: true, error: "WhatsApp Cloud API not configured" };

  const to = normalizePhone(order.phone);
  const template = process.env.WHATSAPP_TEMPLATE_NAME;
  const body = template
    ? {
        messaging_product: "whatsapp",
        to,
        type: "template",
        template: {
          name: template,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en" },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: order.customerName },
                { type: "text", text: order.code },
                { type: "text", text: money(order.subtotal) },
              ],
            },
          ],
        },
      }
    : {
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: { body: confirmationWhatsAppText(order) },
      };

  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const j = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
      return { ok: false, error: j?.error?.message || `WhatsApp API ${res.status}` };
    }
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "WhatsApp failed" };
  }
}
