import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPage from "@/components/ledger/pages/Product";
import { JsonLd } from "@/components/aeo/ui";
import { productGraph } from "@/lib/aeo/schema";
import { products } from "@/lib/content";
import { robotsFor } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name === "Whole Root Blend" ? "Whole Root Blend Kava" : `${p.name} Kava Root Powder`} — $60/lb | Bay Kava`,
    description: `${p.name}: traditional-grind kava root powder from the ${p.part.toLowerCase()}, from our family farm in Fiji. $60 per pound; half pound $30.`,
    alternates: { canonical: `/products/${p.slug}` },
    robots: robotsFor(true),
  };
}

export default async function Page({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  if (!products.some((p) => p.slug === slug)) notFound();
  return (
    <>
      <JsonLd data={productGraph(slug)} />
      <ProductPage slug={slug} />
    </>
  );
}
