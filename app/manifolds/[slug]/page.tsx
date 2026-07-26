import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ManifoldProductWorkbench from "@/components/manifolds/ManifoldProductWorkbench";
import { MANIFOLD_PRODUCTS } from "@/lib/manifolds-catalog";

export function generateStaticParams() {
  return MANIFOLD_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = MANIFOLD_PRODUCTS.find((item) => item.slug === slug.toLowerCase());
  if (!product) return {};
  return {
    title: `${product.code} ${product.name.pt} | Skid Power`,
    description: `${product.description.pt} Consulte conexões, desenho dimensional, construção e pressão publicada.`,
  };
}

export default async function ManifoldProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = MANIFOLD_PRODUCTS.find((item) => item.slug === slug.toLowerCase());
  if (!product) notFound();
  return <ManifoldProductWorkbench product={product} />;
}
