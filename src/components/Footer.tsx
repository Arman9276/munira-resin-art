import Link from "next/link";
import { Logo } from "@/components/Logo";
import { LicenseNotice } from "@/components/LicenseNotice";
import { SITE, waLink } from "@/lib/config";

export function Footer() {
  return (
    <footer className="grain relative mt-24 overflow-hidden bg-ink text-pearl/80">
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 animate-morph bg-lagoon/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 animate-morph bg-gold/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="dark" size={52} />
            <p className="mt-6 max-w-sm font-display text-2xl italic leading-snug text-pearl">
              “Every piece is a moment of liquid colour, caught and kept forever.”
            </p>
            <p className="mt-3 text-sm text-pearl/60">— {SITE.owner}, maker & founder</p>
            {SITE.whatsapp ? (
              <a
                href={waLink("Hi Munira! I'd love to know more about your resin art.") ?? `mailto:${SITE.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm"
              >
                Chat on WhatsApp
              </a>
            ) : (
              <a href={`mailto:${SITE.email}`} className="btn-gold mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm">
                Email Munira
              </a>
            )}
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Shop</h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link className="link-u" href="/collection">All collection</Link></li>
              <li><Link className="link-u" href="/collection?category=Wall+Art">Wall art</Link></li>
              <li><Link className="link-u" href="/collection?category=Coasters+%26+Trays">Coasters & trays</Link></li>
              <li><Link className="link-u" href="/collection?category=Jewellery">Jewellery</Link></li>
              <li><Link className="link-u" href="/custom-orders">Custom orders</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Help</h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link className="link-u" href="/track">Track my order</Link></li>
              <li><Link className="link-u" href="/shipping-returns">Shipping & returns</Link></li>
              <li><Link className="link-u" href="/care-guide">Care guide</Link></li>
              <li><Link className="link-u" href="/contact">Contact</Link></li>
              <li><Link className="link-u" href="/about">Our story</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Say hello</h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a className="link-u break-all" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              {SITE.whatsapp && <li>WhatsApp: +{SITE.whatsapp}</li>}
              {SITE.address && <li>{SITE.address}</li>}
              {SITE.instagram && (
                <li>
                  <a className="link-u" href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                </li>
              )}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-pearl/50">
              Each piece is handmade, so colours and patterns may vary slightly from photos. That is what makes yours unique.
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <LicenseNotice inverted />
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-pearl/50">
            <Link className="link-u" href="/terms">Terms & Conditions</Link>
            <Link className="link-u" href="/privacy">Privacy Policy</Link>
            <Link className="link-u" href="/shipping-returns">Shipping & Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
