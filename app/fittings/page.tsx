import type { Metadata } from "next";
import { Suspense } from "react";
import FittingsHub from "@/components/fittings/FittingsHub";

export const metadata: Metadata = {
  title: "Conexões Dupla Anilha | Skid Power",
  description:
    "Catálogo técnico navegável de conexões dupla anilha Skid Power: retas, cotovelos, tês, cruzetas, adaptadores e componentes.",
};

export default function FittingsPage() {
  return (
    <Suspense fallback={<div className="h-dvh bg-page" />}>
      <FittingsHub />
    </Suspense>
  );
}
