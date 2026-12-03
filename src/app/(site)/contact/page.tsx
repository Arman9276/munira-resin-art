import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { SITE, waLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Munira Resin Art by email or the enquiry form. Questions, orders and custom requests welcome.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal variant="left">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-lagoon">Say hello</p>
          <h1 className="mt-3 font-display text-5xl font-medium leading-none sm:text-6xl">
            Let&apos;s <span className="gold-text italic">talk resin.</span>
          </h1>
          <p className="mt-5 text-lg text-ink/65">
            Questions about a piece, shipping to your country, or a gift idea? {SITE.whatsapp ? "The fastest way to reach Munira is WhatsApp." : "Send an enquiry below or email Munira directly."}
          </p>
          <div className="mt-8 space-y-4">
            {SITE.whatsapp && (
              <a href={waLink("Hi Munira! I have a question.") ?? `mailto:${SITE.email}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-3xl bg-[#25D366] p-5 font-bold text-white shadow-lg transition hover:-translate-y-1">
                <span className="text-2xl">💬</span>
                <span>Chat on WhatsApp<span className="block text-sm font-medium opacity-90">Usually the quickest reply</span></span>
              </a>
            )}
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 rounded-3xl bg-white p-5 font-bold shadow-lg transition hover:-translate-y-1">
              <span className="text-2xl">✉️</span>
              <span className="break-all">{SITE.email}<span className="block text-sm font-medium text-ink/55">We reply within 1–2 working days</span></span>
            </a>
            {SITE.address && (
              <div className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-lg">
                <span className="text-2xl">📍</span><span>{SITE.address}</span>
              </div>
            )}
          </div>
        </Reveal>
        <Reveal variant="right" delay={150}>
          <EnquiryForm kind="general" placeholder="Hi Munira, I'd love to know about…" />
        </Reveal>
      </div>
    </div>
  );
}
