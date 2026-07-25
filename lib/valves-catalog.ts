import type { Locale } from "@/lib/i18n";
import type { FittingMaterial } from "@/lib/fittings-materials";
import type { ThreadStandard } from "@/lib/fittings-catalog";

export type ValveFamilyId = "check" | "needle" | "ball-s6800" | "ball-s710";
export type ValveSystem = "imperial" | "metric";

type LocalizedText = Record<Locale, string>;

export interface ValveDimension {
  imperial: string;
  metric: string;
}

export interface ValveVariant {
  variantId: string;
  productCode: string;
  system: ValveSystem;
  size: string;
  dimensions: Record<string, ValveDimension>;
  pressure?: string;
}

export interface ValveProduct {
  code: string;
  slug: string;
  family: ValveFamilyId;
  name: LocalizedText;
  description: LocalizedText;
  application: LocalizedText;
  connectionType: "tube" | "threaded";
  threadStandards?: ThreadStandard[];
  materials: FittingMaterial[];
  primaryLabel: LocalizedText;
  dimensionColumns: string[];
  pressureProfile: "s400" | "s99" | "s6800" | "s710";
  productImage: string;
  drawingImage: string;
  blackImage: string;
}

export interface ValveFamily {
  id: ValveFamilyId;
  label: LocalizedText;
  description: LocalizedText;
}

const text = (pt: string, en: string, es: string): LocalizedText => ({ pt, en, es });
const dimension = (imperial: string, metric: string): ValveDimension => ({ imperial, metric });
const pathFor = (code: string, file: string) =>
  `/assets/valves/products/${code.toLowerCase()}/${file}.png`;

export const VALVE_FAMILIES: ValveFamily[] = [
  {
    id: "check",
    label: text("Retenção S400", "S400 Check Valves", "Retención S400"),
    description: text(
      "Bloqueio automático do retorno de fluxo em linhas de instrumentação.",
      "Automatic reverse-flow protection for instrumentation lines.",
      "Bloqueo automático del retorno de flujo en líneas de instrumentación.",
    ),
  },
  {
    id: "needle",
    label: text("Agulha S99", "S99 Needle Valves", "Aguja S99"),
    description: text(
      "Regulagem fina e isolamento manual com castelo bipartido.",
      "Fine regulation and manual isolation with a split-bonnet construction.",
      "Regulación fina y aislamiento manual con bonete dividido.",
    ),
  },
  {
    id: "ball-s6800",
    label: text("Esfera S6800", "S6800 Ball Valves", "Esfera S6800"),
    description: text(
      "Bloqueio de duas vias, montagem angular e comutação de três vias.",
      "Two-way shutoff, angle installation and three-way switching.",
      "Bloqueo de dos vías, montaje angular y conmutación de tres vías.",
    ),
  },
  {
    id: "ball-s710",
    label: text("Esfera S710", "S710 Ball Valves", "Esfera S710"),
    description: text(
      "Válvulas de passagem ampliada para linhas de processo.",
      "Larger-bore ball valves for process lines.",
      "Válvulas de paso ampliado para líneas de proceso.",
    ),
  },
];

export const VALVE_PRODUCTS: ValveProduct[] = [
  {
    code: "S400",
    slug: "s400",
    family: "check",
    name: text("Válvula de Retenção Dupla Anilha", "Double Ferrule Check Valve", "Válvula de Retención Doble Férula"),
    description: text(
      "Retenção em linha com conexões dupla anilha nas duas extremidades.",
      "Inline check valve with double ferrule connections at both ends.",
      "Retención en línea con conexiones de doble férula en ambos extremos.",
    ),
    application: text("Proteção contra retorno em linhas de instrumentação.", "Reverse-flow protection in instrumentation lines.", "Protección contra retorno en líneas de instrumentación."),
    connectionType: "tube",
    materials: ["ss316l"],
    primaryLabel: text("Tubo OD", "Tube OD", "Tubo OD"),
    dimensionColumns: ["A", "B", "C"],
    pressureProfile: "s400",
    productImage: pathFor("S400", "product"),
    drawingImage: pathFor("S400", "drawing"),
    blackImage: pathFor("S400", "black"),
  },
  {
    code: "S400F",
    slug: "s400f",
    family: "check",
    name: text("Válvula de Retenção Rosca Fêmea", "Female Thread Check Valve", "Válvula de Retención Rosca Hembra"),
    description: text("Retenção em linha com roscas fêmea nas extremidades.", "Inline check valve with female threaded ends.", "Retención en línea con roscas hembra en los extremos."),
    application: text("Proteção de linhas roscadas contra fluxo reverso.", "Reverse-flow protection for threaded lines.", "Protección de líneas roscadas contra flujo inverso."),
    connectionType: "threaded",
    threadStandards: ["NPT"],
    materials: ["ss316l"],
    primaryLabel: text("Rosca", "Thread", "Rosca"),
    dimensionColumns: ["A", "B", "C"],
    pressureProfile: "s400",
    productImage: pathFor("S400F", "product"),
    drawingImage: pathFor("S400F", "drawing"),
    blackImage: pathFor("S400F", "black"),
  },
  {
    code: "S400M",
    slug: "s400m",
    family: "check",
    name: text("Válvula de Retenção Rosca Macho", "Male Thread Check Valve", "Válvula de Retención Rosca Macho"),
    description: text("Retenção em linha com roscas macho nas extremidades.", "Inline check valve with male threaded ends.", "Retención en línea con roscas macho en los extremos."),
    application: text("Proteção compacta contra retorno em interfaces roscadas.", "Compact reverse-flow protection at threaded interfaces.", "Protección compacta contra retorno en interfaces roscadas."),
    connectionType: "threaded",
    threadStandards: ["NPT"],
    materials: ["ss316l"],
    primaryLabel: text("Rosca", "Thread", "Rosca"),
    dimensionColumns: ["A", "B", "C"],
    pressureProfile: "s400",
    productImage: pathFor("S400M", "product"),
    drawingImage: pathFor("S400M", "drawing"),
    blackImage: pathFor("S400M", "black"),
  },
  {
    code: "S99",
    slug: "s99",
    family: "needle",
    name: text("Válvula Agulha Dupla Anilha", "Double Ferrule Needle Valve", "Válvula Aguja Doble Férula"),
    description: text("Regulagem e isolamento com conexões dupla anilha.", "Regulation and isolation with double ferrule connections.", "Regulación y aislamiento con conexiones de doble férula."),
    application: text("Ajuste gradual de vazão em instrumentação e amostragem.", "Gradual flow adjustment in instrumentation and sampling.", "Ajuste gradual de caudal en instrumentación y muestreo."),
    connectionType: "tube",
    materials: ["ss316l", "special"],
    primaryLabel: text("Tubo OD", "Tube OD", "Tubo OD"),
    dimensionColumns: ["Orifício", "Cv", "A", "H", "F"],
    pressureProfile: "s99",
    productImage: pathFor("S99", "product"),
    drawingImage: pathFor("S99", "drawing"),
    blackImage: pathFor("S99", "black"),
  },
  {
    code: "S99F",
    slug: "s99f",
    family: "needle",
    name: text("Válvula Agulha Rosca Fêmea", "Female Thread Needle Valve", "Válvula Aguja Rosca Hembra"),
    description: text("Regulagem e isolamento com conexões roscadas fêmea.", "Regulation and isolation with female threaded connections.", "Regulación y aislamiento con conexiones roscadas hembra."),
    application: text("Controle manual de vazão em linhas roscadas.", "Manual flow control in threaded lines.", "Control manual de caudal en líneas roscadas."),
    connectionType: "threaded",
    threadStandards: ["NPT"],
    materials: ["ss316l", "special"],
    primaryLabel: text("Rosca", "Thread", "Rosca"),
    dimensionColumns: ["Orifício", "Cv", "A", "H", "F"],
    pressureProfile: "s99",
    productImage: pathFor("S99F", "product"),
    drawingImage: pathFor("S99F", "drawing"),
    blackImage: pathFor("S99F", "black"),
  },
  {
    code: "S6800",
    slug: "s6800",
    family: "ball-s6800",
    name: text("Válvula Esfera Dupla Anilha", "Double Ferrule Ball Valve", "Válvula Esfera Doble Férula"),
    description: text("Bloqueio de duas vias com conexões dupla anilha.", "Two-way shutoff with double ferrule connections.", "Bloqueo de dos vías con conexiones de doble férula."),
    application: text("Abertura e fechamento de linhas de instrumentação.", "Opening and closing instrumentation lines.", "Apertura y cierre de líneas de instrumentación."),
    connectionType: "tube",
    materials: ["ss316l", "uns-s32750", "brass", "special"],
    primaryLabel: text("Tubo OD", "Tube OD", "Tubo OD"),
    dimensionColumns: ["L", "D × E", "Orifício"],
    pressureProfile: "s6800",
    productImage: pathFor("S6800", "product"),
    drawingImage: pathFor("S6800", "drawing"),
    blackImage: pathFor("S6800", "black"),
  },
  {
    code: "S6800A",
    slug: "s6800a",
    family: "ball-s6800",
    name: text("Válvula Esfera Angular Dupla Anilha", "Angle Double Ferrule Ball Valve", "Válvula Esfera Angular Doble Férula"),
    description: text("Bloqueio de duas vias em configuração angular compacta.", "Two-way shutoff in a compact angle configuration.", "Bloqueo de dos vías en configuración angular compacta."),
    application: text("Mudança de direção e bloqueio no mesmo componente.", "Direction change and shutoff in one component.", "Cambio de dirección y bloqueo en un mismo componente."),
    connectionType: "tube",
    materials: ["ss316l", "uns-s32750", "special"],
    primaryLabel: text("Tubo OD", "Tube OD", "Tubo OD"),
    dimensionColumns: ["Orifício", "Cv", "A", "B", "C", "D", "E", "W", "F"],
    pressureProfile: "s6800",
    productImage: pathFor("S6800A", "product"),
    drawingImage: pathFor("S6800A", "drawing"),
    blackImage: pathFor("S6800A", "black"),
  },
  {
    code: "S6800F",
    slug: "s6800f",
    family: "ball-s6800",
    name: text("Válvula Esfera Rosca Fêmea", "Female Thread Ball Valve", "Válvula Esfera Rosca Hembra"),
    description: text("Bloqueio de duas vias com conexões roscadas fêmea.", "Two-way shutoff with female threaded connections.", "Bloqueo de dos vías con conexiones roscadas hembra."),
    application: text("Isolamento rápido em linhas roscadas de instrumentação.", "Fast isolation in threaded instrumentation lines.", "Aislamiento rápido en líneas roscadas de instrumentación."),
    connectionType: "threaded",
    threadStandards: ["NPT"],
    materials: ["ss316l", "uns-s32750", "brass", "special"],
    primaryLabel: text("Rosca", "Thread", "Rosca"),
    dimensionColumns: ["L", "D × E", "Orifício"],
    pressureProfile: "s6800",
    productImage: pathFor("S6800F", "product"),
    drawingImage: pathFor("S6800F", "drawing"),
    blackImage: pathFor("S6800F", "black"),
  },
  {
    code: "S6803",
    slug: "s6803",
    family: "ball-s6800",
    name: text("Válvula Esfera 3 Vias Dupla Anilha", "3-Way Double Ferrule Ball Valve", "Válvula Esfera 3 Vías Doble Férula"),
    description: text("Comutação de três vias com conexões dupla anilha.", "Three-way switching with double ferrule connections.", "Conmutación de tres vías con conexiones de doble férula."),
    application: text("Seleção ou desvio de fluxo em linhas de instrumentação.", "Flow selection or diversion in instrumentation lines.", "Selección o desvío de flujo en líneas de instrumentación."),
    connectionType: "tube",
    materials: ["ss316l", "uns-s32750", "special"],
    primaryLabel: text("Tubo OD", "Tube OD", "Tubo OD"),
    dimensionColumns: ["L", "D × E", "Orifício"],
    pressureProfile: "s6800",
    productImage: pathFor("S6803", "product"),
    drawingImage: pathFor("S6803", "drawing"),
    blackImage: pathFor("S6803", "black"),
  },
  {
    code: "S6803F",
    slug: "s6803f",
    family: "ball-s6800",
    name: text("Válvula Esfera 3 Vias Rosca Fêmea", "3-Way Female Thread Ball Valve", "Válvula Esfera 3 Vías Rosca Hembra"),
    description: text("Comutação de três vias com conexões roscadas fêmea.", "Three-way switching with female threaded connections.", "Conmutación de tres vías con conexiones roscadas hembra."),
    application: text("Seleção ou desvio de fluxo em tubulações roscadas.", "Flow selection or diversion in threaded piping.", "Selección o desvío de flujo en tuberías roscadas."),
    connectionType: "threaded",
    threadStandards: ["NPT"],
    materials: ["ss316l", "uns-s32750", "special"],
    primaryLabel: text("Rosca", "Thread", "Rosca"),
    dimensionColumns: ["L", "D × E", "Orifício"],
    pressureProfile: "s6800",
    productImage: pathFor("S6803F", "product"),
    drawingImage: pathFor("S6803F", "drawing"),
    blackImage: pathFor("S6803F", "black"),
  },
  {
    code: "S710",
    slug: "s710",
    family: "ball-s710",
    name: text("Válvula Esfera de Processo Dupla Anilha", "Double Ferrule Process Ball Valve", "Válvula Esfera de Proceso Doble Férula"),
    description: text("Bloqueio de processo com conexões dupla anilha e passagem ampliada.", "Process shutoff with double ferrule ends and a larger flow passage.", "Bloqueo de proceso con conexiones de doble férula y paso ampliado."),
    application: text("Isolamento de linhas de processo e utilidades industriais.", "Isolation of process and industrial utility lines.", "Aislamiento de líneas de proceso y utilidades industriales."),
    connectionType: "tube",
    materials: ["ss316l"],
    primaryLabel: text("Tubo OD", "Tube OD", "Tubo OD"),
    dimensionColumns: ["L", "Orifício"],
    pressureProfile: "s710",
    productImage: pathFor("S710", "product"),
    drawingImage: pathFor("S710", "drawing"),
    blackImage: pathFor("S710", "black"),
  },
  {
    code: "S710F",
    slug: "s710f",
    family: "ball-s710",
    name: text("Válvula Esfera de Processo Rosca Fêmea", "Female Thread Process Ball Valve", "Válvula Esfera de Proceso Rosca Hembra"),
    description: text("Bloqueio de processo com conexões roscadas fêmea.", "Process shutoff with female threaded connections.", "Bloqueo de proceso con conexiones roscadas hembra."),
    application: text("Isolamento de linhas roscadas de processo e utilidades.", "Isolation of threaded process and utility lines.", "Aislamiento de líneas roscadas de proceso y utilidades."),
    connectionType: "threaded",
    threadStandards: ["NPT"],
    materials: ["ss316l"],
    primaryLabel: text("Rosca", "Thread", "Rosca"),
    dimensionColumns: ["L", "Orifício"],
    pressureProfile: "s710",
    productImage: pathFor("S710F", "product"),
    drawingImage: pathFor("S710F", "drawing"),
    blackImage: pathFor("S710F", "black"),
  },
];

const d = (imperial: string, metric: string) => dimension(imperial, metric);
const valveVariant = (
  code: string,
  system: ValveSystem,
  size: string,
  dimensions: Record<string, ValveDimension>,
  pressure?: string,
): ValveVariant => ({
  variantId: `valve-${code.toLowerCase()}-${system}-${size.replaceAll("/", "_").replaceAll(" ", "-")}`,
  productCode: code,
  system,
  size,
  dimensions,
  pressure,
});

const s400Rows: Record<string, Array<[string, string, string, string]>> = {
  S400: [
    ["1/8", "2.28|57.8", "11/16|17.46", "6000 psig · 413 bar"],
    ["1/4", "2.43|61.8", "11/16|17.46", "6000 psig · 413 bar"],
    ["3/8", "2.76|70.0", "1|25.40", "6000 psig · 413 bar"],
    ["1/2", "2.96|75.3", "1|25.40", "6000 psig · 413 bar"],
    ["3/4", "3.52|89.5", "1 5/8|41.28", "5000 psig · 344 bar"],
    ["1", "3.88|98.5", "1 11/16|42.86", "4700 psig · 323 bar"],
  ],
  S400F: [
    ["1/8", "1.73|44.0", "5/8|15.88", "6000 psig · 413 bar"],
    ["1/4", "2.13|54.1", "11/16|17.46", "6000 psig · 413 bar"],
    ["3/8", "2.55|64.8", "1|25.40", "5000 psig · 344 bar"],
    ["1/2", "3.03|77.0", "1 1/16|26.99", "4600 psig · 316 bar"],
    ["3/4", "3.23|82.0", "1 5/8|41.28", "4300 psig · 296 bar"],
    ["1", "3.83|97.3", "1 5/8|41.28", "4100 psig · 282 bar"],
  ],
  S400M: [
    ["1/8", "1.80|45.6", "11/16|17.46", "6000 psig · 413 bar"],
    ["1/4", "2.17|55.0", "11/16|17.46", "6000 psig · 413 bar"],
    ["3/8", "2.36|60.0", "1|25.40", "6000 psig · 413 bar"],
    ["1/2", "2.72|69.2", "1|25.40", "4600 psig · 317 bar"],
    ["3/4", "3.29|83.5", "1 5/8|41.28", "5000 psig · 344 bar"],
    ["1", "3.67|93.3", "1 5/8|41.28", "5000 psig · 344 bar"],
  ],
};

const s400Variants = Object.entries(s400Rows).flatMap(([code, rows]) =>
  rows.map(([size, a, b, pressure]) => {
    const [aIn, aMm] = a.split("|");
    const [bIn, bMm] = b.split("|");
    return valveVariant(code, "imperial", size, {
      A: d(aIn, aMm),
      B: d(bIn, bMm),
      C: d(size, String(Number.parseFloat(size.includes("/") ? `${evalFraction(size)}` : size) * 25.4).replace(/(\.\d{2}).+/, "$1")),
    }, pressure);
  }),
);

function evalFraction(value: string) {
  if (!value.includes("/")) return Number(value);
  const [numerator, denominator] = value.split("/").map(Number);
  return numerator / denominator;
}

const s99Variants: ValveVariant[] = [
  valveVariant("S99", "imperial", "1/4", { Orifício: d("0.17", "4.4"), Cv: d("0.37", "0.37"), A: d("2.40", "61.0"), H: d("3.39", "86"), F: d("1.75", "44.4") }),
  valveVariant("S99", "imperial", "3/8", { Orifício: d("0.25", "6.4"), Cv: d("0.73", "0.73"), A: d("2.76", "70.0"), H: d("3.46", "88"), F: d("2.23", "56.6") }),
  valveVariant("S99", "imperial", "1/2", { Orifício: d("0.37", "9.5"), Cv: d("1.80", "1.80"), A: d("2.99", "76.0"), H: d("3.54", "90"), F: d("2.50", "63.5") }),
  valveVariant("S99", "metric", "6", { Orifício: d("0.17", "4.4"), Cv: d("0.37", "0.37"), A: d("2.36", "60.0"), H: d("3.39", "86"), F: d("1.75", "44.4") }),
  valveVariant("S99", "metric", "8", { Orifício: d("0.25", "6.4"), Cv: d("0.73", "0.73"), A: d("2.68", "68.0"), H: d("3.39", "86"), F: d("2.23", "56.6") }),
  valveVariant("S99", "metric", "10", { Orifício: d("0.25", "6.4"), Cv: d("0.73", "0.73"), A: d("2.76", "70.0"), H: d("3.46", "88"), F: d("2.23", "56.6") }),
  valveVariant("S99", "metric", "12", { Orifício: d("0.37", "9.5"), Cv: d("1.80", "1.80"), A: d("2.99", "76.0"), H: d("3.54", "90"), F: d("2.50", "63.5") }),
  valveVariant("S99", "metric", "14", { Orifício: d("0.37", "9.5"), Cv: d("1.80", "1.80"), A: d("2.99", "76.0"), H: d("3.54", "90"), F: d("2.50", "63.5") }),
  valveVariant("S99F", "imperial", "1/8", { Orifício: d("0.09", "2.4"), Cv: d("0.15", "0.15"), A: d("1.97", "50"), H: d("2.83", "72"), F: d("1.12", "28.4") }),
  valveVariant("S99F", "imperial", "1/4", { Orifício: d("0.17", "4.4"), Cv: d("0.37", "0.37"), A: d("2.05", "52"), H: d("3.39", "86"), F: d("1.75", "44.4") }),
  valveVariant("S99F", "imperial", "3/8", { Orifício: d("0.25", "6.4"), Cv: d("0.73", "0.73"), A: d("2.24", "57"), H: d("3.46", "88"), F: d("2.23", "56.6") }),
  valveVariant("S99F", "imperial", "1/2", { Orifício: d("0.37", "9.5"), Cv: d("1.80", "1.80"), A: d("2.76", "70"), H: d("3.54", "90"), F: d("2.50", "63.5") }),
];

const s6800Base = [
  ["imperial", "1/8", "2.83", "72", "16 × 6.4", "0.093", "2.4"],
  ["imperial", "1/4", "3.31", "84", "16 × 6.4", "0.170", "4.2"],
  ["imperial", "3/8", "3.78", "96", "20 × 6.4", "0.250", "6.4"],
  ["imperial", "1/2", "4.09", "104", "23 × 9.7", "0.410", "10.3"],
  ["imperial", "3/4", "4.41", "112", "23 × 9.7", "0.410", "10.3"],
  ["metric", "3", "2.83", "72", "16 × 6.4", "0.093", "2.4"],
  ["metric", "4", "2.83", "72", "16 × 6.4", "0.093", "2.4"],
  ["metric", "6", "3.31", "84", "16 × 6.4", "0.170", "4.2"],
  ["metric", "8", "3.78", "96", "16 × 6.4", "0.170", "4.2"],
  ["metric", "10", "3.78", "96", "20 × 6.4", "0.250", "6.4"],
  ["metric", "12", "4.09", "104", "20 × 6.4", "0.250", "6.4"],
  ["metric", "14", "4.09", "104", "23 × 9.7", "0.410", "10.3"],
  ["metric", "16", "4.09", "104", "23 × 9.7", "0.410", "10.3"],
  ["metric", "18", "4.41", "112", "23 × 9.7", "0.410", "10.3"],
  ["metric", "20", "4.41", "112", "23 × 9.7", "0.410", "10.3"],
] as const;

const s6800TubeVariants = (code: "S6800" | "S6803") =>
  s6800Base
    .filter(([system]) => code === "S6800" || system === "imperial")
    .map(([system, size, lIn, lMm, hex, holeIn, holeMm]) =>
      valveVariant(code, system, size, { L: d(lIn, lMm), "D × E": d("", hex), Orifício: d(holeIn, holeMm) }),
    );

const s6800ThreadVariants = (code: "S6800F" | "S6803F") =>
  [
    ["1/8", "2.52", "64", "16 × 6.4", "0.093", "2.4"],
    ["1/4", "2.99", "76", "16 × 6.4", "0.170", "4.2"],
    ["3/8", "3.70", "94", "20 × 6.4", "0.250", "6.4"],
    ["1/2", "4.02", "102", "23 × 9.7", "0.410", "10.3"],
    ["3/4", code === "S6800F" ? "3.94" : "4.02", code === "S6800F" ? "100" : "102", "23 × 9.7", "0.410", "10.3"],
  ].map(([size, lIn, lMm, hex, holeIn, holeMm]) =>
    valveVariant(code, "imperial", size, { L: d(lIn, lMm), "D × E": d("", hex), Orifício: d(holeIn, holeMm) }),
  );

const s6800AngleRows = [
  ["imperial", "1/8", "0.09|2.4", "0.15", "1.01|25.5", "1.01|25.5", "1.36|34.5", "0.59|15.1", "1/4|6.4", "1.26|32.0", "0.58|14.7"],
  ["imperial", "3/16", "0.13|3.2", "0.35", "1.10|28.0", "1.10|28.0", "1.36|34.5", "0.59|15.1", "1/4|6.4", "1.26|32.0", "0.58|14.7"],
  ["imperial", "1/4", "0.19|4.8", "0.90", "1.20|30.0", "1.20|30.0", "1.47|37.3", "0.78|19.8", "1/4|6.4", "1.26|32.0", "0.78|19.8"],
  ["imperial", "3/8", "0.28|7.1", "2.00", "1.45|36.5", "1.45|36.5", "2.07|52.5", "1.13|28.7", "3/8|9.7", "1.50|38.1", "1.12|28.5"],
  ["imperial", "1/2", "0.41|10.3", "4.60", "1.74|44.2", "1.74|44.2", "2.44|62.0", "1.50|38.1", "3/8|9.7", "2.36|60.0", "1.50|38.0"],
  ["metric", "3", "0.09|2.4", "0.15", "1.01|25.5", "1.01|25.5", "1.36|34.5", "0.59|15.1", "1/4|6.4", "1.26|32.0", "0.58|14.7"],
  ["metric", "6", "0.19|4.8", "0.90", "1.20|30.0", "1.20|30.0", "1.47|37.3", "0.59|15.1", "1/4|6.4", "1.26|32.0", "0.78|19.8"],
  ["metric", "8", "0.19|4.8", "0.90", "1.23|31.2", "1.23|31.2", "1.47|37.3", "0.78|19.8", "1/4|9.7", "1.50|38.1", "0.78|19.8"],
  ["metric", "10", "0.28|7.1", "2.00", "1.45|36.5", "1.45|36.5", "2.07|52.5", "1.13|28.7", "3/8|9.7", "1.70|43.0", "1.12|28.5"],
  ["metric", "12", "0.41|10.3", "4.60", "1.74|44.2", "1.74|44.2", "2.44|62.0", "1.50|38.1", "3/8|9.7", "2.36|60.0", "1.50|38.0"],
] as const;

const s6800AngleVariants = s6800AngleRows.map(([system, size, orifice, cv, a, b, c, dd, e, w, f]) => {
  const pair = (value: string) => value.split("|") as [string, string];
  const [orificeIn, orificeMm] = pair(orifice);
  const [aIn, aMm] = pair(a);
  const [bIn, bMm] = pair(b);
  const [cIn, cMm] = pair(c);
  const [dIn, dMm] = pair(dd);
  const [eIn, eMm] = pair(e);
  const [wIn, wMm] = pair(w);
  const [fIn, fMm] = pair(f);
  return valveVariant("S6800A", system, size, {
    Orifício: d(orificeIn, orificeMm),
    Cv: d(cv, cv),
    A: d(aIn, aMm),
    B: d(bIn, bMm),
    C: d(cIn, cMm),
    D: d(dIn, dMm),
    E: d(eIn, eMm),
    W: d(wIn, wMm),
    F: d(fIn, fMm),
  });
});

const s710Variants: ValveVariant[] = [
  ...[
    ["imperial", "1/4", "3.54", "90", "0.20", "5"],
    ["imperial", "3/8", "3.54", "90", "0.28", "7"],
    ["imperial", "1/2", "3.74", "95", "0.35", "9"],
    ["imperial", "3/4", "4.41", "112", "0.47", "12"],
    ["imperial", "1", "5.12", "130", "0.59", "15"],
    ["metric", "6", "3.54", "90", "0.20", "5"],
    ["metric", "8", "3.54", "90", "0.28", "7"],
    ["metric", "10", "3.74", "95", "0.35", "9"],
    ["metric", "12", "3.86", "98", "0.47", "12"],
    ["metric", "14", "3.86", "98", "0.47", "12"],
  ].map(([system, size, lIn, lMm, holeIn, holeMm]) =>
    valveVariant("S710", system as ValveSystem, size, { L: d(lIn, lMm), Orifício: d(holeIn, holeMm) }, "até 6000 psig"),
  ),
  ...[
    ["1/4", "1.97", "50", "0.20", "5"],
    ["3/8", "2.36", "60", "0.28", "7"],
    ["1/2", "2.95", "75", "0.35", "9"],
  ].map(([size, lIn, lMm, holeIn, holeMm]) =>
    valveVariant("S710F", "imperial", size, { L: d(lIn, lMm), Orifício: d(holeIn, holeMm) }, "até 6000 psig"),
  ),
];

export const VALVE_VARIANTS: ValveVariant[] = [
  ...s400Variants,
  ...s99Variants,
  ...s6800TubeVariants("S6800"),
  ...s6800AngleVariants,
  ...s6800ThreadVariants("S6800F"),
  ...s6800TubeVariants("S6803"),
  ...s6800ThreadVariants("S6803F"),
  ...s710Variants,
];

export const VALVE_PRESSURE_TABLES = {
  s99: [
    { temperature: "-53 a 37 °C", pressure: "6000 psig · 413 bar" },
    { temperature: "93 °C", pressure: "5160 psig · 355 bar" },
    { temperature: "121 °C", pressure: "4910 psig · 338 bar" },
    { temperature: "148 °C", pressure: "4660 psig · 321 bar" },
    { temperature: "176 °C", pressure: "4470 psig · 307 bar" },
    { temperature: "204 °C", pressure: "4280 psig · 294 bar" },
    { temperature: "232 °C", pressure: "4130 psig · 284 bar" },
  ],
  s6800: [
    { temperature: "-54 a 37 °C", pressure: "6000 psig · 413 bar" },
    { temperature: "93 °C", pressure: "5000 psig · 344 bar" },
    { temperature: "121 °C", pressure: "4100 psig · 282 bar" },
    { temperature: "148 °C", pressure: "3200 psig · 220 bar" },
    { temperature: "176 °C", pressure: "2300 psig · 158 bar" },
    { temperature: "204 °C", pressure: "1400 psig · 96,5 bar" },
    { temperature: "232 °C", pressure: "500 psig · 34,4 bar" },
  ],
} as const;

export function getValveProduct(codeOrSlug: string) {
  const value = codeOrSlug.toLowerCase();
  return VALVE_PRODUCTS.find(
    (product) => product.code.toLowerCase() === value || product.slug === value,
  );
}

export function getValveVariants(productCode: string) {
  return VALVE_VARIANTS.filter((variant) => variant.productCode === productCode.toUpperCase());
}

export function getValveVariantById(variantId: string) {
  return VALVE_VARIANTS.find((variant) => variant.variantId === variantId);
}

export function getValvePublishedPressure(
  product: ValveProduct,
  variant: ValveVariant,
) {
  if (variant.pressure) {
    if (variant.pressure.includes("bar")) return variant.pressure;
    return variant.pressure.replace("6000 psig", "6000 psig · 413 bar");
  }

  if (product.pressureProfile === "s99" || product.pressureProfile === "s6800") {
    return VALVE_PRESSURE_TABLES[product.pressureProfile][0].pressure;
  }

  return "Consultar Engenharia";
}

export function formatValveVariant(
  variant: ValveVariant,
  threadStandard?: ThreadStandard,
) {
  const product = getValveProduct(variant.productCode);
  const unit = variant.system === "metric" ? " mm" : "";
  if (product?.connectionType === "threaded") {
    return `${variant.productCode} ${variant.size} ${threadStandard ?? product.threadStandards?.[0] ?? "NPT"}`;
  }
  return `${variant.productCode} ${variant.size}${unit} OD`;
}
