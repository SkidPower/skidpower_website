import type { Metadata } from "next";
import SkidServicesWorkbench from "@/components/skids/SkidServicesWorkbench";

export const metadata: Metadata = {
  title: "Serviços Skid Power | Projetos e Integração",
  description: "Coengenharia, projetos especiais e serviços industriais Skid Power, incluindo corte de tubos sob desenho.",
};

export default function SkidServicesPage() {
  return <SkidServicesWorkbench />;
}
