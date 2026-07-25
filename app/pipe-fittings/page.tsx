import type { Metadata } from "next";
import { Suspense } from "react";
import PipeFittingsHub from "@/components/pipe-fittings/PipeFittingsHub";

export const metadata: Metadata = {
  title: "Pipe Fittings | Skid Power",
  description:
    "Catálogo técnico navegável de conexões roscadas Skid Power: cotovelos, tees, cruzetas, luvas, adaptadores, niples, tampões e conexões para mangueira.",
};

export default function PipeFittingsPage() {
  return (
    <Suspense fallback={<div className="h-dvh bg-page" />}>
      <PipeFittingsHub />
    </Suspense>
  );
}
