import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Your Bag", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-8 sm:px-6 lg:px-8">
      <h1 className="mb-10 font-display text-5xl font-medium sm:text-6xl">Your bag</h1>
      <CartView />
    </div>
  );
}
