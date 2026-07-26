import type { Metadata } from "next";
import TubeCuttingWorkbench from "@/components/skids/TubeCuttingWorkbench";

export const metadata: Metadata = {
  title: "Corte de Tubo | Serviços Skid Power",
  description:
    "Serviço técnico de corte de tubos Skid Power com configuração para cotação e briefing de engenharia.",
};

export default function TubeCuttingPage() {
  return <TubeCuttingWorkbench />;
}
