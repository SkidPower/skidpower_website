import type { Metadata } from "next";
import ManifoldsHub from "@/components/manifolds/ManifoldsHub";

export const metadata: Metadata = {
  title: "Manifolds | Skid Power",
  description:
    "Catálogo técnico de manifolds Skid Power de 2, 3 e 5 vias para instrumentação.",
};

export default function ManifoldsPage() {
  return <ManifoldsHub />;
}
