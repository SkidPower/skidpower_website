import type { Metadata } from "next";
import TubeBendingWorkbench from "@/components/skids/TubeBendingWorkbench";

export const metadata: Metadata = {
  title: "Dobra de Tubos | Serviços Skid Power",
  description:
    "Serviço Skid Power de dobra de tubos com método técnico, treinamento em português e inglês e configuração para cotação.",
};

export default function TubeBendingPage() {
  return <TubeBendingWorkbench />;
}
