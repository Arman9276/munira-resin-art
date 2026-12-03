import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Meet Munira Gilani, the maker behind Munira Resin Art.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal variant="left">
          <LogoMark size={72} className="animate-float" />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-lagoon">Our story</p>
          <h1 className="mt-3 font-display text-5xl font-medium leading-none sm:text-6xl">
            Made slowly, <span className="gold-text italic">on purpose.</span>
          </h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/70">
            <p>
              {SITE.name} is a small, independent studio run by <b className="text-ink">{SITE.owner}</b>. Every coaster, clock, pendant and wall panel starts as clear liquid and a handful of pigments — and ends as something you can hold and keep.
            </p>
            <p>
              We work in small batches, never from a factory mould. That means each piece carries its own pattern of waves, cells and gold veins, and you may well own the only one like it.
            </p>
            <p>
              We believe in honest descriptions and clear communication: what you see is what we make, we tell you when something is made to order, and you can always talk directly to the maker.
            </p>
          </div>
          <Link href="/collection" className="btn-gold mt-8 inline-block rounded-full px-8 py-4">See the collection</Link>
        </Reveal>
        <Reveal variant="right" delay={150}>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-4 animate-morph bg-gradient-to-br from-seafoam/60 to-blush/60 blur-2xl" />
            <div className="arch relative aspect-[4/5] overflow-hidden border-[6px] border-white shadow-2xl">
              <Image src="/products/studio.svg" alt="Illustrative resin studio scene" fill sizes="(max-width:1024px) 90vw, 40vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-sand/70 py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            ["Honest materials", "Epoxy resin, mica pigments, real dried flowers and gold-tone leaf. We describe each piece truthfully, including how to care for it."],
            ["Mindful making", "We pour only what we can finish well, keep offcuts for small items and reuse packaging where possible."],
            ["Human service", "Message us any time. You will talk to the person who makes your piece."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 110}>
              <div className="resin-card h-full p-8">
                <h3 className="font-display text-2xl">{t}</h3>
                <p className="mt-3 text-ink/65">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
