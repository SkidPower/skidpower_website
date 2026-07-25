import type { Locale } from "@/lib/i18n";
import type { ThreadStandard, VariantSystem } from "@/lib/fittings-catalog";
import generatedDimensions from "@/lib/generated-pipe-fitting-dimensions.json";

export type LocalizedText = Record<Locale, string>;
export type PipeFittingFamilyId =
  | "elbows"
  | "tees"
  | "crosses"
  | "couplings"
  | "nipples"
  | "plugs"
  | "hose";

export type PipeFittingConfiguration =
  | "single-thread"
  | "dual-thread"
  | "hose-thread"
  | "hose-tube";

export interface PipeFittingFamily {
  id: PipeFittingFamilyId;
  label: LocalizedText;
  description: LocalizedText;
}

export interface PipeFittingProduct {
  code: string;
  slug: string;
  family: PipeFittingFamilyId;
  name: LocalizedText;
  summary: LocalizedText;
  configuration: PipeFittingConfiguration;
  primaryLabel: LocalizedText;
  secondaryLabel?: LocalizedText;
  image: string;
  productImage: string;
  drawingImage: string;
  datasheet: string;
  requiresThreadStandard: boolean;
  comparisonScale: number;
}

export interface PipeFittingVariant {
  variantId: string;
  productCode: string;
  code: string;
  system: VariantSystem;
  primarySize: string;
  secondarySize?: string;
  sourceCode: string;
  dimensions: Record<string, string>;
}

export interface PipeFittingDimensionTable {
  columns: string[];
  rows: string[][];
  configurations: Array<{
    sku: string;
    primarySize: string;
    secondarySize: string;
    sourceCode: string;
  }>;
}

type GeneratedProduct = {
  systems: Record<VariantSystem, PipeFittingDimensionTable>;
};

const GENERATED_DIMENSIONS = generatedDimensions as Record<string, GeneratedProduct>;
const t = (pt: string, en: string, es: string): LocalizedText => ({ pt, en, es });

const labels = {
  femaleThread: t("Rosca fêmea", "Female thread", "Rosca hembra"),
  maleThread: t("Rosca macho", "Male thread", "Rosca macho"),
  mixedThread: t("Rosca nominal", "Nominal thread", "Rosca nominal"),
  hoseId: t("Mangueira ID", "Hose ID", "Manguera ID"),
  tubeOd: t("Tubo OD", "Tube OD", "Tubo OD"),
};

export const PIPE_FITTING_FAMILIES: PipeFittingFamily[] = [
  {
    id: "elbows",
    label: t("Cotovelos", "Elbows", "Codos"),
    description: t(
      "Mudanças de direção em 90° com extremidades macho, fêmea ou combinadas.",
      "90-degree direction changes with male, female or combined ends.",
      "Cambios de dirección de 90° con extremos macho, hembra o combinados.",
    ),
  },
  {
    id: "tees",
    label: t("Tees", "Tees", "Tees"),
    description: t(
      "Derivações em três vias para roscas fêmea e configurações macho-fêmea.",
      "Three-way branches for female threads and male-female configurations.",
      "Derivaciones de tres vías para roscas hembra y configuraciones macho-hembra.",
    ),
  },
  {
    id: "crosses",
    label: t("Cruzetas", "Crosses", "Cruces"),
    description: t(
      "Distribuição roscada em quatro vias para linhas compactas.",
      "Four-way threaded distribution for compact lines.",
      "Distribución roscada de cuatro vías para líneas compactas.",
    ),
  },
  {
    id: "couplings",
    label: t("Luvas e adaptadores", "Couplings & Adapters", "Manguitos y Adaptadores"),
    description: t(
      "Uniões, reduções e transições entre roscas macho e fêmea.",
      "Couplings, reducers and transitions between male and female threads.",
      "Uniones, reducciones y transiciones entre roscas macho y hembra.",
    ),
  },
  {
    id: "nipples",
    label: t("Niples", "Nipples", "Niples"),
    description: t(
      "Niples sextavados, longos e reduzidos para montagem roscada.",
      "Hex, long and reducing nipples for threaded assemblies.",
      "Niples hexagonales, largos y reducidos para montajes roscados.",
    ),
  },
  {
    id: "plugs",
    label: t("Tampões", "Caps & Plugs", "Tapones"),
    description: t(
      "Fechamento de extremidades com tampão fêmea ou bujão macho.",
      "End closure with female caps or male plugs.",
      "Cierre de extremos con tapón hembra o macho.",
    ),
  },
  {
    id: "hose",
    label: t("Conexões para mangueira", "Hose Connections", "Conexiones para Manguera"),
    description: t(
      "Terminações para mangueira com rosca macho, fêmea ou ponta para tubo.",
      "Hose ends with male thread, female thread or tube stem.",
      "Terminales para manguera con rosca macho, hembra o espiga para tubo.",
    ),
  },
];

const drawingExtensions: Partial<Record<string, "jpg" | "jpeg" | "png">> = {
  K100M: "png",
  K101C: "jpeg",
  K103: "jpeg",
  K108: "jpeg",
  K130F: "jpeg",
  K130LT: "jpeg",
  K130M: "jpeg",
};

const spreadsheetCodes = new Set(["K101C", "K103", "K108", "K130F", "K130LT", "K130M"]);

function product(
  code: string,
  family: PipeFittingFamilyId,
  pt: string,
  en: string,
  es: string,
  summaryPt: string,
  summaryEn: string,
  summaryEs: string,
  configuration: PipeFittingConfiguration,
  primaryLabel: LocalizedText,
  secondaryLabel?: LocalizedText,
  comparisonScale = 1.18,
): PipeFittingProduct {
  const slug = code.toLowerCase();
  const drawingExtension = drawingExtensions[code] ?? "png";
  return {
    code,
    slug,
    family,
    name: t(pt, en, es),
    summary: t(summaryPt, summaryEn, summaryEs),
    configuration,
    primaryLabel,
    secondaryLabel,
    image: `/assets/pipe-fittings/products/${slug}/black.png`,
    productImage: `/assets/pipe-fittings/products/${slug}/product.png`,
    drawingImage: `/assets/pipe-fittings/products/${slug}/drawing.${drawingExtension}`,
    datasheet: `/assets/pipe-fittings/products/${slug}/datasheet.${spreadsheetCodes.has(code) ? "xlsx" : "pdf"}`,
    requiresThreadStandard: configuration !== "hose-tube",
    comparisonScale,
  };
}

export const PIPE_FITTING_PRODUCTS: PipeFittingProduct[] = [
  product("K100", "elbows", "Cotovelo Fêmea", "Female Elbow", "Codo Hembra",
    "Cotovelo de 90° com duas extremidades de rosca fêmea.", "90-degree elbow with two female threaded ends.", "Codo de 90° con dos extremos de rosca hembra.",
    "single-thread", labels.femaleThread, undefined, 1.2),
  product("K100M", "elbows", "Cotovelo Macho", "Male Elbow", "Codo Macho",
    "Cotovelo de 90° com duas extremidades de rosca macho.", "90-degree elbow with two male threaded ends.", "Codo de 90° con dos extremos de rosca macho.",
    "single-thread", labels.maleThread, undefined, 1.17),
  product("K116", "elbows", "Cotovelo Macho-Fêmea", "Street Elbow", "Codo Macho-Hembra",
    "Transição angular entre uma rosca fêmea e uma rosca macho.", "Angular transition between one female and one male thread.", "Transición angular entre una rosca hembra y una rosca macho.",
    "dual-thread", labels.femaleThread, labels.maleThread, 1.15),

  product("K101", "tees", "Tê Fêmea", "Female Tee", "T Hembra",
    "Derivação em três vias com extremidades de rosca fêmea.", "Three-way branch with female threaded ends.", "Derivación de tres vías con extremos de rosca hembra.",
    "single-thread", labels.femaleThread, undefined, 1.12),
  product("K101C", "tees", "Tê Macho Central", "Male Branch Tee", "T Macho Central",
    "Tê com rosca macho no ramal central e roscas fêmea na passagem.", "Tee with a male center branch and female run threads.", "T con rosca macho en el ramal central y roscas hembra en el paso.",
    "single-thread", labels.mixedThread, undefined, 1.08),
  product("K101L", "tees", "Tê Macho Lateral", "Male Run Tee", "T Macho Lateral",
    "Tê com conexão macho na passagem lateral e extremidades fêmea.", "Tee with a male run connection and female ends.", "T con conexión macho lateral y extremos hembra.",
    "single-thread", labels.mixedThread, undefined, 1.1),

  product("K102", "crosses", "Cruzeta Fêmea", "Female Cross", "Cruz Hembra",
    "Distribuição em quatro vias com roscas fêmea.", "Four-way distribution with female threads.", "Distribución de cuatro vías con roscas hembra.",
    "single-thread", labels.femaleThread, undefined, 1.08),

  product("K103", "couplings", "Luva Fêmea", "Female Coupling", "Manguito Hembra",
    "União reta entre duas roscas macho de mesmo tamanho.", "Straight coupling between two equal male threads.", "Unión recta entre dos roscas macho del mismo tamaño.",
    "single-thread", labels.femaleThread, undefined, 1.2),
  product("K110", "couplings", "Bucha de Redução", "Reducing Bushing", "Buje de Reducción",
    "Redução entre rosca macho de maior diâmetro e rosca fêmea menor.", "Reduction from a larger male thread to a smaller female thread.", "Reducción de una rosca macho mayor a una rosca hembra menor.",
    "dual-thread", labels.maleThread, labels.femaleThread, 1.23),
  product("K119", "couplings", "Luva de Redução", "Reducing Coupling", "Manguito de Reducción",
    "Transição reta entre duas roscas fêmea de tamanhos diferentes.", "Straight transition between two different female thread sizes.", "Transición recta entre dos roscas hembra de tamaños diferentes.",
    "dual-thread", labels.femaleThread, labels.femaleThread, 1.17),
  product("K120", "couplings", "Adaptador Macho-Fêmea", "Male-Female Adapter", "Adaptador Macho-Hembra",
    "Adaptador reto para transição entre rosca fêmea e rosca macho.", "Straight adapter between female and male threads.", "Adaptador recto entre rosca hembra y rosca macho.",
    "dual-thread", labels.femaleThread, labels.maleThread, 1.22),

  product("K113", "nipples", "Niple Longo Sextavado", "Long Hex Nipple", "Niple Largo Hexagonal",
    "Niple macho com comprimento estendido para afastamento entre componentes.", "Male nipple with extended length for component spacing.", "Niple macho con longitud extendida para separar componentes.",
    "single-thread", labels.maleThread, undefined, 1.1),
  product("K122", "nipples", "Niple Sextavado", "Hex Nipple", "Niple Hexagonal",
    "União reta macho-macho com sextavado central.", "Male-to-male straight connection with center hex.", "Unión recta macho-macho con hexágono central.",
    "single-thread", labels.maleThread, undefined, 1.2),
  product("K123", "nipples", "Niple de Redução", "Reducing Nipple", "Niple de Reducción",
    "Niple macho-macho para transição entre diâmetros de rosca.", "Male-to-male nipple for transitioning thread sizes.", "Niple macho-macho para transición entre tamaños de rosca.",
    "dual-thread", labels.maleThread, labels.maleThread, 1.18),

  product("K108", "plugs", "Tampão Fêmea", "Female Cap", "Tapón Hembra",
    "Fechamento de extremidade com rosca fêmea.", "Female-thread end closure.", "Cierre de extremo con rosca hembra.",
    "single-thread", labels.femaleThread, undefined, 1.2),
  product("K121", "plugs", "Bujão Sextavado", "Hex Plug", "Tapón Hexagonal",
    "Fechamento compacto de porta com rosca macho.", "Compact male-thread port closure.", "Cierre compacto de puerto con rosca macho.",
    "single-thread", labels.maleThread, undefined, 1.25),

  product("K130F", "hose", "Conector Fêmea de Mangueira", "Female Hose Connector", "Conector Hembra de Manguera",
    "Espigão para mangueira com conexão de rosca fêmea.", "Hose barb with a female threaded connection.", "Espiga para manguera con conexión de rosca hembra.",
    "hose-thread", labels.hoseId, labels.femaleThread, 1.16),
  product("K130M", "hose", "Conector Macho de Mangueira", "Male Hose Connector", "Conector Macho de Manguera",
    "Espigão para mangueira com conexão de rosca macho.", "Hose barb with a male threaded connection.", "Espiga para manguera con conexión de rosca macho.",
    "hose-thread", labels.hoseId, labels.maleThread, 1.16),
  product("K130LT", "hose", "Tubo para Conector de Mangueira", "Hose Tube Stem", "Tubo para Conector de Manguera",
    "Espigão para mangueira com ponta lisa para conexão de tubo.", "Hose barb with a plain tube connection end.", "Espiga para manguera con extremo liso para conexión de tubo.",
    "hose-tube", labels.hoseId, labels.tubeOd, 1.08),
];

export const PIPE_FITTING_PRESSURE_TABLE = {
  unit: "psi",
  columns: ["Inox 316L · Macho", "Inox 316L · Fêmea", "Latão · Macho", "Latão · Fêmea"],
  rows: [
    ["1/16", "11000", "6700", "5500", "3300"],
    ["1/8", "10000", "6500", "5000", "3200"],
    ["1/4", "8000", "6600", "4000", "3300"],
    ["3/8", "7800", "5300", "3900", "2600"],
    ["1/2", "7700", "4900", "3800", "2400"],
    ["3/4", "7300", "4600", "3600", "2300"],
    ["1", "5300", "4400", "2600", "2200"],
    ["1 1/4", "6000", "5000", "3000", "2500"],
    ["1 1/2", "5000", "4600", "2500", "2300"],
    ["2", "3900", "3900", "1900", "1900"],
  ],
} as const;

export const PIPE_THREAD_STANDARDS = ["NPT", "BSPT"] as const satisfies readonly ThreadStandard[];

export function getPipeFittingDimensionTables(code: string) {
  return GENERATED_DIMENSIONS[code.toUpperCase()]?.systems ?? {};
}

const generatedVariants: PipeFittingVariant[] = Object.entries(GENERATED_DIMENSIONS).flatMap(
  ([productCode, product]) =>
    (Object.entries(product.systems) as [VariantSystem, PipeFittingDimensionTable][]).flatMap(
      ([system, table]) =>
        table.configurations.map((configuration, index) => ({
          variantId: `pipe-${productCode.toLowerCase()}-${system === "imperial" ? "i" : "m"}-${index + 1}`,
          productCode,
          code: configuration.sku,
          system,
          primarySize: configuration.primarySize,
          secondarySize: configuration.secondarySize || undefined,
          sourceCode: configuration.sourceCode,
          dimensions: Object.fromEntries(
            table.columns.slice(1).map((column, columnIndex) => [
              column,
              table.rows[index]?.[columnIndex + 1] ?? "",
            ]),
          ),
        })),
    ),
);

export function getPipeFittingVariants(code: string) {
  return generatedVariants.filter((variant) => variant.productCode === code.toUpperCase());
}

export function getPipeFittingVariantById(variantId: string) {
  return generatedVariants.find((variant) => variant.variantId === variantId);
}

export function getPipeFittingProduct(code: string) {
  return PIPE_FITTING_PRODUCTS.find((product) => product.code.toLowerCase() === code.toLowerCase());
}

export function getPipeFittingFamily(id: string | null | undefined) {
  return PIPE_FITTING_FAMILIES.find((family) => family.id === id) ?? PIPE_FITTING_FAMILIES[0];
}

export function formatPipeFittingVariant(
  variant: PipeFittingVariant,
  threadStandard?: ThreadStandard,
) {
  return `${variant.code}${threadStandard ? ` ${threadStandard}` : ""}`;
}
