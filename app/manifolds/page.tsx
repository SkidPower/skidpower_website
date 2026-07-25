import type { Metadata } from "next";
import ManifoldsWorkbench from "@/components/manifolds/ManifoldsWorkbench";

export const metadata: Metadata = {
  title: "Manifolds | Skid Power",
  description: "Linha de manifolds para instrumentação e controle de fluidos Skid Power.",
};

export default function ManifoldsPage() {
  return <ManifoldsWorkbench />;
}
