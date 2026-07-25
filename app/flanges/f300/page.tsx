import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FittingProductWorkbench from "@/components/fittings/FittingProductWorkbench";
import { FITTING_PRODUCTS } from "@/lib/fittings-catalog";

export const metadata: Metadata = {
  title: "Adaptador para Flange F300 | Skid Power",
  description: "Configuração, dimensões e cotação do adaptador para flange F300 Skid Power.",
};

const catalogContext = {
  href: "/flanges",
  back: { pt: "Catálogo de flanges", en: "Flange catalog", es: "Catálogo de bridas" },
  all: { pt: "Ver catálogo de flanges", en: "View flange catalog", es: "Ver catálogo de bridas" },
  meta: { pt: "Voltar ao catálogo", en: "Back to catalog", es: "Volver al catálogo" },
};

export default function F300Page() {
  const product = FITTING_PRODUCTS.find((item) => item.code === "F300");
  if (!product) notFound();
  return <FittingProductWorkbench product={product} catalogContext={catalogContext} />;
}
