import type { Metadata } from "next";
import FlangesHub from "@/components/flanges/FlangesHub";

export const metadata: Metadata = {
  title: "Flanges | Skid Power",
  description: "Catálogo técnico de flanges e adaptadores flangeados Skid Power.",
};

export default function FlangesPage() {
  return <FlangesHub />;
}
