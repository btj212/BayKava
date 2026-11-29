"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import * as C from "@/lib/content";
import { flags } from "@/lib/flags";
import { SIZES } from "@/lib/shop";

export type DesignTheme = {
  prefix: string;
  navActive: string;
  sizeOn: [bg: string, fg: string];
  sizeOff: [bg: string, fg: string];
  menuLabels: [closed: string, open: string];
};

const NAV_ROUTES = {
  shop: ["/shop/kava-root-powder", "/products/sample-product"],
  wholesale: ["/wholesale"],
  quality: ["/our-quality"],
  story: ["/our-story"],
  visit: ["/kava-bar-san-bruno"],
} as const;

/** The values and handlers each design's markup binds to (mirrors the design files' renderVals). */
export function useDesignVals(theme: DesignTheme) {
  const pathname = usePathname();
  const cart = useCart();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(0);
  const [sent, setSent] = useState(false);
  const [lotQ, setLotQ] = useState("");

  const { samplesOffered: samples, extraFormats: extra, testimonials: quotes } = flags;
  const menuOpen = menuPath === pathname;

  const navC = Object.fromEntries(
    Object.entries(NAV_ROUTES).map(([k, routes]) => [
      k,
      routes.some((r) => pathname === theme.prefix + r) ? theme.navActive : "transparent",
    ]),
  ) as Record<keyof typeof NAV_ROUTES, string>;

  const sizes = SIZES.map((s) => s.label).map((t, i) => {
    const [bg, fg] = i === size ? theme.sizeOn : theme.sizeOff;
    return { t, pick: () => setSize(i), bg, fg };
  });

  const q = lotQ.trim().toLowerCase();
  const lotsShown = C.lots.filter((l) => !q || `${l.lot} ${l.product}`.toLowerCase().includes(q));

  return {
    navC,
    menuOpen,
    menuAria: menuOpen,
    menuLabel: menuOpen ? theme.menuLabels[1] : theme.menuLabels[0],
    toggleMenu: () => setMenuPath(menuOpen ? null : pathname),
    cart: cart.count,
    qty,
    inc: () => setQty((n) => Math.min(99, n + 1)),
    dec: () => setQty((n) => Math.max(1, n - 1)),
    sizes,
    size,
    samples,
    extra,
    quotes,
    sent,
    notSent: !sent,
    submit: (e: FormEvent) => {
      e.preventDefault();
      setSent(true);
    },
    resetForm: () => setSent(false),
    lotQ,
    onLot: (e: ChangeEvent<HTMLInputElement>) => setLotQ(e.target.value),
    lotsShown,
    lotNone: lotsShown.length === 0,
    lotCount: `${lotsShown.length} of ${C.lots.length}`,
    products: C.products,
    facts: C.facts,
    formats: C.formats.filter((f) => extra || !f.extra),
    faqShop: C.faqShop,
    faqTrade: C.faqTrade.filter((f) => samples || !f.sample),
    tradeFormats: C.tradeFormats,
    tradeSteps: C.tradeSteps,
    who: C.who,
    volumes: C.volumes,
    lots: C.lots,
    timeline: C.timeline,
    people: C.people,
    hours: C.hours,
    steps: C.steps,
    kit: C.kit,
    fixes: C.fixes,
    blockers: C.blockers,
  };
}
