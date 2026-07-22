import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FittingProductWorkbench from "@/components/fittings/FittingProductWorkbench";
import { FITTING_PRODUCTS } from "@/lib/fittings-catalog";

export function generateStaticParams() {
  return FITTING_PRODUCTS.filter((product) => product.slug !== "s68").map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = FITTING_PRODUCTS.find((item) => item.slug === slug.toLowerCase());
  if (!product) return {};
  return {
    title: `${product.name.pt} ${product.code} | Skid Power`,
    description: `Configurações, dimensões e sistema dupla anilha da peça ${product.code} Skid Power.`,
  };
}

export default async function FittingProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = FITTING_PRODUCTS.find((item) => item.slug === slug.toLowerCase());
  if (!product || product.slug === "s68") notFound();
  return <FittingProductWorkbench product={product} />;
}
