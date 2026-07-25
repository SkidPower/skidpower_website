import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PipeFittingWorkbench from "@/components/pipe-fittings/PipeFittingWorkbench";
import { PIPE_FITTING_PRODUCTS } from "@/lib/pipe-fittings-catalog";

export function generateStaticParams() {
  return PIPE_FITTING_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = PIPE_FITTING_PRODUCTS.find((item) => item.slug === slug.toLowerCase());
  if (!product) return {};
  return {
    title: `${product.name.pt} ${product.code} | Skid Power`,
    description: `Configurações, dimensões, classes de pressão e especificações da conexão roscada ${product.code} Skid Power.`,
  };
}

export default async function PipeFittingProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PIPE_FITTING_PRODUCTS.find((item) => item.slug === slug.toLowerCase());
  if (!product) notFound();
  return <PipeFittingWorkbench product={product} />;
}
