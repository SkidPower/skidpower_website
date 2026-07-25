import type { Locale } from "@/lib/i18n";
import generatedDimensions from "@/lib/generated-fitting-dimensions.json";

export type LocalizedText = Record<Locale, string>;
export type FittingFamilyId =
  | "straight"
  | "elbows"
  | "tees"
  | "crosses"
  | "adapters"
  | "components";

export type VariantSystem = "metric" | "imperial";
export type ThreadStandard = "NPT" | "BSP" | "BSPT";
export type FittingConnectionType = "od" | "od-reducing" | "threaded" | "weld" | "flange";

export interface FittingFamily {
  id: FittingFamilyId;
  label: LocalizedText;
  description: LocalizedText;
}

export interface FittingProduct {
  code: string;
  slug: string;
  family: FittingFamilyId;
  catalogPage: number;
  name: LocalizedText;
  status: "available" | "coming-soon";
  image: string;
  productImage: string;
  drawingImage: string;
  datasheet?: string;
  imageProvisional?: boolean;
  connectionType: FittingConnectionType;
}

export interface S68Variant {
  variantId: string;
  productCode: string;
  code: string;
  system: VariantSystem;
  tubeOD: string;
  secondaryOD?: string;
  flangeNPS?: string;
  flangeClass?: string;
  threadSize: string;
  dimensions: Record<string, string>;
}

const t = (pt: string, en: string, es: string): LocalizedText => ({ pt, en, es });

export const FITTING_FAMILIES: FittingFamily[] = [
  {
    id: "straight",
    label: t("Retas", "Straight", "Rectas"),
    description: t(
      "Uniões, reduções, bulkheads e conexões macho ou fêmea.",
      "Unions, reducers, bulkheads and male or female connectors.",
      "Uniones, reducciones, bulkheads y conexiones macho o hembra.",
    ),
  },
  {
    id: "elbows",
    label: t("Cotovelos", "Elbows", "Codos"),
    description: t(
      "Mudanças de direção compactas para linhas de instrumentação.",
      "Compact directional changes for instrumentation lines.",
      "Cambios de dirección compactos para líneas de instrumentación.",
    ),
  },
  {
    id: "tees",
    label: t("Tees", "Tees", "Tees"),
    description: t(
      "Derivações iguais, reduzidas, laterais e centrais.",
      "Equal, reducing, lateral and central branches.",
      "Derivaciones iguales, reducidas, laterales y centrales.",
    ),
  },
  {
    id: "crosses",
    label: t("Cruzetas", "Crosses", "Cruces"),
    description: t(
      "Distribuição em quatro vias com sistema dupla anilha.",
      "Four-way distribution with a double ferrule system.",
      "Distribución de cuatro vías con sistema de doble férula.",
    ),
  },
  {
    id: "adapters",
    label: t("Adaptadores", "Adapters", "Adaptadores"),
    description: t(
      "Transições entre tubos, roscas e pontas lisas.",
      "Transitions between tubes, threads and plain ends.",
      "Transiciones entre tubos, roscas y extremos lisos.",
    ),
  },
  {
    id: "components",
    label: t("Componentes", "Components", "Componentes"),
    description: t(
      "Adaptadores flangeados, anilhas, porcas e tampões para montagem.",
      "Flange adapters, ferrules, nuts and caps for assembly.",
      "Adaptadores de brida, férulas, tuercas y tapones para montaje.",
    ),
  },
];

const provisional = "/assets/s68-realistic.png";
const mediaCodes = new Set([
  "F300",
  "S102", "S108", "S121", "S39F", "S39M", "S60", "S61", "S62", "S63",
  "S64", "S64R", "S65", "S66", "S67", "S68", "S68W", "S69", "S70",
  "S71C", "S72C", "S74", "S74F", "S74M", "S75",
]);
const datasheetCodes = new Set([
  "S102", "S108", "S39F", "S39M", "S62", "S63", "S64", "S65", "S66",
  "S67", "S68W", "S69", "S70", "S72C", "S74", "S74F", "S74M",
]);

const product = (
  code: string,
  family: FittingFamilyId,
  catalogPage: number,
  pt: string,
  en: string,
  es: string,
  connectionType: FittingConnectionType,
  _available = false,
): FittingProduct => ({
  code,
  slug: code.toLowerCase(),
  family,
  catalogPage,
  name: t(pt, en, es),
  status: "available",
  image: code === "S68"
    ? provisional
    : mediaCodes.has(code)
      ? `/assets/fittings/products/${code.toLowerCase()}/black.png`
      : provisional,
  productImage: mediaCodes.has(code)
    ? `/assets/fittings/products/${code.toLowerCase()}/product.png`
    : "/assets/fittings/products/s68/product.png",
  drawingImage: mediaCodes.has(code)
    ? `/assets/fittings/products/${code.toLowerCase()}/drawing.png`
    : "/assets/fittings/products/s68/drawing.png",
  datasheet: code === "F300"
    ? "/assets/fittings/products/f300/datasheet.xlsx"
    : datasheetCodes.has(code)
      ? `/assets/fittings/products/${code.toLowerCase()}/datasheet.pdf`
      : undefined,
  imageProvisional: !mediaCodes.has(code),
  connectionType,
});

export const FITTING_PRODUCTS: FittingProduct[] = [
  product("S62", "straight", 6, "União Igual", "Union", "Unión Igual", "od"),
  product("S63", "straight", 7, "União Redução", "Reducing Union", "Unión Reducción", "od-reducing"),
  product("S66", "straight", 11, "União Fêmea", "Female Connector", "Unión Hembra", "threaded"),
  product("S68", "straight", 12, "União Macho", "Male Union", "Unión Macho", "threaded", true),
  product("S68W", "straight", 14, "União Macho Solda Topo", "Male Butt-Weld Connector", "Unión Macho Soldadura a Tope", "weld"),
  product("S74", "straight", 24, "União Bulkhead", "Bulkhead Union", "Unión Bulkhead", "od"),
  product("S75", "straight", 25, "União Redução Bulkhead", "Reducing Bulkhead Union", "Unión Reducción Bulkhead", "od-reducing"),
  product("S74F", "straight", 26, "União Fêmea Bulkhead", "Female Bulkhead Connector", "Unión Hembra Bulkhead", "threaded"),
  product("S74M", "straight", 27, "União Macho Bulkhead", "Male Bulkhead Connector", "Unión Macho Bulkhead", "threaded"),
  product("S65", "elbows", 10, "Cotovelo União", "Union Elbow", "Codo Unión", "od"),
  product("S69", "elbows", 23, "Cotovelo Macho", "Male Elbow", "Codo Macho", "threaded"),
  product("S70", "elbows", 22, "Cotovelo Fêmea", "Female Elbow", "Codo Hembra", "threaded"),
  product("S64", "tees", 8, "Tê União", "Union Tee", "T Unión", "od"),
  product("S64R", "tees", 9, "Tê Redução", "Reducing Tee", "T Reducción", "od-reducing"),
  product("S71C", "tees", 18, "Tê Fêmea Central", "Female Run Tee", "T Hembra Central", "threaded"),
  product("S72C", "tees", 19, "Tê Macho Central", "Male Run Tee", "T Macho Central", "threaded"),
  product("S102", "crosses", 28, "Cruzeta", "Cross", "Cruz", "od"),
  product("S67", "adapters", 29, "Adaptador Tubo Redutor", "Tube Reducing Adapter", "Adaptador Tubo Reductor", "od-reducing"),
  product("S39F", "adapters", 30, "Adaptador Fêmea para Tubo com Ponta Lisa", "Female Plain-End Tube Adapter", "Adaptador Hembra para Tubo Liso", "threaded"),
  product("S39M", "adapters", 31, "Adaptador Macho para Tubo com Ponta Lisa", "Male Plain-End Tube Adapter", "Adaptador Macho para Tubo Liso", "threaded"),
  product("S60", "components", 20, "Anilhas", "Ferrules", "Férulas", "od"),
  product("S61", "components", 20, "Porca", "Nut", "Tuerca", "od"),
  product("S108", "components", 21, "Tampão Tubo", "Tube Plug", "Tapón de Tubo", "od"),
  product("S121", "components", 21, "Tampão Conexão", "Fitting Cap", "Tapón de Conexión", "od"),
  product("F300", "components", 32, "Adaptador para Flange", "Flange Adapter", "Adaptador de Brida", "flange"),
];

const metricRows = [
  ["S68-4x1/8", "4", "1/8", "2,4", "12", "24,6", "31,2", "13,7"],
  ["S68-4x1/4", "4", "1/4", "2,4", "14", "29,7", "36,3", "13,7"],
  ["S68-6x1/8", "6", "1/8", "4,8", "14", "25,4", "32,8", "15,3"],
  ["S68-6x1/4", "6", "1/4", "4,8", "14", "30,5", "37,9", "15,3"],
  ["S68-6x3/8", "6", "3/8", "4,8", "18", "31", "38,4", "15,3"],
  ["S68-6x1/2", "6", "1/2", "4,8", "22", "37,3", "44,7", "15,3"],
  ["S68-8x1/8", "8", "1/8", "4,8", "15", "26,7", "34,2", "16,2"],
  ["S68-8x1/4", "8", "1/4", "6,4", "15", "31,2", "38,7", "16,2"],
  ["S68-8x3/8", "8", "3/8", "6,4", "18", "31,8", "39,3", "16,2"],
  ["S68-8x1/2", "8", "1/2", "6,4", "22", "38,1", "45,6", "16,2"],
  ["S68-10x1/8", "10", "1/8", "4,8", "18", "28,7", "36,3", "17,2"],
  ["S68-10x1/4", "10", "1/4", "7,9", "18", "33,3", "40,9", "17,2"],
  ["S68-10x3/8", "10", "3/8", "7,9", "18", "33,3", "40,9", "17,2"],
  ["S68-10x1/2", "10", "1/2", "7,9", "22", "38,9", "46,5", "17,2"],
  ["S68-10x3/4", "10", "3/4", "7,9", "27", "40,4", "48", "17,2"],
  ["S68-12x1/8", "12", "1/8", "4,8", "22", "28,7", "38,8", "22,8"],
  ["S68-12x1/4", "12", "1/4", "7,1", "22", "33,3", "43,4", "22,8"],
  ["S68-12x3/8", "12", "3/8", "9,5", "22", "33,3", "43,4", "22,8"],
  ["S68-12x1/2", "12", "1/2", "9,5", "22", "38,9", "49", "22,8"],
  ["S68-12x3/4", "12", "3/4", "9,5", "27", "40,4", "50,5", "22,8"],
  ["S68-16x1/2", "16", "1/2", "11,9", "24", "38,9", "49", "24,4"],
  ["S68-20x1/2", "20", "1/2", "11,9", "30", "42,2", "52,3", "26"],
  ["S68-20x3/4", "20", "3/4", "15,9", "30", "42,2", "52,3", "26"],
  ["S68-22x3/4", "22", "3/4", "15,9", "30", "42,2", "52,3", "26"],
  ["S68-22x1", "22", "1", "18,3", "35", "47", "57,1", "26"],
  ["S68-25x3/4", "25", "3/4", "15,9", "35", "45,2", "57,5", "31,3"],
  ["S68-25x1", "25", "1", "21,8", "35", "50", "62,3", "31,3"],
] as const;

const imperialRows = [
  ["S68-1/8x1/8", "1/8", "1/8", "2,28", "7/16\"", "23,9", "30,4", "12,7"],
  ["S68-1/8x1/4", "1/8", "1/4", "2,28", "9/16\"", "28,9", "35,5", "12,7"],
  ["S68-1/8x3/8", "1/8", "3/8", "2,28", "11/16\"", "29,2", "35,8", "12,7"],
  ["S68-1/8x1/2", "1/8", "1/2", "2,28", "7/8\"", "35,5", "42,1", "12,7"],
  ["S68-3/16x1/8", "3/16", "1/8", "3,04", "7/16\"", "24,6", "31,2", "13,7"],
  ["S68-1/4x1/8", "1/4", "1/8", "4,82", "1/2\"", "25,4", "32,7", "15,2"],
  ["S68-1/4x1/4", "1/4", "1/4", "4,82", "9/16\"", "30,5", "37,8", "15,2"],
  ["S68-1/4x3/8", "1/4", "3/8", "4,82", "11/16\"", "30,9", "38,3", "15,2"],
  ["S68-1/4x1/2", "1/4", "1/2", "4,82", "7/8\"", "37,3", "44,7", "15,2"],
  ["S68-1/4x3/4", "1/4", "3/4", "4,82", "1.1/16\"", "38,8", "46,2", "15,2"],
  ["S68-5/16x1/4", "5/16", "1/4", "6,35", "9/16\"", "31,2", "38,6", "16,2"],
  ["S68-5/16x3/8", "5/16", "3/8", "6,35", "11/16\"", "31,7", "39,1", "16,2"],
  ["S68-3/8x1/8", "3/8", "1/8", "4,82", "5/8\"", "27,9", "35,3", "16,8"],
  ["S68-3/8x1/4", "3/8", "1/4", "7,11", "5/8\"", "32,5", "39,8", "16,8"],
  ["S68-3/8x3/8", "3/8", "3/8", "7,11", "11/16\"", "32,5", "39,8", "16,8"],
  ["S68-3/8x1/2", "3/8", "1/2", "7,11", "7/8\"", "38,9", "46,2", "16,8"],
  ["S68-3/8x3/4", "3/8", "3/4", "7,11", "1.1/16\"", "40,3", "47,7", "16,8"],
  ["S68-1/2x1/8", "1/2", "1/8", "4,82", "13/16\"", "28,7", "38,8", "22,9"],
  ["S68-1/2x1/4", "1/2", "1/4", "7,11", "13/16\"", "33,2", "43,4", "22,9"],
  ["S68-1/2x3/8", "1/2", "3/8", "9,65", "13/16\"", "33,2", "43,4", "22,9"],
  ["S68-1/2x1/2", "1/2", "1/2", "10,41", "7/8\"", "38,9", "49", "22,9"],
  ["S68-1/2x3/4", "1/2", "3/4", "10,41", "1.1/16\"", "40,3", "50,5", "22,9"],
  ["S68-1/2x1", "1/2", "1", "10,41", "1.3/8\"", "47", "57,1", "22,9"],
  ["S68-5/8x3/8", "5/8", "3/8", "12,7", "15/16\"", "34", "44,1", "24,4"],
  ["S68-5/8x1/2", "5/8", "1/2", "12,7", "15/16\"", "38,8", "49", "24,4"],
  ["S68-5/8x3/4", "5/8", "3/4", "12,7", "1.1/16\"", "40,3", "50,5", "24,4"],
  ["S68-3/4x3/8", "3/4", "3/8", "9,5", "1.1/16\"", "35", "45,2", "24,4"],
  ["S68-3/4x1/2", "3/4", "1/2", "11,9", "1.1/16\"", "40,3", "50,5", "24,4"],
  ["S68-3/4x3/4", "3/4", "3/4", "15,75", "1.1/16\"", "40,3", "50,5", "24,4"],
  ["S68-3/4x1", "3/4", "1", "15,75", "1.3/8\"", "47", "57,1", "24,4"],
  ["S68-1x1/2", "1", "1/2", "11,9", "1.3/8\"", "45,2", "57,4", "31,2"],
  ["S68-1x3/4", "1", "3/4", "15,75", "1.3/8\"", "45,2", "57,4", "31,2"],
  ["S68-1x1", "1", "1", "22,35", "1.3/8\"", "50", "62,2", "31,2"],
] as const;

export const S68_VARIANTS: S68Variant[] = [
  ...metricRows.map(([code, tubeOD, threadSize, D, W, N, L, I], index) => ({
    variantId: `s68-m-${index + 1}`,
    productCode: "S68",
    code,
    system: "metric" as const,
    tubeOD,
    threadSize,
    dimensions: { D, W, N, L, I },
  })),
  ...imperialRows.map(([code, tubeOD, threadSize, D, E, F, L, C], index) => ({
    variantId: `s68-i-${index + 1}`,
    productCode: "S68",
    code,
    system: "imperial" as const,
    tubeOD,
    threadSize,
    dimensions: { D, E, F, L, C },
  })),
];

export const PRESSURE_TABLES = {
  imperial: {
    title: "Tubos de aço inoxidável ASTM A-269 / A-213 tipos 304 ou 316",
    unit: "psi",
    columns: ["0.028", "0.035", "0.049", "0.065", "0.083", "0.095", "0.109", "0.120"],
    rows: [
      ["1/8", "8550", "10950", "", "", "", "", "", ""],
      ["1/4", "4100", "5200", "7600", "10300", "", "", "", ""],
      ["3/8", "", "3350", "4850", "6550", "", "", "", ""],
      ["1/2", "", "2650", "3750", "5150", "6750", "", "", ""],
      ["3/4", "", "", "2450", "3350", "4250", "4950", "5850", ""],
      ["1", "", "", "", "2400", "3100", "3500", "4200", "4700"],
    ],
  },
  metric: {
    title: "Tubos métricos de aço inoxidável",
    unit: "bar",
    columns: ["0,8", "1", "1,2", "1,5", "1,8", "2", "2,5", "3"],
    rows: [
      ["6", "310", "420", "540", "710", "", "", "", ""],
      ["8", "", "310", "390", "520", "", "", "", ""],
      ["10", "", "240", "300", "400", "510", "580", "", ""],
      ["12", "", "200", "250", "330", "410", "470", "", ""],
      ["15", "", "150", "190", "250", "310", "360", "", ""],
      ["20", "", "", "140", "180", "230", "260", "330", ""],
      ["25", "", "", "", "", "180", "200", "260", "320"],
    ],
  },
  npt: {
    title: "Pressão máxima das conexões roscadas NPT",
    unit: "psi",
    columns: ["Macho", "Fêmea"],
    rows: [
      ["1/8", "10000", "6500"],
      ["1/4", "8000", "6600"],
      ["3/8", "7800", "5300"],
      ["1/2", "7700", "4900"],
      ["3/4", "7300", "4600"],
      ["1", "5300", "4400"],
    ],
  },
} as const;

export const RELATED_PRODUCT_CODES = ["S66", "S68W", "S69", "S71C", "S74M"];

export interface FittingDimensionTable {
  columns: string[];
  rows: string[][];
}

export type FittingDimensionTables = Partial<Record<VariantSystem, FittingDimensionTable>>;

const GENERATED_DIMENSIONS = generatedDimensions as Record<string, FittingDimensionTables>;

export function getProductDimensionTables(code: string): FittingDimensionTables {
  return GENERATED_DIMENSIONS[code.toUpperCase()] ?? {};
}

const cleanSize = (value: string) => value.replaceAll('"', "").trim();
const cleanThreadSize = (value: string) => cleanSize(value).replace(/^(?:R|G)-/i, "");

function splitOdPair(value: string) {
  const parts = cleanSize(value).split(/\s*[xX×]\s*/);
  return { primary: parts[0] ?? "", secondary: parts[1] };
}

const generatedVariants = Object.entries(GENERATED_DIMENSIONS).flatMap(([productCode, tables]) =>
  (Object.entries(tables) as [VariantSystem, FittingDimensionTable][]).flatMap(([system, table]) => {
    const connectionType = FITTING_PRODUCTS.find((product) => product.code === productCode)?.connectionType;
    const threadIndex = table.columns.findIndex((column) => /^(?:P|Rosca|Thread)(?:\s*\(.+\))?$/i.test(column));
    const primaryIndex = table.columns.findIndex((column) => /^(A|Tubo OD|Tube OD)(?:\s*\(.+\))?$/i.test(column));
    const pairedOdIndex = table.columns.findIndex((column) => /^(A1|A2|Tubo OD 2|Tube OD 2)$/i.test(column));
    const flangeIndex = connectionType === "flange"
      ? table.columns.findIndex((column) => /^(Flange NPS|NPS)(?:\s*\(.+\))?$/i.test(column))
      : -1;
    const flangeClassIndex = connectionType === "flange"
      ? table.columns.findIndex((column) => /^(Classe|Class)$/i.test(column))
      : -1;
    const weldIndex = connectionType === "weld"
      ? table.columns.findIndex((column) => /^F$/i.test(column))
      : -1;
    const secondaryIndex = pairedOdIndex > 0 ? pairedOdIndex : weldIndex;
    return table.rows.map((row, index): S68Variant => {
      const odPair = splitOdPair(row[primaryIndex > 0 ? primaryIndex : 1] ?? "");
      const secondaryOD = secondaryIndex > 0
        ? cleanSize(row[secondaryIndex] ?? "")
        : odPair.secondary;
      return {
        variantId: `${productCode.toLowerCase()}-${system === "metric" ? "m" : "i"}-${index + 1}`,
        productCode,
        code: row[0],
        system,
        tubeOD: odPair.primary,
        secondaryOD: secondaryOD || undefined,
        flangeNPS: flangeIndex > 0 ? cleanSize(row[flangeIndex] ?? "") || undefined : undefined,
        flangeClass: flangeClassIndex > 0 ? cleanSize(row[flangeClassIndex] ?? "") || undefined : undefined,
        threadSize: threadIndex > 0 ? cleanThreadSize(row[threadIndex] ?? "") : "",
        dimensions: Object.fromEntries(table.columns.slice(1).map((column, columnIndex) => [column, row[columnIndex + 1] ?? ""])),
      };
    });
  }),
);

export function getProductVariants(code: string) {
  const normalized = code.toUpperCase();
  return normalized === "S68"
    ? S68_VARIANTS
    : generatedVariants.filter((variant) => variant.productCode === normalized);
}

export function getProductByCode(code: string) {
  return FITTING_PRODUCTS.find((item) => item.code.toLowerCase() === code.toLowerCase());
}

export function getVariantById(variantId: string) {
  return S68_VARIANTS.find((variant) => variant.variantId === variantId)
    ?? generatedVariants.find((variant) => variant.variantId === variantId);
}

export function formatFittingVariant(
  variant: S68Variant,
  threadStandard?: ThreadStandard,
) {
  const tube = formatOd(variant.tubeOD, variant.system);
  const connectionType = FITTING_PRODUCTS.find((product) => product.code === variant.productCode)?.connectionType;
  if (connectionType === "flange") {
    return `${variant.productCode} · ${variant.code}`;
  }
  const secondTube = variant.secondaryOD
    ? connectionType === "weld"
      ? ` X ${variant.secondaryOD}${variant.system === "metric" ? " mm" : ""} WELD`
      : ` X ${formatOd(variant.secondaryOD, variant.system)}`
    : "";
  const thread = variant.threadSize
    ? ` X ${variant.threadSize}${threadStandard ? ` ${threadStandard}` : ""}`
    : "";
  return `${variant.productCode} ${tube}${secondTube}${thread}`;
}

export function formatOd(value: string, system: VariantSystem) {
  return system === "metric" ? `${cleanSize(value)} mm OD` : `${cleanSize(value)} OD`;
}

export function formatS68Variant(
  variant: S68Variant,
  threadStandard?: ThreadStandard,
) {
  return formatFittingVariant(variant, threadStandard);
}

export function getFamily(id: string | null | undefined) {
  return FITTING_FAMILIES.find((family) => family.id === id) ?? FITTING_FAMILIES[0];
}
