import type { Metadata } from "next";
import QuoteComposer from "@/components/quote/QuoteComposer";

export const metadata: Metadata = {
  title: "Lista de Cotação | Skid Power",
  description: "Monte e envie uma solicitação técnica de orçamento para a Skid Power.",
};

export default function QuotePage() {
  return <QuoteComposer />;
}
