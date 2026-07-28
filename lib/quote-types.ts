import type { ThreadStandard } from "@/lib/fittings-catalog";
import type { FittingMaterial } from "@/lib/fittings-materials";

export interface QuoteItem {
  lineId: string;
  productCode: string;
  variantId: string;
  threadStandard?: ThreadStandard;
  material: FittingMaterial;
  quantity: number;
}

export interface QuoteDraft {
  name: string;
  company: string;
  email: string;
  ccEmail: string;
  phone: string;
  cityState: string;
  desiredDate: string;
  application: string;
  fluid: string;
  pressure: string;
  pressureUnit: "bar" | "psi";
  notes: string[];
  observations: string;
  website: string;
  startedAt: number;
}

export const EMPTY_QUOTE_DRAFT: QuoteDraft = {
  name: "",
  company: "",
  email: "",
  ccEmail: "",
  phone: "",
  cityState: "",
  desiredDate: "",
  application: "",
  fluid: "",
  pressure: "",
  pressureUnit: "bar",
  notes: [],
  observations: "",
  website: "",
  startedAt: Date.now(),
};
