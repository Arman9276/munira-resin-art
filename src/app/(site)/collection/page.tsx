import type { Metadata } from "next";
import { CollectionView } from "@/components/CollectionView";
import { getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Collection",
  description: "Browse handmade resin wall art, coasters, trays, jewellery, keepsakes and home decor by Munira Resin Art.",
};

export default async function CollectionPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; mood?: string; fav?: string }>;
}) {
  const sp = await searchParams;
  const products = await getProducts();
  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-8 sm:px-6 lg:px-8">
      <div className="relative mb-10 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-lagoon">The collection</p>
        <h1 className="mt-3 font-display text-5xl font-medium leading-none sm:text-7xl">
          Poured, polished, <span className="gold-text italic">yours.</span>
        </h1>
        <p className="mt-5 text-lg text-ink/65">
          Each piece below is handmade and exists once or in tiny batches. Found something you love? Add it to your bag — or ask Munira a question on WhatsApp.
        </p>
      </div>
      <CollectionView
        products={products}
        initialCategory={sp.category ?? ""}
        initialMood={sp.mood ?? ""}
        initialFav={sp.fav === "1"}
      />
    </div>
  );
}
