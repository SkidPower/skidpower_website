import { PRESSURE_TABLES } from "@/lib/fittings-catalog";

export type TubingSystem = "imperial" | "metric";

export interface TubingVariant {
  variantId: string;
  productCode: "TU1";
  system: TubingSystem;
  outerDiameter: string;
  wallThickness: string;
  workingPressure: string;
  pressureUnit: "psi" | "bar";
}

function variantId(system: TubingSystem, od: string, wall: string) {
  return `tu1-${system === "imperial" ? "i" : "m"}-${od}-${wall}`
    .toLowerCase()
    .replaceAll("/", "_")
    .replaceAll(",", "_")
    .replaceAll(".", "_")
    .replaceAll(" ", "");
}

function buildVariants(
  system: TubingSystem,
  table: typeof PRESSURE_TABLES.imperial | typeof PRESSURE_TABLES.metric,
): TubingVariant[] {
  return table.rows.flatMap((row) =>
    table.columns.flatMap((wall, index) => {
      const pressure = row[index + 1];
      if (!pressure) return [];
      return [{
        variantId: variantId(system, row[0], wall),
        productCode: "TU1" as const,
        system,
        outerDiameter: row[0],
        wallThickness: wall,
        workingPressure: pressure,
        pressureUnit: table.unit,
      }];
    }),
  );
}

export const TUBING_VARIANTS = [
  ...buildVariants("imperial", PRESSURE_TABLES.imperial),
  ...buildVariants("metric", PRESSURE_TABLES.metric),
];

export const TUBING_PRESSURE_TABLES = {
  imperial: PRESSURE_TABLES.imperial,
  metric: PRESSURE_TABLES.metric,
} as const;

export function getTubingVariants(system?: TubingSystem) {
  return system
    ? TUBING_VARIANTS.filter((variant) => variant.system === system)
    : TUBING_VARIANTS;
}

export function getTubingVariantById(variantIdValue: string) {
  return TUBING_VARIANTS.find((variant) => variant.variantId === variantIdValue);
}

export function formatTubingVariant(variant: TubingVariant) {
  const unit = variant.system === "metric" ? " mm" : "";
  return `TU1 ${variant.outerDiameter}${unit} OD X ${variant.wallThickness}${unit} WALL · 6 M`;
}
