import crypto from "node:crypto";
import sharp from "sharp";
import { db } from "@/db";
import { ensureReady } from "@/db/bootstrap";
import { images } from "@/db/schema";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return Response.json({ error: "No file" }, { status: 400 });
  if (file.size > 12 * 1024 * 1024) return Response.json({ error: "Image too large (max 12 MB)" }, { status: 400 });
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
    return Response.json({ error: "Use a JPG, PNG or WebP image" }, { status: 400 });
  }
  try {
    // Resize + convert to WebP: much faster pages for visitors.
    const data = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    const id = crypto.randomBytes(9).toString("base64url");
    await ensureReady();
    await db.insert(images).values({ id, mime: "image/webp", data });
    return Response.json({ ok: true, url: `/api/images/${id}` });
  } catch {
    return Response.json({ error: "Could not process that image" }, { status: 400 });
  }
}
