import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";
import { getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/collection", "/custom-orders", "/about", "/contact", "/care-guide", "/shipping-returns", "/terms", "/privacy"].map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: new Date(),
  }));
  let products: MetadataRoute.Sitemap = [];
  try {
    products = (await getProducts()).map((p) => ({ url: `${SITE.url}/product/${p.slug}`, lastModified: p.createdAt }));
  } catch {}
  return [...pages, ...products];
}
