import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ValveProductWorkbench from "@/components/valves/ValveProductWorkbench";
import { VALVE_PRODUCTS } from "@/lib/valves-catalog";

export function generateStaticParams() {
  return VALVE_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = VALVE_PRODUCTS.find((item) => item.slug === slug.toLowerCase());
  if (!product) return {};
  return {
    title: `${product.code} ${product.name.pt} | Skid Power`,
    description: `${product.description.pt} Consulte configurações, dimensões, construção e pressão publicada.`,
  };
}

export default async function ValveProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = VALVE_PRODUCTS.find((item) => item.slug === slug.toLowerCase());
  if (!product) notFound();
  return <ValveProductWorkbench product={product} />;
}
