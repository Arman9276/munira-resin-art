// Starter collection. Edit or delete these from the admin panel at any time.
// Prices are sample values — set your own in Admin → Products.

export type SeedProduct = {
  slug: string;
  name: string;
  category: string;
  mood: string;
  price: number;
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  details: string;
  images: string[];
  stock: number;
  featured: boolean;
  madeToOrder: boolean;
};

const care =
  "Wipe with a soft damp cloth. Keep away from prolonged direct sunlight and heat above 50°C. Do not use abrasive cleaners.";

export const SEED_PRODUCTS: SeedProduct[] = [
  {
    slug: "tidal-wall-art-arch",
    name: "Tidal Arch Wall Art",
    category: "Wall Art",
    mood: "ocean",
    price: 120,
    shortDescription: "Deep teal waves with hand-laid gold leaf veins.",
    description:
      "A one-of-a-kind arched panel where teal, sea-foam and pearl-white resin flow into each other like a tide pulling out. Every vein of gold leaf is placed by hand, so no two pieces are identical.",
    details: `Size: approx. 30 × 20 cm\nFinish: high-gloss epoxy resin on wood panel\nIncludes: hanging hook & stand\nCare: ${care}`,
    images: ["/products/hero.svg", "/products/wall-art.svg"],
    stock: 1,
    featured: true,
    madeToOrder: false,
  },
  {
    slug: "ocean-wave-serving-tray",
    name: "Ocean Wave Serving Tray",
    category: "Coasters & Trays",
    mood: "ocean",
    price: 65,
    compareAtPrice: 80,
    shortDescription: "A sea-foam tray with gold handles for your table.",
    description:
      "Frothy white crests roll across turquoise resin on a tray built for display, snacks-on-the-side and gifting. Decorative use — we recommend placing food on parchment or a plate rather than directly on the surface.",
    details: `Size: approx. 35 × 22 cm\nHandles: gold-tone metal\nCare: ${care}`,
    images: ["/products/ocean-tray.svg"],
    stock: 3,
    featured: true,
    madeToOrder: false,
  },
  {
    slug: "amethyst-geode-clock",
    name: "Amethyst Geode Wall Clock",
    category: "Home Decor",
    mood: "galaxy",
    price: 85,
    shortDescription: "Layered crystal ring with a glittering gold edge.",
    description:
      "Layers of amethyst, teal and clear resin create the look of a sliced geode, finished with a gold-flake edge. Silent sweep movement, so it adds beauty — not ticking.",
    details: `Diameter: approx. 30 cm\nMovement: silent quartz (1 AA battery, not included)\nCare: ${care}`,
    images: ["/products/geode-clock.svg"],
    stock: 2,
    featured: true,
    madeToOrder: true,
  },
  {
    slug: "pressed-flower-coaster-set",
    name: "Pressed Flower Coaster Set of 4",
    category: "Coasters & Trays",
    mood: "floral",
    price: 40,
    shortDescription: "Real dried blossoms sealed in crystal-clear resin.",
    description:
      "Real pressed flowers suspended in clear resin with a gold rim. Each coaster is slightly different — that is the charm of working with real petals. Heat-resistant to everyday warm cups.",
    details: `Set: 4 coasters, approx. 10 cm each\nBacking: felt pads\nCare: ${care}`,
    images: ["/products/flower-coasters.svg"],
    stock: 6,
    featured: true,
    madeToOrder: false,
  },
  {
    slug: "gold-flake-teardrop-pendant",
    name: "Gold-Flake Teardrop Pendant",
    category: "Jewellery",
    mood: "gold",
    price: 22,
    shortDescription: "A tiny ocean swirl you can wear every day.",
    description:
      "A lightweight teardrop of blue resin with flecks of real gold-tone leaf, hung on a gold-plated chain. Light enough to wear all day.",
    details: `Pendant: approx. 3 cm\nChain: 45 cm, gold-plated, with extender\nCare: Remove before swimming, showering or sleeping.`,
    images: ["/products/pendant.svg"],
    stock: 8,
    featured: false,
    madeToOrder: false,
  },
  {
    slug: "galaxy-keychain-trio",
    name: "Galaxy Keychain Trio",
    category: "Keychains",
    mood: "galaxy",
    price: 18,
    shortDescription: "Three pocket-sized universes with star glitter.",
    description:
      "A trio of keychains in purple, midnight blue and pink with holographic star glitter. Perfect as a gift for friends — or keep all three.",
    details: `Set: 3 keychains\nSize: approx. 5 cm each\nCare: ${care}`,
    images: ["/products/keychains.svg"],
    stock: 10,
    featured: false,
    madeToOrder: false,
  },
  {
    slug: "custom-name-plate",
    name: "Custom Name Plate",
    category: "Home Decor",
    mood: "gold",
    price: 55,
    shortDescription: "Your name in gold, on a marbled blush background.",
    description:
      "Made to order with your name or short phrase, in the colours you choose. Message us on WhatsApp to pick colours — we will send a preview before we pour.",
    details: `Size: approx. 25 × 10 cm\nLead time: 7–10 days after confirmation\nCustom items are non-refundable (see Returns policy).\nCare: ${care}`,
    images: ["/products/name-plate.svg"],
    stock: 20,
    featured: true,
    madeToOrder: true,
  },
  {
    slug: "forever-bouquet-memory-frame",
    name: "Forever Bouquet Memory Frame",
    category: "Keepsakes",
    mood: "floral",
    price: 95,
    shortDescription: "Preserve your wedding or milestone flowers.",
    description:
      "Send us your bouquet and we will preserve it in a resin frame. Because we work with your own flowers, this is a made-to-order service — message us first to plan shipping and timing.",
    details: `Size: from 20 × 25 cm\nLead time: 4–6 weeks (flowers need to dry)\nCustom items are non-refundable (see Returns policy).\nCare: ${care}`,
    images: ["/products/memory-frame.svg"],
    stock: 5,
    featured: false,
    madeToOrder: true,
  },
];
