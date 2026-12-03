import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Resin Care Guide" };

const TIPS = [
  { i: "🧽", t: "Clean gently", d: "Wipe with a soft, damp microfibre cloth. Avoid abrasive pads, alcohol and harsh cleaners — they dull the gloss." },
  { i: "☀️", t: "Mind the sun", d: "Long exposure to direct sunlight can slowly yellow resin and fade pigments. Hang or place pieces away from strong windows." },
  { i: "🔥", t: "Keep it cool", d: "Avoid heat above about 50 °C. Do not put hot pans or dishes straight onto trays and coasters; warm cups are fine." },
  { i: "💧", t: "Skip the dishwasher", d: "Hand-wipe only. Do not soak or submerge. Remove jewellery before swimming, showering or sleeping." },
  { i: "🍽️", t: "Decorative, not for food", d: "Unless a product page says it is food-safe, place food on parchment or a plate rather than directly on resin." },
  { i: "📦", t: "Store safely", d: "Keep pieces flat or wrapped in soft cloth. Avoid stacking heavy items on top, and keep small items away from young children." },
];

export default function CareGuide() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-lagoon">Care guide</p>
        <h1 className="mt-3 font-display text-5xl font-medium leading-none sm:text-6xl">Keep it <span className="gold-text italic">glowing.</span></h1>
        <p className="mt-5 text-lg text-ink/65">With a little care, resin art stays glossy for years. Six simple habits:</p>
      </Reveal>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {TIPS.map((t, k) => (
          <Reveal key={t.t} delay={k * 80}>
            <div className="resin-card h-full p-7">
              <div className="text-3xl">{t.i}</div>
              <h3 className="mt-3 font-display text-2xl">{t.t}</h3>
              <p className="mt-2 text-ink/65">{t.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
