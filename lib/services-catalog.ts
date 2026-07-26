import type { Locale } from "@/lib/i18n";

export interface ServiceVariant {
  variantId: string;
  productCode: string;
  system: "metric";
  name: Record<Locale, string>;
  details: Record<Locale, string>;
}

export const TUBE_CUTTING_SERVICE: ServiceVariant = {
  variantId: "service-tube-cutting",
  productCode: "SERV-CORTE",
  system: "metric",
  name: {
    pt: "Corte de tubo",
    en: "Tube cutting",
    es: "Corte de tubo",
  },
  details: {
    pt: "Corte tipo rolamento na faixa publicada de 5 a 50 mm; diâmetro, material e quantidade validados pela engenharia",
    en: "Roller-type cutting within the published 5 to 50 mm range; diameter, material and quantity validated by engineering",
    es: "Corte tipo rodamiento dentro del rango publicado de 5 a 50 mm; diámetro, material y cantidad validados por ingeniería",
  },
};

export const SERVICE_VARIANTS = [TUBE_CUTTING_SERVICE];

export function getServiceVariantById(variantId: string) {
  return SERVICE_VARIANTS.find((variant) => variant.variantId === variantId);
}
