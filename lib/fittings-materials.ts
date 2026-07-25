import type { Locale } from "@/lib/i18n";

export const FITTING_MATERIALS = ["ss316l", "copper", "uns-s32750"] as const;
export const PIPE_FITTING_MATERIALS = ["ss316l", "brass", "special"] as const;
export const QUOTE_MATERIALS = [
  "ss316l",
  "copper",
  "uns-s32750",
  "brass",
  "special",
  "stainless-a269",
] as const;

export type FittingMaterial = (typeof QUOTE_MATERIALS)[number];

export const DEFAULT_FITTING_MATERIAL: FittingMaterial = "ss316l";

const MATERIAL_LABELS: Record<Locale, Record<FittingMaterial, string>> = {
  pt: {
    ss316l: "Inox 316L",
    copper: "Cobre",
    "uns-s32750": "UNS S32750 (Super Duplex)",
    brass: "Latão",
    special: "Material especial · sob consulta",
    "stainless-a269": "Aço inoxidável ASTM A269 · grau a confirmar",
  },
  en: {
    ss316l: "316L Stainless Steel",
    copper: "Copper",
    "uns-s32750": "UNS S32750 (Super Duplex)",
    brass: "Brass",
    special: "Special material · on request",
    "stainless-a269": "ASTM A269 stainless steel · grade to be confirmed",
  },
  es: {
    ss316l: "Acero inoxidable 316L",
    copper: "Cobre",
    "uns-s32750": "UNS S32750 (Super Duplex)",
    brass: "Latón",
    special: "Material especial · bajo consulta",
    "stainless-a269": "Acero inoxidable ASTM A269 · grado por confirmar",
  },
};

export function getFittingMaterialLabel(material: FittingMaterial, locale: Locale) {
  return MATERIAL_LABELS[locale][material];
}

export function isFittingMaterial(value: unknown): value is FittingMaterial {
  return typeof value === "string" && (QUOTE_MATERIALS as readonly string[]).includes(value);
}
