import type { Locale } from "@/lib/i18n";

export const FITTING_MATERIALS = ["ss316l", "copper", "uns-s32750"] as const;

export type FittingMaterial = (typeof FITTING_MATERIALS)[number];

export const DEFAULT_FITTING_MATERIAL: FittingMaterial = "ss316l";

const MATERIAL_LABELS: Record<Locale, Record<FittingMaterial, string>> = {
  pt: {
    ss316l: "Inox 316L",
    copper: "Cobre",
    "uns-s32750": "UNS S32750 (Super Duplex)",
  },
  en: {
    ss316l: "316L Stainless Steel",
    copper: "Copper",
    "uns-s32750": "UNS S32750 (Super Duplex)",
  },
  es: {
    ss316l: "Acero inoxidable 316L",
    copper: "Cobre",
    "uns-s32750": "UNS S32750 (Super Duplex)",
  },
};

export function getFittingMaterialLabel(material: FittingMaterial, locale: Locale) {
  return MATERIAL_LABELS[locale][material];
}

export function isFittingMaterial(value: unknown): value is FittingMaterial {
  return typeof value === "string" && (FITTING_MATERIALS as readonly string[]).includes(value);
}
