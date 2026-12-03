import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { SITE, waLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "Custom Orders",
  description: "Commission a custom resin piece: name plates, memory frames, coasters and gifts in your colours.",
};

const IDEAS = [
  { img: "/products/name-plate.svg", t: "Name plates", d: "Names, quotes or house numbers in gold." },
  { img: "/products/memory-frame.svg", t: "Memory frames", d: "Wedding or milestone flowers, preserved." },
  { img: "/products/flower-coasters.svg", t: "Coaster sets", d: "Your favourite flowers or colour palette." },
];

export default function CustomPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-lagoon">Made for you</p>
        <h1 className="mt-3 font-display text-5xl font-medium leading-none sm:text-7xl">
          Your idea, <span className="gold-text italic">poured.</span>
        </h1>
        <p className="mt-5 text-lg text-ink/65">
          Tell us what you imagine. We reply with options, a price and a timeline — you approve before anything is made.
        </p>
        <p className="mt-3 text-sm text-ink/50">The examples below are illustrative previews. Your finished piece will be made to the colours and details agreed with you.</p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {IDEAS.map((i, k) => (
          <Reveal key={i.t} delay={k * 100} variant="zoom">
            <div className="img-zoom group relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
              <Image src={i.img} alt={i.t} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              <div className="absolute bottom-0 p-5 text-pearl">
                <h3 className="font-display text-2xl">{i.t}</h3>
                <p className="text-sm text-pearl/75">{i.d}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <Reveal variant="left">
          <h2 className="font-display text-3xl">How it works</h2>
          <ol className="mt-6 space-y-5">
            {[
              ["Share your idea", "Colours, size, occasion, any reference photos (you can send those on WhatsApp)."],
              ["Get a quote", "Munira replies with a price, the timeline and a preview where possible."],
              ["Approve & pay", "Payment details are shared personally once you are happy. Work begins after payment."],
              ["Poured & delivered", "Typical lead time is 7–10 days; memory frames take 4–6 weeks."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink font-bold text-goldlt">{i + 1}</span>
                <div><b>{t}</b><p className="text-ink/65">{d}</p></div>
              </li>
            ))}
          </ol>
          {SITE.whatsapp ? (
            <a href={waLink("Hi Munira! I'd like to discuss a custom resin piece.") ?? "/contact"} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex h-14 items-center rounded-full bg-[#25D366] px-8 font-bold text-white shadow-lg transition hover:-translate-y-0.5">
              Or send reference photos on WhatsApp
            </a>
          ) : (
            <a href="/contact" className="mt-8 inline-flex h-14 items-center rounded-full bg-ink px-8 font-bold text-goldlt shadow-lg transition hover:-translate-y-0.5">
              Send reference details
            </a>
          )}
          <p className="mt-4 text-sm text-ink/50">Custom pieces are made specially for you and are non-refundable once work begins (see Shipping & Returns).</p>
        </Reveal>
        <Reveal variant="right" delay={120}>
          <EnquiryForm kind="custom" placeholder="What would you like us to make? Size, colours, occasion, deadline…" />
        </Reveal>
      </div>
    </div>
  );
}
