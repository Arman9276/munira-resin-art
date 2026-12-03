import Image from "next/image";
import Link from "next/link";
import { MoodPicker } from "@/components/MoodPicker";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { getFeatured, getProducts } from "@/lib/data";
import { SITE, waLink } from "@/lib/config";

export const dynamic = "force-dynamic";

const CATS = [
  { name: "Wall Art", img: "/products/wall-art.svg", span: "sm:col-span-2 sm:row-span-2", note: "Statement panels" },
  { name: "Coasters & Trays", img: "/products/flower-coasters.svg", span: "", note: "For your table" },
  { name: "Jewellery", img: "/products/pendant.svg", span: "", note: "Wear the wave" },
  { name: "Keepsakes", img: "/products/memory-frame.svg", span: "", note: "Preserve moments" },
  { name: "Home Decor", img: "/products/geode-clock.svg", span: "", note: "Clocks & signs" },
];

const STEPS = [
  { n: "01", t: "Dream & design", d: "We pick a palette together — or I follow my mood — and sketch how the colours should flow." },
  { n: "02", t: "Pigment & pour", d: "Resin is tinted by hand, layered and guided with heat, so every wave and cell is unrepeatable." },
  { n: "03", t: "Cure & rest", d: "Each piece rests for 24–72 hours while it hardens into its glassy, glossy finish." },
  { n: "04", t: "Polish & pack", d: "Edges are sanded and polished, then wrapped with care for a safe journey to you." },
];

const FAQ = [
  { q: "Is every piece really handmade?", a: "Yes. Every item is poured, cured and finished by hand by Munira. Because of that, colours and patterns can differ slightly from the photos — no two are exactly alike." },
  { q: "Can I order a custom design or colours?", a: "Absolutely. Send us your idea on WhatsApp or through the custom-order form. We reply with options, a price and a timeline before anything is poured." },
  { q: "How do I pay?", a: "After you place an order request, Munira confirms availability and sends payment details personally on WhatsApp or email. Nothing is charged on this website." },
  { q: "How long does it take?", a: "Ready pieces usually ship within a few days of confirmation. Made-to-order pieces take 7–10 days; memory frames take 4–6 weeks as flowers need to dry." },
  { q: "How do I look after resin art?", a: "Wipe with a soft damp cloth and keep away from long direct sunlight and high heat. See our full care guide for details." },
];

export default async function HomePage() {
  const [featured, all] = await Promise.all([getFeatured(4), getProducts()]);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-[28rem] w-[28rem] animate-morph bg-gradient-to-br from-seafoam/60 to-lagoon/20 blur-2xl" />
        <div className="pointer-events-none absolute -right-24 top-40 -z-10 h-[26rem] w-[26rem] animate-morph bg-gradient-to-br from-blush/70 to-goldlt/40 blur-2xl [animation-delay:-6s]" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pb-24 lg:pt-14">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-deep backdrop-blur">
                <span className="h-2 w-2 animate-pulse rounded-full bg-lagoon" /> Handmade resin art studio
              </span>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="mt-6 font-display text-[clamp(2.8rem,8vw,6.2rem)] font-medium leading-[0.95] tracking-tight text-ink">
                Liquid colour,
                <br />
                <span className="gold-text italic">caught forever.</span>
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
                Ocean-wave wall art, geode clocks, pressed-flower coasters and keepsakes — poured one at a time by{" "}
                <b className="text-ink">Munira Gilani</b>. Pieces you will want to touch, gift and keep.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/collection" className="btn-gold rounded-full px-8 py-4 text-base">
                  Explore the collection
                </Link>
                {SITE.whatsapp ? (
                  <a
                    href={waLink("Hi Munira! I'd like to enquire about your resin art.") ?? "/contact"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost rounded-full px-7 py-4 text-base text-deep"
                  >
                    Enquire on WhatsApp
                  </a>
                ) : (
                  <Link href="/contact" className="btn-ghost rounded-full px-7 py-4 text-base text-deep">
                    Send an enquiry
                  </Link>
                )}
              </div>
            </Reveal>
            <Reveal delay={480}>
              <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-ink/70">
                {["100% handmade", "Custom colours & names", "Careful gift packing"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-lagoon text-[0.65rem] text-white">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal variant="zoom" delay={200} className="relative mx-auto w-full max-w-md lg:col-span-5">
            <div className="absolute -inset-6 animate-morph bg-gradient-to-br from-gold/30 via-transparent to-lagoon/30 blur-xl" />
            <div className="relative mx-auto aspect-[4/5.4] w-[88%] animate-float-slow">
              <div className="arch absolute inset-0 overflow-hidden border-[6px] border-white shadow-[0_40px_80px_-30px_rgba(8,23,31,0.6)]">
                <Image src="/products/hero.svg" alt="Illustrative teal and gold resin wave artwork preview" fill priority sizes="(max-width:1024px) 80vw, 36vw" className="object-cover" />
                <span className="absolute bottom-4 left-4 rounded-full bg-ink/75 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider text-pearl backdrop-blur">Illustrative preview</span>
              </div>
            </div>
            <div className="absolute -left-2 bottom-12 h-28 w-28 animate-float overflow-hidden rounded-full border-4 border-white shadow-2xl sm:-left-8 sm:h-32 sm:w-32">
              <Image src="/products/pendant.svg" alt="Resin pendant" fill sizes="130px" className="object-cover" />
            </div>
            <div className="absolute -right-1 top-24 h-24 w-24 animate-float overflow-hidden rounded-[1.6rem] border-4 border-white shadow-2xl [animation-delay:-3s] sm:-right-6 sm:h-28 sm:w-28">
              <Image src="/products/keychains.svg" alt="Galaxy resin keychains" fill sizes="120px" className="object-cover" />
            </div>
            <div className="absolute -right-2 bottom-2 grid h-28 w-28 place-items-center sm:-right-8">
              <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slow">
                <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
                <circle cx="60" cy="60" r="58" fill="#08171f" />
                <text fontSize="10.5" fontWeight="800" letterSpacing="3.2" fill="#f1d58a">
                  <textPath href="#circ">ONE OF A KIND • POURED BY HAND •</textPath>
                </text>
              </svg>
              <span className="relative text-2xl text-goldlt">✦</span>
            </div>
            <span className="animate-twinkle absolute left-4 top-6 text-2xl text-gold">✦</span>
            <span className="animate-twinkle absolute right-10 top-0 text-lg text-lagoon [animation-delay:1s]">✦</span>
          </Reveal>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden bg-ink py-4" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-xl italic text-goldlt/90">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-10">
              {["Ocean wall art", "Geode clocks", "Pressed flowers", "Gold-leaf trays", "Custom name plates", "Memory frames", "Galaxy keychains", "Wearable resin"].map((t) => (
                <span key={t + k} className="flex items-center gap-10">
                  {t} <span className="text-lagoon">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* MOOD PICKER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-lagoon">Find your piece</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">What mood are you in today?</h2>
          <p className="mt-4 text-ink/60">Tap a feeling and we will show the pieces that match it.</p>
        </Reveal>
        <Reveal className="mt-10" delay={120}>
          <MoodPicker products={all} />
        </Reveal>
      </section>

      {/* FEATURED */}
      <section className="relative bg-sand/70 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-lagoon">Studio favourites</p>
              <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Fresh from the pour</h2>
            </div>
            <Link href="/collection" className="link-u pb-1 font-bold text-deep">View everything →</Link>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 110}>
                <ProductCard p={p} priority={i < 2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES BENTO */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-lagoon">Browse by craft</p>
          <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Something for every corner of life</h2>
          <p className="mt-3 text-sm text-ink/50">Illustrative previews — your own product photographs can be uploaded through the admin dashboard.</p>
        </Reveal>
        <div className="mt-12 grid auto-rows-[220px] gap-4 sm:grid-cols-4 sm:auto-rows-[200px]">
          {CATS.map((c, i) => (
            <Reveal key={c.name} delay={i * 90} variant="zoom" className={c.span}>
              <Link
                href={`/collection?category=${encodeURIComponent(c.name)}`}
                className="img-zoom group relative block h-full overflow-hidden rounded-[1.75rem]"
              >
                <Image src={c.img} alt={c.name} fill sizes="(max-width:640px) 100vw, 40vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-pearl">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-goldlt">{c.note}</p>
                    <h3 className="font-display text-2xl">{c.name}</h3>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20 backdrop-blur transition group-hover:translate-x-1 group-hover:bg-goldlt group-hover:text-ink">→</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="grain relative isolate overflow-hidden bg-deep py-20 text-pearl lg:py-28">
        <div className="pointer-events-none absolute -right-20 top-10 -z-10 h-96 w-96 animate-morph bg-lagoon/25 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal variant="left">
            <div className="relative">
              <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 sm:aspect-[5/5]">
                <Image src="/products/studio.svg" alt="Illustrative resin studio scene" fill sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" />
              </div>
              <div className="glass-dark absolute -bottom-5 right-4 max-w-[15rem] rounded-2xl border border-white/10 p-4 text-sm sm:-right-5">
                <p className="font-display text-lg italic text-goldlt">“No two pours are ever the same.”</p>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Behind the scenes</p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">How a piece is born</h2>
            </Reveal>
            <ol className="mt-10 space-y-6">
              {STEPS.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 110} className="flex gap-5">
                  <span className="gold-text font-display text-4xl italic">{s.n}</span>
                  <div>
                    <h3 className="text-lg font-bold">{s.t}</h3>
                    <p className="mt-1 text-pearl/65">{s.d}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* PROMISES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { i: "🌊", t: "Truly one of a kind", d: "Fluid art cannot be copied. Your piece is the only one with its exact flow of colour." },
            { i: "💬", t: "Talk to the maker", d: "Ask questions, share a reference and plan a custom piece directly with the maker." },
            { i: "🎁", t: "Gift-ready packing", d: "Every order is wrapped with care, and you can ask for a handwritten note for the person you are gifting." },
          ].map((c, k) => (
            <Reveal key={c.t} delay={k * 120}>
              <div className="resin-card h-full p-8">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-seafoam/60 to-goldlt/60 text-2xl">{c.i}</div>
                <h3 className="mt-5 font-display text-2xl">{c.t}</h3>
                <p className="mt-2 text-ink/65">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CUSTOM CTA */}
      <section className="px-4 sm:px-6 lg:px-8">
        <Reveal variant="zoom" className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ink via-deep to-[#0e5a5a] p-8 text-pearl sm:p-14">
          <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 animate-morph bg-gold/30 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-goldlt">Made for you</p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">
                Have an idea? <span className="gold-text italic">Let&apos;s pour it.</span>
              </h2>
              <p className="mt-4 max-w-xl text-pearl/70">
                Name plates, wedding-flower frames, gifts in your favourite colours, coasters for a new home — tell us what you imagine.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link href="/custom-orders" className="btn-gold rounded-full px-8 py-4 text-center">Start a custom order</Link>
              {SITE.whatsapp ? (
                <a href={waLink("Hi Munira! I'd like a custom resin piece.") ?? "/contact"} target="_blank" rel="noopener noreferrer" className="btn-ghost rounded-full px-8 py-4 text-center text-pearl">
                  Ask on WhatsApp
                </a>
              ) : (
                <Link href="/contact" className="btn-ghost rounded-full px-8 py-4 text-center text-pearl">
                  Send a message
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-lagoon">Good to know</p>
          <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Questions, answered</h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 70}>
              <details className="group rounded-2xl border border-ink/10 bg-white p-5 open:shadow-lg">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-lg transition group-open:rotate-45 group-open:bg-goldlt">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink/65">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
