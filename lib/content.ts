// Content for the Bay Kava site.
// Everything in [brackets] is an unverified business fact and must be replaced before launch.

export type PageKey = "home" | "shop" | "product" | "wholesale" | "quality" | "story" | "visit" | "guide" | "system";

export type PageSpec = { route: string; title: string; h1: string; owns: string; cta: string; schema: string };
export type Product = {
  slug: string;
  name: string;
  format: string;
  part: string;
  character: string;
  blurb: string;
  origin: string;
  price: string;
  prep: string;
  img: string;
  photo: string;
  sizes: string;
};
export type Fact = { k: string; v: string; ph: string };
export type Format = { name: string; tag: string; body: string; need: string; extra: boolean };
export type Faq = { q: string; a: string; ph: string; sample?: boolean };
export type TradeFormat = { format: string; packs: string; fits: string; ph: string };
export type Step = { n: string; t: string; b: string; ph: string; img?: string };
export type Lot = { lot: string; product: string; origin: string; tested: string; lab: string; scope: string };
export type TimelineEntry = { y: string; t: string; note: string };
export type Person = { name: string; role: string; img: string };
export type Tip = { t: string; ph: string };
export type Fix = { q: string; a: string; ph: string };
export type Blocker = { t: string; d: string };

export const pages: Record<PageKey, PageSpec> = {
  "home": {
    "route": "baykava.com/",
    "title": "Bay Kava | Kava for Bars & Home",
    "h1": "Fijian kava, freshly ground to order from plants aged over six years.",
    "owns": "Brand searches. Routes to Shop, Wholesale and the bar; does not compete with the shop for powder keywords.",
    "cta": "Shop Kava · Wholesale Inquiries",
    "schema": "Organization · WebSite"
  },
  "shop": {
    "route": "baykava.com/shop/kava-root-powder  (/shop 301s here while it is the only collection)",
    "title": "Kava Root Powder — Shop Kava | Bay Kava",
    "h1": "Kava Root Powder.",
    "owns": "kava powder 1.4k · kava root powder 400 · buy kava 450 · buy kava online 200 · kava for sale 400 · where to buy kava 700",
    "cta": "Add to Cart",
    "schema": "BreadcrumbList · ItemList → Product"
  },
  "product": {
    "route": "baykava.com/products/{product-handle}",
    "title": "[Product name] — Kava Root Powder | Bay Kava",
    "h1": "[Product name]",
    "owns": "The product’s own name, origin, cultivar and format, only where verified. Not a copy of every broad term.",
    "cta": "Add to Cart",
    "schema": "Product + Offer (visible price & stock only) · BreadcrumbList"
  },
  "wholesale": {
    "route": "baykava.com/wholesale",
    "title": "Wholesale Kava & Bulk Kava Supply | Bay Kava",
    "h1": "Wholesale Kava for Bars and Retailers",
    "owns": "kava wholesale 70 · wholesale kava 20 · bulk kava 30 · bulk kava powder 30 · kava suppliers 50 · kava bar supplier 20",
    "cta": "Request Wholesale Information · Request a Sample (only if offered)",
    "schema": "BreadcrumbList · Organization"
  },
  "quality": {
    "route": "baykava.com/our-quality",
    "title": "Our Quality: Batch Documentation | Bay Kava",
    "h1": "One Fiji farm. Plants aged over six years.",
    "owns": "No volume target; conversion support for both paths. Sourcing claims only with proof.",
    "cta": "View batch documentation · Shop · Ask a wholesale question",
    "schema": "BreadcrumbList"
  },
  "story": {
    "route": "baykava.com/our-story",
    "title": "Our Story | Bay Kava, San Bruno",
    "h1": "From our family farm in Fiji to our bar in San Bruno.",
    "owns": "Brand, founder and press references",
    "cta": "Visit the bar · Explore products · Contact",
    "schema": "Organization (founder, verified dates only)"
  },
  "visit": {
    "route": "baykava.com/kava-bar-san-bruno",
    "title": "[Bar name] — Kava Bar in San Bruno",
    "h1": "[Bar name], a kava bar in San Bruno",
    "owns": "kava bar san bruno 20 · the bar’s own name. One real location; no city-page network.",
    "cta": "Get directions · Call the bar · then Buy online",
    "schema": "LocalBusiness: verified name, address, phone and hours only"
  },
  "guide": {
    "route": "baykava.com/how-to-make-kava",
    "title": "How to Make Kava: Our Bar’s Preparation Method",
    "h1": "How to Make Kava",
    "owns": "how to make kava 400 + preparation variants for stocked formats",
    "cta": "Shop the kava in this guide",
    "schema": "Article · VideoObject (owner video)"
  },
  "system": {
    "route": "Internal reference, not a public page",
    "title": "—",
    "h1": "—",
    "owns": "Tokens, type, components, placeholder rule and launch blockers",
    "cta": "—",
    "schema": "—"
  }
};

export const products: Product[] = [
  {
    slug: "lawena",
    name: "Lawena",
    format: "Traditional grind",
    part: "Basal stem (lawena)",
    character: "Milder, smoother",
    blurb:
      "Ground from the basal stems, the lower stump where the plant meets its roots. Milder and smoother than waka, and usually lighter in colour.",
    origin: "Fiji",
    price: "$60 / lb",
    prep: "Knead & strain",
    img: "stand-in photo",
    photo: "/images/product-powder-2.webp",
    sizes: "1 lb · ½ lb",
  },
  {
    slug: "waka",
    name: "Waka",
    format: "Traditional grind",
    part: "Lateral root (waka)",
    character: "Stronger, earthier",
    blurb:
      "Ground from the lateral roots that spread out from the stump. Stronger and earthier than lawena and typically darker: the strongest of the three.",
    origin: "Fiji",
    price: "$60 / lb",
    prep: "Knead & strain",
    img: "stand-in photo",
    photo: "/images/product-powder-1.jpg",
    sizes: "1 lb · ½ lb",
  },
  {
    slug: "whole-root-blend",
    name: "Whole Root Blend",
    format: "Traditional grind",
    part: "Basal stem + lateral root",
    character: "Between lawena and waka",
    blurb:
      "Lawena and waka ground together from the whole root, so it sits in the middle: fuller than lawena, smoother than waka.",
    origin: "Fiji",
    price: "$60 / lb",
    prep: "Knead & strain",
    img: "stand-in photo",
    photo: "/images/product-powder-3.jpg",
    sizes: "1 lb · ½ lb",
  },
];

/** The bar's location details, confirmed by the owner. The bar's public name is not confirmed yet. */
export const BAR = {
  street: "630 San Mateo Ave",
  city: "San Bruno",
  region: "CA",
  zip: "94066",
  phone: "(650) 351-4370",
  tel: "tel:+16503514370",
  hours: [
    { days: "Monday–Saturday", time: "3–11pm" },
    { days: "Sunday", time: "Closed" },
  ],
  hoursShort: "Mon–Sat 3–11pm · Sun closed",
  maps: "https://www.google.com/maps/search/?api=1&query=630+San+Mateo+Ave+San+Bruno+CA+94066",
} as const;

/** One-line reference to the farm offer for pages other than home. Owner-stated facts only. */
/** How the kava reaches the buyer. Owner-stated. */
export const FRESH_GROUND =
  "Our kava ships from Fiji as whole root. Rakesh, the owner, grinds it fresh to order at our San Bruno location.";

export const offer =
  "From our family farm in Fiji, exclusive to Bay Kava: plants aged over six years, higher in kavalactones, so stronger and more pure.";

/** Smallest order that qualifies for wholesale, in pounds. */
export const WHOLESALE_MIN_LB = 10;

/** Owner-set base price. Smaller sizes are derived linearly from it. */
export const PRICE_PER_LB = 60;


export const facts: Fact[] = [
  {
    "k": "Format",
    "v": "Traditional grind kava root powder",
    "ph": ""
  },
  {
    "k": "Net weight",
    "v": "1 lb or ½ lb",
    "ph": ""
  },
  {
    "k": "Ingredients",
    "v": "Kava root (Piper methysticum)",
    "ph": ""
  },
  {
    "k": "Origin",
    "v": "Our family farm in Fiji",
    "ph": ""
  },
  {
    "k": "Plant age",
    "v": "Over 6 years",
    "ph": ""
  },
  {
    "k": "Kavalactones",
    "v": "Up to 50% more than younger plants",
    "ph": ""
  },
  {
    "k": "Preparation",
    "v": "Knead and strain in water. Strainer bag required.",
    "ph": ""
  },
];

export const formats: Format[] = [
  {
    "name": "Traditional grind",
    "tag": "Kneaded & strained",
    "body": "Coarsely ground root. Knead it in water inside a fine strainer bag, wring it out, and discard the fibre.",
    "need": "Strainer bag, large bowl, water",
    "extra": false
  },
  {
    "name": "Micronized",
    "tag": "Mixed, not strained",
    "body": "Very finely milled whole root that mixes into water without straining, so you drink the fine root too. It is not the same as instant.",
    "need": "Shaker or blender",
    "extra": true
  },
  {
    "name": "Instant",
    "tag": "Dissolves",
    "body": "Prepared kava beverage, dried into a powder. It dissolves in water: no kneading, no straining.",
    "need": "A cup of water",
    "extra": true
  }
];

export const faqShop: Faq[] = [
  {
    q: "What does it cost?",
    a: "$60 per pound. A half pound is $30.",
    ph: "",
  },
  {
    q: "What is the difference between the three?",
    a: "Same plants, aged over six years. Lawena is ground from the basal stem, waka from the lateral roots, and the whole root blend from both.",
    ph: "",
  },
  {
    q: "Where is it from?",
    a: "Our family farm in Fiji.",
    ph: "",
  },
  {
    q: "How do I buy a bag?",
    a: "Add a bag to your cart and place an order request. We'll confirm the total, including tax, and send payment details within 24 hours.",
    ph: "",
  },
  {
    q: "Do you sell instant or micronized kava?",
    a: "No. Bay Kava sells traditional grind only. It is kneaded in water inside a fine strainer bag, and the root fibre is discarded.",
    ph: "",
  },
  {
    q: "Is this a medicine?",
    a: "No. It is kava root for preparing a drink. This site does not give medical advice or make health claims.",
    ph: "",
  },
  {
    q: "I’m buying for a bar or shop.",
    a: "The $60 per pound price is for home buyers. Orders of 10 lbs or more are eligible for wholesale, and qualified buyers can request a free sample.",
    ph: "",
  },
];

export const faqTrade: Faq[] = [
  {
    "q": "What’s the minimum order?",
    "a": "",
    "ph": "[Verified minimum — by weight or order value]"
  },
  {
    "q": "How long do orders take?",
    "a": "In-stock formats ship within our stated lead time. If a format needs longer, we’ll tell you before you order.",
    "ph": "[Verified lead time]"
  },
  {
    "q": "What documentation comes with a shipment?",
    "a": "Every trade shipment references its lot numbers, with",
    "ph": "[the documents actually provided]"
  },
  {
    "q": "Can I buy for resale without paying sales tax?",
    "a": "After we speak, we’ll send a secure way to provide your resale certificate. Please don’t send tax documents through the inquiry form.",
    "ph": "[Confirm resale/exemption process]"
  },
  {
    "q": "Where do you ship trade orders?",
    "a": "",
    "ph": "[Verified territories · local pickup in San Bruno?]"
  },
  {
    "q": "Can we try a sample first?",
    "a": "",
    "ph": "[Sample offer, price or credit policy]",
    "sample": true
  }
];

export const tradeFormats: TradeFormat[] = [
  {
    "format": "Traditional grind, bulk",
    "packs": "[Pack sizes]",
    "fits": "Bar service",
    "ph": "[other supported uses]"
  },
  {
    "format": "Retail-ready bags",
    "packs": "[Sizes]",
    "fits": "Resale on your shelf or counter",
    "ph": "[only if offered]"
  },
  {
    "format": "[Other format]",
    "packs": "[Pack sizes]",
    "fits": "",
    "ph": "[only if stocked]"
  }
];

export const tradeSteps: Step[] = [
  {
    "n": "01",
    "t": "Inquire",
    "b": "Tell us your business, location, preferred format and rough monthly volume.",
    "ph": ""
  },
  {
    "n": "02",
    "t": "Specs & sample",
    "b": "We reply with specifications, lot documentation and sample options.",
    "ph": "[response owner · reply time]"
  },
  {
    "n": "03",
    "t": "Account set-up",
    "b": "Pricing for your volume, payment terms, and resale paperwork through a secure process.",
    "ph": ""
  },
  {
    "n": "04",
    "t": "First order",
    "b": "Ships with its lot numbers and documentation.",
    "ph": "[verified lead time]"
  },
  {
    "n": "05",
    "t": "Reorder",
    "b": "Same contact, same process, every time.",
    "ph": "[email / portal / phone]"
  }
];

export const who: string[] = [
  "Kava bars",
  "Cafés & tea bars",
  "Retailers"
];

export const volumes: string[] = [
  "Just exploring — sample first",
  "Under [x] kg a month",
  "[x]–[y] kg a month",
  "Over [y] kg a month"
];

export const lots: Lot[] = [
  {
    "lot": "[Lot no. 1]",
    "product": "[Product 1 name]",
    "origin": "[Origin]",
    "tested": "[Test date]",
    "lab": "[Lab name]",
    "scope": "[Tests performed]"
  },
  {
    "lot": "[Lot no. 2]",
    "product": "[Product 1 name]",
    "origin": "[Origin]",
    "tested": "[Test date]",
    "lab": "[Lab name]",
    "scope": "[Tests performed]"
  },
  {
    "lot": "[Lot no. 3]",
    "product": "[Product 2 name]",
    "origin": "[Origin]",
    "tested": "[Test date]",
    "lab": "[Lab name]",
    "scope": "[Tests performed]"
  }
];

export const timeline: TimelineEntry[] = [
  {
    "y": "[Year]",
    "t": "Rakesh starts working with kava",
    "note": "Verify the owner’s own years in kava"
  },
  {
    "y": "[Year]",
    "t": "[Bar name] opens in San Bruno",
    "note": "Verify opening year and address"
  },
  {
    "y": "[Year]",
    "t": "Supplying other bars and retailers",
    "note": "Verify when wholesale began"
  },
  {
    "y": "[Year]",
    "t": "Bay Kava launches at baykava.com",
    "note": "New name for the shop and supply side, same team"
  }
];

export const people: Person[] = [
  {
    "name": "Rakesh",
    "role": "Owner, [Bar name]",
    "img": "portrait · owner at the bar"
  },
  {
    "name": "[Team member]",
    "role": "[Role, e.g. wholesale & orders]",
    "img": "portrait · team member"
  }
];

export const hours: string[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
];

export const steps: Step[] = [
  {
    "n": "1",
    "t": "Measure",
    "b": "Put the powder into a fine strainer bag.",
    "ph": "[Amount — our method for this product]",
    "img": "overhead · powder into the bag"
  },
  {
    "n": "2",
    "t": "Add water",
    "b": "Set the bag in a large bowl and pour in the water.",
    "ph": "[Volume and temperature]",
    "img": "pouring water into the bowl"
  },
  {
    "n": "3",
    "t": "Knead",
    "b": "Knead and squeeze the bag under the water. It turns cloudy as the kava releases.",
    "ph": "[How long we knead at the bar]",
    "img": "hands kneading the bag"
  },
  {
    "n": "4",
    "t": "Wring & strain",
    "b": "Twist the bag closed and wring out as much liquid as you can. Discard the spent fibre.",
    "ph": "",
    "img": "wringing the bag out"
  },
  {
    "n": "5",
    "t": "Stir & serve",
    "b": "Kava settles, so stir before every pour. Serve in a shell or a cup.",
    "ph": "[Serving guidance — reviewed for our products]",
    "img": "pouring into a shell"
  }
];

export const kit: Tip[] = [
  {
    "t": "Traditional-grind kava root powder",
    "ph": "[link the product shown]"
  },
  {
    "t": "A fine strainer bag",
    "ph": "[link if we sell one]"
  },
  {
    "t": "A large bowl",
    "ph": ""
  },
  {
    "t": "Water",
    "ph": "[temperature, per our method]"
  },
  {
    "t": "Shells or cups to serve",
    "ph": ""
  }
];

export const fixes: Fix[] = [
  {
    "q": "The drink is gritty",
    "a": "Fine root is getting through. Use a finer bag, check it for tears, and don’t stretch the fabric as you wring.",
    "ph": "[Owner review]"
  },
  {
    "q": "It tastes weak or watery",
    "a": "",
    "ph": "[Owner guidance for this product — ratio or kneading time]"
  },
  {
    "q": "There’s sediment at the bottom",
    "a": "That’s normal: kava is a suspension, not a solution. Stir or swirl before each pour.",
    "ph": ""
  }
];

export const blockers: Blocker[] = [
  {
    "t": "Name & domain",
    "d": "Legal/trading identity and any existing wholesale brand; Bay Kava trademark and similar-name checks; baykava.com held in a business-owned account."
  },
  {
    "t": "The bar",
    "d": "Name, address, phone, hours, accessibility, its ownership relationship to the shop, and whether the kava sold is the kava served."
  },
  {
    "t": "History",
    "d": "Verified timeline: owner’s years in kava, bar opening, wholesale start. Approved historical claims only."
  },
  {
    "t": "Catalog",
    "d": "Exact products, formats, weights, prices, inventory, origins and permitted claims."
  },
  {
    "t": "Documentation",
    "d": "Batch reports and how each maps to shipped lots."
  },
  {
    "t": "Photography",
    "d": "Product, owner/bar and sourcing photos, with permissions."
  },
  {
    "t": "Wholesale terms",
    "d": "Minimums, pack sizes, territories, sample policy, lead times, response owner, reorder process."
  },
  {
    "t": "Retail operations",
    "d": "Shipping, returns, support, and payment/checkout eligibility for the actual products."
  },
  {
    "t": "Permissions & review",
    "d": "Testimonial and logo permissions; legal review of warnings, claims, classification and policies."
  }
];

