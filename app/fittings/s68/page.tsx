import type { Metadata } from "next";
import S68Workbench from "@/components/fittings/S68Workbench";

export const metadata: Metadata = {
  title: "União Macho S68 | Skid Power",
  description:
    "Dimensões, configuração, sistema dupla anilha e pressões publicadas da União Macho S68 Skid Power.",
};

export default function S68Page() {
  return <S68Workbench />;
}
