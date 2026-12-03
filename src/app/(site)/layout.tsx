import type { ReactNode } from "react";
import { CartProvider } from "@/components/CartProvider";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <Header />
      <main className="page-in">{children}</main>
      <Footer />
      <FloatingActions />
    </CartProvider>
  );
}
