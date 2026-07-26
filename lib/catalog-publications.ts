import type { Locale } from "@/lib/i18n";
import type { ValveFamilyId } from "@/lib/valves-catalog";

export const TECHNICAL_CATALOG_IDS = [
  "pipe-fittings",
  "s400",
  "s99",
  "s6800",
  "s710",
] as const;

export type TechnicalCatalogId = (typeof TECHNICAL_CATALOG_IDS)[number];

export const VALVE_FAMILY_CATALOGS: Record<ValveFamilyId, TechnicalCatalogId> = {
  check: "s400",
  needle: "s99",
  "ball-s6800": "s6800",
  "ball-s710": "s710",
};

export const TECHNICAL_CATALOG_FILES: Record<
  TechnicalCatalogId,
  Record<Locale, string>
> = {
  "pipe-fittings": {
    pt: "Skid Power Conexoes Roscadas.pdf",
    en: "Skid Power Pipe Fittings.pdf",
    es: "Skid Power Conexiones Roscadas.pdf",
  },
  s400: {
    pt: "Skid Power Valvulas de Retencao S400.pdf",
    en: "Skid Power S400 Check Valves.pdf",
    es: "Skid Power Valvulas de Retencion S400.pdf",
  },
  s99: {
    pt: "Skid Power Valvulas Agulha S99.pdf",
    en: "Skid Power S99 Needle Valves.pdf",
    es: "Skid Power Valvulas Aguja S99.pdf",
  },
  s6800: {
    pt: "Skid Power Valvulas Esfera S6800.pdf",
    en: "Skid Power S6800 Ball Valves.pdf",
    es: "Skid Power Valvulas de Bola S6800.pdf",
  },
  s710: {
    pt: "Skid Power Valvulas Esfera S710.pdf",
    en: "Skid Power S710 Ball Valves.pdf",
    es: "Skid Power Valvulas de Bola S710.pdf",
  },
};

export const technicalCatalogPdf = (
  catalog: TechnicalCatalogId,
  locale: Locale,
) => `/assets/catalogs/${TECHNICAL_CATALOG_FILES[catalog][locale]}`;

export const isTechnicalCatalogId = (
  value: string,
): value is TechnicalCatalogId =>
  TECHNICAL_CATALOG_IDS.includes(value as TechnicalCatalogId);
