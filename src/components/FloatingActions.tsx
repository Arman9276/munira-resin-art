"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ProductCard";
import { SITE, waLink } from "@/lib/config";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed bottom-5 right-4 z-[60] flex flex-col items-center gap-3 sm:right-6">
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`grid h-11 w-11 place-items-center rounded-full bg-ink text-goldlt shadow-xl transition-all duration-500 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2.2">
          <path d="M6 14l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {SITE.whatsapp && (
        <a
          href={waLink("Hi Munira! I found your resin art website and would like to enquire.") ?? "/contact"}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.8)] transition hover:scale-110"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.6s]" />
          <WhatsAppIcon className="relative h-7 w-7" />
          <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-ink px-4 py-2 text-xs font-bold text-pearl opacity-0 transition group-hover:opacity-100 sm:block">
            Enquire on WhatsApp
          </span>
        </a>
      )}
    </div>
  );
}
