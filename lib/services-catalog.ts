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
    pt: "Serviço sob desenho; diâmetro, material, quantidade e tolerâncias definidos com a engenharia",
    en: "Made-to-drawing service; diameter, material, quantity and tolerances defined with engineering",
    es: "Servicio según plano; diámetro, material, cantidad y tolerancias definidos con ingeniería",
  },
};

export const SERVICE_VARIANTS = [TUBE_CUTTING_SERVICE];

export function getServiceVariantById(variantId: string) {
  return SERVICE_VARIANTS.find((variant) => variant.variantId === variantId);
}
