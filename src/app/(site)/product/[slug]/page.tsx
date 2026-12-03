import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductView } from "@/components/ProductView";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/config";
import { getProductBySlug, getRelated } from "@/lib/data";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return { title: "Not found" };
  return {
    title: p.name,
    description: p.shortDescription || p.description.slice(0, 150),
    openGraph: { images: p.images[0] ? [p.images[0]] : undefined },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) notFound();
  const related = await getRelated(p, 4);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.images.map((i) => (i.startsWith("http") ? i : `${SITE.url}${i}`)),
    brand: { "@type": "Brand", name: SITE.name },
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: SITE.currencyCode,
      availability: p.madeToOrder || p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav className="mb-6 text-sm text-ink/50" aria-label="Breadcrumb">
        <Link href="/" className="link-u">Home</Link> / <Link href="/collection" className="link-u">Collection</Link> /{" "}
        <span className="text-ink">{p.name}</span>
      </nav>
      <ProductView p={p} />
      {related.length > 0 && (
        <section className="mt-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-lagoon">Keep exploring</p>
            <h2 className="mt-2 font-display text-4xl font-medium">You may also fall for</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r, i) => (
              <Reveal key={r.id} delay={i * 90}>
                <ProductCard p={r} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
