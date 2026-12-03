// Central site configuration. Values come from environment variables so the
// owner can change them without touching code.

export const SITE = {
  name: "Munira Resin Art",
  short: "Munira",
  owner: "Munira Gilani",
  tagline: "Poured by hand. Kept forever.",
  description:
    "Handmade epoxy resin art by Munira Gilani — ocean wall art, geode clocks, pressed-flower coasters, jewellery and custom keepsakes, poured one at a time.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  // digits only, with country code, e.g. 919876543210
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  currency: process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "$",
  currencyCode: process.env.NEXT_PUBLIC_CURRENCY_CODE || "USD",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "",
  country: process.env.NEXT_PUBLIC_BUSINESS_COUNTRY || "",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // Public URL for the exact source version deployed (required before public launch).
  sourceCodeUrl: process.env.NEXT_PUBLIC_SOURCE_CODE_URL || "",
};

export function money(n: number) {
  return `${SITE.currency}${n.toLocaleString("en-US")}`;
}

export function waLink(text: string, phone?: string): string | null {
  const number = (phone ?? SITE.whatsapp).replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export const CATEGORIES = [
  "Wall Art",
  "Coasters & Trays",
  "Jewellery",
  "Keepsakes",
  "Home Decor",
  "Keychains",
] as const;

export const MOODS = [
  { id: "ocean", label: "Ocean Calm", hint: "Teal waves & sea-foam", color: "#1fb5a8" },
  { id: "gold", label: "Golden Hour", hint: "Gold leaf & blush", color: "#d4a64a" },
  { id: "floral", label: "Pressed Petals", hint: "Real flowers, forever", color: "#e8a5a0" },
  { id: "galaxy", label: "Midnight Galaxy", hint: "Amethyst & stardust", color: "#8b7bd8" },
] as const;

export const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "shipped",
  "delivered",
  "cancelled",
] as const;
