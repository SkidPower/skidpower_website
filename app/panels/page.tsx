import type { Metadata } from "next";
import PanelsSkidsWorkbench from "@/components/panels/PanelsSkidsWorkbench";

export const metadata: Metadata = {
  title: "Painéis de Instrumentação | Skid Power",
  description:
    "Painéis de instrumentação montados pela Skid Power, configurados a partir da aplicação, das variáveis de processo e das interfaces do projeto.",
};

export default function PanelsPage() {
  return <PanelsSkidsWorkbench />;
}
