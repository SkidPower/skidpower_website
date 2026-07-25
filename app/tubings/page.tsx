import type { Metadata } from "next";
import TubingsWorkbench from "@/components/tubings/TubingsWorkbench";

export const metadata: Metadata = {
  title: "TU1 Tubings ASTM A269 | Skid Power",
  description:
    "Catálogo técnico e configuração para cotação de tubings TU1 ASTM A269 Skid Power.",
};

export default function TubingsPage() {
  return <TubingsWorkbench />;
}
