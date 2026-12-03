"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/components/CartProvider";

const NAV = [
  { href: "/collection", label: "Collection" },
  { href: "/custom-orders", label: "Custom Orders" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { count, wishlist } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(100, (y / h) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="relative z-50 bg-ink px-4 py-2 text-center text-[0.75rem] font-semibold tracking-wide text-goldlt">
        <span className="inline-flex items-center gap-2">
          <span className="animate-twinkle inline-block text-sm">✦</span>
          Handmade in small batches · Order requests welcome · Custom pieces available
          <span className="animate-twinkle inline-block text-sm [animation-delay:1.2s]">✦</span>
        </span>
      </div>
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass shadow-[0_8px_30px_-18px_rgba(8,23,31,0.45)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Munira Resin Art — home">
            <Logo size={44} />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={pathname.startsWith(n.href) ? "page" : undefined}
                className="link-u py-1 text-[0.95rem] font-semibold text-ink/80 transition hover:text-ink"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/collection?fav=1"
              aria-label={`Favourites (${wishlist.length})`}
              className="relative hidden h-11 w-11 place-items-center rounded-full transition hover:bg-ink/5 sm:grid"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-ink" strokeWidth="1.7">
                <path d="M12 21s-7.5-4.6-9.600-9.200C.9 8.400 3 5 6.400 5c2 0 3.700 1.100 5.600 3.200C13.900 6.100 15.600 5 17.600 5 21 5 23.100 8.400 21.600 11.800 19.500 16.400 12 21 12 21Z" strokeLinejoin="round" />
              </svg>
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-rose px-1 text-[0.65rem] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              aria-label={`Shopping bag (${count} items)`}
              className="btn-ink relative flex h-11 items-center gap-2 rounded-full px-4 text-sm"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8">
                <path d="M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
              <span className="hidden sm:inline">Bag</span>
              <span
                key={count}
                className="grid h-5 min-w-5 animate-[pop_0.4s_ease] place-items-center rounded-full bg-goldlt px-1 text-[0.7rem] font-extrabold text-ink"
              >
                {count}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5 lg:hidden"
            >
              <span className="relative block h-3.5 w-6">
                <span className={`absolute left-0 h-0.5 w-6 rounded bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-0.5 w-6 rounded bg-ink transition-all ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-0.5 w-6 rounded bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
        <div className="h-[3px] w-full bg-transparent">
          <div className="h-full bg-gradient-to-r from-lagoon via-goldlt to-rose" style={{ width: `${progress}%` }} />
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-ink transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-center gap-2 px-8 pt-20">
          {[{ href: "/", label: "Home" }, ...NAV, { href: "/collection?fav=1", label: "Favourites" }].map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              style={{ transitionDelay: open ? `${i * 70}ms` : "0ms" }}
              className={`font-display text-4xl font-medium text-pearl transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              <span className="mr-3 text-base text-gold">0{i + 1}</span>
              {n.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
