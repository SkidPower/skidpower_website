import type { Metadata } from "next";
import ValvesHub from "@/components/valves/ValvesHub";

export const metadata: Metadata = {
  title: "Válvulas | Skid Power",
  description:
    "Catálogo técnico de válvulas de retenção S400, válvulas agulha S99 e válvulas esfera S6800 e S710 Skid Power.",
};

export default function ValvesPage() {
  return <ValvesHub />;
}
