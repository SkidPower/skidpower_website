import type { Metadata } from "next";
import { Suspense } from "react";
import SkidServicesWorkbench from "@/components/skids/SkidServicesWorkbench";

export const metadata: Metadata = {
  title: "Serviços Skid Power | Coengenharia e Projetos",
  description:
    "Estruture um briefing com a engenharia Skid Power e consulte serviços industriais documentados.",
};

export default function SkidServicesPage() {
  return (
    <Suspense fallback={null}>
      <SkidServicesWorkbench />
    </Suspense>
  );
}
