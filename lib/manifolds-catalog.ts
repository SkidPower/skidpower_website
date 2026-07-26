import type { FittingMaterial } from "@/lib/fittings-materials";
import type { Locale } from "@/lib/i18n";

export type ManifoldFamilyId = "2-way" | "3-way" | "5-way";
export type ManifoldMounting = "remote" | "direct";
export type ManifoldPacking = "ptfe" | "graphoil";
export type ManifoldTip = "vee" | "ball";

type LocalizedText = Record<Locale, string>;

export interface ManifoldConnectionOption {
  id: string;
  label: LocalizedText;
  process: string;
  instrument: string;
  drain: string;
  dimensionalNote?: LocalizedText;
}

export interface ManifoldProduct {
  code: string;
  slug: string;
  family: ManifoldFamilyId;
  name: LocalizedText;
  description: LocalizedText;
  application: LocalizedText;
  mounting: ManifoldMounting;
  flowPath: LocalizedText;
  valves: {
    isolate: number;
    equalize: number;
    drain: number;
  };
  materials: FittingMaterial[];
  connections: ManifoldConnectionOption[];
  productImage: string;
  blackImage: string;
  drawingImage: string;
}

export interface ManifoldVariant {
  variantId: string;
  productCode: string;
  system: "imperial";
  connectionOptionId: string;
  processConnection: string;
  instrumentConnection: string;
  drainConnection: string;
  packing: ManifoldPacking;
  stemTip: ManifoldTip;
}

export interface ManifoldFamily {
  id: ManifoldFamilyId;
  label: LocalizedText;
  description: LocalizedText;
}

const text = (pt: string, en: string, es: string): LocalizedText => ({ pt, en, es });
const media = (slug: string, filename: string) =>
  `/assets/manifolds/${slug}/${filename}`;

const fixedConnection = (
  id: string,
  pt: string,
  en: string,
  es: string,
  process: string,
  instrument: string,
  drain: string,
  dimensionalNote?: LocalizedText,
): ManifoldConnectionOption => ({
  id,
  label: text(pt, en, es),
  process,
  instrument,
  drain,
  dimensionalNote,
});

export const MANIFOLD_FAMILIES: ManifoldFamily[] = [
  {
    id: "2-way",
    label: text("2 vias", "2-way", "2 vías"),
    description: text(
      "Isolamento e alívio em um corpo compacto para instrumentos de pressão.",
      "Isolation and bleed functions in one compact body for pressure instruments.",
      "Aislamiento y purga en un cuerpo compacto para instrumentos de presión.",
    ),
  },
  {
    id: "3-way",
    label: text("3 vias", "3-way", "3 vías"),
    description: text(
      "Duas válvulas de isolamento e uma de equalização para medição diferencial.",
      "Two isolation valves and one equalizing valve for differential measurement.",
      "Dos válvulas de aislamiento y una de ecualización para medición diferencial.",
    ),
  },
  {
    id: "5-way",
    label: text("5 vias", "5-way", "5 vías"),
    description: text(
      "Isolamento, equalização e dois pontos de alívio para teste e calibração.",
      "Isolation, equalization and two bleed points for testing and calibration.",
      "Aislamiento, ecualización y dos puntos de purga para prueba y calibración.",
    ),
  },
];

export const MANIFOLD_PRODUCTS: ManifoldProduct[] = [
  {
    code: "S-SV2A",
    slug: "s-sv2a",
    family: "2-way",
    name: text("Manifold 2 Vias Remoto", "Remote 2-Way Manifold", "Manifold Remoto de 2 Vías"),
    description: text(
      "Arranjo pipe-to-pipe para montagem separada, com uma válvula de isolamento e uma de alívio.",
      "Pipe-to-pipe arrangement for separate mounting, with one isolation and one bleed valve.",
      "Configuración pipe-to-pipe para montaje separado, con una válvula de aislamiento y una de purga.",
    ),
    application: text(
      "Isolamento, teste e alívio de instrumentos de pressão instalados por linha de impulso.",
      "Isolation, testing and bleeding of pressure instruments connected by impulse line.",
      "Aislamiento, prueba y purga de instrumentos de presión conectados por línea de impulso.",
    ),
    mounting: "remote",
    flowPath: text("Isolar + aliviar", "Isolate + bleed", "Aislar + purgar"),
    valves: { isolate: 1, equalize: 0, drain: 1 },
    materials: ["ss316l", "special"],
    connections: [
      fixedConnection(
        "ff",
        "Processo fêmea / instrumento fêmea",
        "Female process / female instrument",
        "Proceso hembra / instrumento hembra",
        '1/2" NPT fêmea',
        '1/2" NPT fêmea',
        '1/4" NPT fêmea',
      ),
    ],
    productImage: media("s-sv2a", "product.png"),
    blackImage: media("s-sv2a", "black.png"),
    drawingImage: media("s-sv2a", "drawing.jpg"),
  },
  {
    code: "S-SV2E",
    slug: "s-sv2e",
    family: "2-way",
    name: text("Manifold 2 Vias Vertical", "Vertical 2-Way Manifold", "Manifold Vertical de 2 Vías"),
    description: text(
      "Corpo vertical pipe-to-pipe com três combinações publicadas de conexão.",
      "Vertical pipe-to-pipe body with three published connection combinations.",
      "Cuerpo vertical pipe-to-pipe con tres combinaciones de conexión publicadas.",
    ),
    application: text(
      "Instalações compactas de instrumento, com isolamento e alívio no mesmo corpo.",
      "Compact instrument installations with isolation and bleed in the same body.",
      "Instalaciones compactas de instrumento con aislamiento y purga en el mismo cuerpo.",
    ),
    mounting: "remote",
    flowPath: text("Isolar + aliviar", "Isolate + bleed", "Aislar + purgar"),
    valves: { isolate: 1, equalize: 0, drain: 1 },
    materials: ["ss316l", "special"],
    connections: [
      fixedConnection(
        "8f",
        "Fêmea / fêmea",
        "Female / female",
        "Hembra / hembra",
        '1/2" NPT fêmea',
        '1/2" NPT fêmea',
        '1/4" NPT fêmea',
        text("Cota A publicada: 100 mm", "Published A dimension: 100 mm", "Cota A publicada: 100 mm"),
      ),
      fixedConnection(
        "8mf",
        "Macho / fêmea",
        "Male / female",
        "Macho / hembra",
        '1/2" NPT macho',
        '1/2" NPT fêmea',
        '1/4" NPT fêmea',
        text("Cota A publicada: 106 mm", "Published A dimension: 106 mm", "Cota A publicada: 106 mm"),
      ),
      fixedConnection(
        "8mm",
        "Macho / macho",
        "Male / male",
        "Macho / macho",
        '1/2" NPT macho',
        '1/2" NPT macho',
        '1/4" NPT fêmea',
        text("Cota A publicada: 106 mm", "Published A dimension: 106 mm", "Cota A publicada: 106 mm"),
      ),
    ],
    productImage: media("s-sv2e", "product.png"),
    blackImage: media("s-sv2e", "black.png"),
    drawingImage: media("s-sv2e", "drawing.jpg"),
  },
  {
    code: "S-TV2A",
    slug: "s-tv2a",
    family: "2-way",
    name: text("Manifold 2 Vias Direto A", "Direct 2-Way Manifold A", "Manifold Directo de 2 Vías A"),
    description: text(
      "Arranjo pipe-to-flange para montagem direta no instrumento.",
      "Pipe-to-flange arrangement for direct mounting on the instrument.",
      "Configuración pipe-to-flange para montaje directo en el instrumento.",
    ),
    application: text(
      "Conexão compacta entre linha de processo e transmissor, reduzindo linhas de impulso.",
      "Compact connection between process line and transmitter, reducing impulse tubing.",
      "Conexión compacta entre línea de proceso y transmisor, reduciendo líneas de impulso.",
    ),
    mounting: "direct",
    flowPath: text("Isolar + aliviar", "Isolate + bleed", "Aislar + purgar"),
    valves: { isolate: 1, equalize: 0, drain: 1 },
    materials: ["ss316l", "special"],
    connections: [
      fixedConnection(
        "flange",
        "Processo fêmea / flange",
        "Female process / flange",
        "Proceso hembra / brida",
        '1/2" NPT fêmea',
        "Flange para instrumento",
        '1/4" NPT fêmea',
      ),
    ],
    productImage: media("s-tv2a", "product.png"),
    blackImage: media("s-tv2a", "black.png"),
    drawingImage: media("s-tv2a", "drawing.jpg"),
  },
  {
    code: "S-TV2B",
    slug: "s-tv2b",
    family: "2-way",
    name: text("Manifold 2 Vias Direto B", "Direct 2-Way Manifold B", "Manifold Directo de 2 Vías B"),
    description: text(
      "Corpo linear pipe-to-flange para montagem direta no instrumento.",
      "Linear pipe-to-flange body for direct instrument mounting.",
      "Cuerpo lineal pipe-to-flange para montaje directo en el instrumento.",
    ),
    application: text(
      "Isolamento e alívio em transmissores com interface flangeada.",
      "Isolation and bleeding for transmitters with a flanged interface.",
      "Aislamiento y purga en transmisores con interfaz bridada.",
    ),
    mounting: "direct",
    flowPath: text("Isolar + aliviar", "Isolate + bleed", "Aislar + purgar"),
    valves: { isolate: 1, equalize: 0, drain: 1 },
    materials: ["ss316l", "special"],
    connections: [
      fixedConnection(
        "flange",
        "Processo fêmea / flange",
        "Female process / flange",
        "Proceso hembra / brida",
        '1/2" NPT fêmea',
        "Flange para instrumento",
        '1/4" NPT fêmea',
      ),
    ],
    productImage: media("s-tv2b", "product.png"),
    blackImage: media("s-tv2b", "black.png"),
    drawingImage: media("s-tv2b", "drawing.jpg"),
  },
  {
    code: "S-SV3A",
    slug: "s-sv3a",
    family: "3-way",
    name: text("Manifold 3 Vias Remoto", "Remote 3-Way Manifold", "Manifold Remoto de 3 Vías"),
    description: text(
      "Arranjo pipe-to-pipe com duas válvulas de isolamento e uma de equalização.",
      "Pipe-to-pipe arrangement with two isolation valves and one equalizing valve.",
      "Configuración pipe-to-pipe con dos válvulas de aislamiento y una de ecualización.",
    ),
    application: text(
      "Medição de pressão diferencial com montagem separada do transmissor.",
      "Differential-pressure measurement with separate transmitter mounting.",
      "Medición de presión diferencial con montaje separado del transmisor.",
    ),
    mounting: "remote",
    flowPath: text("Isolar + equalizar", "Isolate + equalize", "Aislar + ecualizar"),
    valves: { isolate: 2, equalize: 1, drain: 0 },
    materials: ["ss316l", "special"],
    connections: [
      fixedConnection(
        "ff",
        "Processo e instrumento fêmea",
        "Female process and instrument",
        "Proceso e instrumento hembra",
        '2 × 1/2" NPT fêmea',
        '2 × 1/2" NPT fêmea',
        "Sem dreno",
        text("Distância entre centros publicada: 54 mm", "Published center distance: 54 mm", "Distancia entre centros publicada: 54 mm"),
      ),
    ],
    productImage: media("s-sv3a", "product.png"),
    blackImage: media("s-sv3a", "black.png"),
    drawingImage: media("s-sv3a", "drawing.jpg"),
  },
  {
    code: "S-TV3A",
    slug: "s-tv3a",
    family: "3-way",
    name: text("Manifold 3 Vias Direto", "Direct 3-Way Manifold", "Manifold Directo de 3 Vías"),
    description: text(
      "Corpo pipe-to-flange para montagem direta, com isolamento duplo e equalização.",
      "Pipe-to-flange body for direct mounting, with dual isolation and equalization.",
      "Cuerpo pipe-to-flange para montaje directo, con doble aislamiento y ecualización.",
    ),
    application: text(
      "Montagem direta em transmissor de pressão diferencial.",
      "Direct mounting on a differential-pressure transmitter.",
      "Montaje directo en transmisor de presión diferencial.",
    ),
    mounting: "direct",
    flowPath: text("Isolar + equalizar", "Isolate + equalize", "Aislar + ecualizar"),
    valves: { isolate: 2, equalize: 1, drain: 0 },
    materials: ["ss316l", "special"],
    connections: [
      fixedConnection(
        "flange",
        "Processo fêmea / flange",
        "Female process / flange",
        "Proceso hembra / brida",
        '2 × 1/2" NPT fêmea',
        "Flange para instrumento",
        '2 × 1/4" NPT fêmea com plugue',
        text("Distância entre centros publicada: 54 mm", "Published center distance: 54 mm", "Distancia entre centros publicada: 54 mm"),
      ),
    ],
    productImage: media("s-tv3a", "product.png"),
    blackImage: media("s-tv3a", "black.png"),
    drawingImage: media("s-tv3a", "drawing.jpg"),
  },
  {
    code: "S-SV5A",
    slug: "s-sv5a",
    family: "5-way",
    name: text("Manifold 5 Vias Remoto", "Remote 5-Way Manifold", "Manifold Remoto de 5 Vías"),
    description: text(
      "Arranjo pipe-to-pipe com duas válvulas de isolamento, uma de equalização e duas de alívio.",
      "Pipe-to-pipe arrangement with two isolation, one equalizing and two bleed valves.",
      "Configuración pipe-to-pipe con dos válvulas de aislamiento, una de ecualización y dos de purga.",
    ),
    application: text(
      "Medição diferencial, equalização, teste e calibração em montagem remota.",
      "Differential measurement, equalization, testing and calibration in remote mounting.",
      "Medición diferencial, ecualización, prueba y calibración en montaje remoto.",
    ),
    mounting: "remote",
    flowPath: text("Isolar + equalizar + aliviar", "Isolate + equalize + bleed", "Aislar + ecualizar + purgar"),
    valves: { isolate: 2, equalize: 1, drain: 2 },
    materials: ["ss316l", "special"],
    connections: [
      fixedConnection(
        "ff",
        "Processo e instrumento fêmea",
        "Female process and instrument",
        "Proceso e instrumento hembra",
        '2 × 1/2" NPT fêmea',
        '2 × 1/2" NPT fêmea',
        '2 × 1/4" NPT fêmea',
        text("Distância entre centros publicada: 54 mm", "Published center distance: 54 mm", "Distancia entre centros publicada: 54 mm"),
      ),
    ],
    productImage: media("s-sv5a", "product.png"),
    blackImage: media("s-sv5a", "black.png"),
    drawingImage: media("s-sv5a", "drawing.jpg"),
  },
  {
    code: "S-TV5A",
    slug: "s-tv5a",
    family: "5-way",
    name: text("Manifold 5 Vias Direto", "Direct 5-Way Manifold", "Manifold Directo de 5 Vías"),
    description: text(
      "Corpo pipe-to-flange para montagem direta com isolamento, equalização e alívio.",
      "Pipe-to-flange body for direct mounting with isolation, equalization and bleed.",
      "Cuerpo pipe-to-flange para montaje directo con aislamiento, ecualización y purga.",
    ),
    application: text(
      "Teste e calibração de transmissores diferenciais com montagem direta.",
      "Testing and calibration of directly mounted differential transmitters.",
      "Prueba y calibración de transmisores diferenciales con montaje directo.",
    ),
    mounting: "direct",
    flowPath: text("Isolar + equalizar + aliviar", "Isolate + equalize + bleed", "Aislar + ecualizar + purgar"),
    valves: { isolate: 2, equalize: 1, drain: 2 },
    materials: ["ss316l", "special"],
    connections: [
      fixedConnection(
        "flange",
        "Processo fêmea / flange",
        "Female process / flange",
        "Proceso hembra / brida",
        '2 × 1/2" NPT fêmea',
        "Flange para instrumento",
        '2 × 1/4" NPT fêmea',
        text("Distância entre centros publicada: 54 mm", "Published center distance: 54 mm", "Distancia entre centros publicada: 54 mm"),
      ),
    ],
    productImage: media("s-tv5a", "product.png"),
    blackImage: media("s-tv5a", "black.png"),
    drawingImage: media("s-tv5a", "drawing.jpg"),
  },
];

const PACKINGS: ManifoldPacking[] = ["ptfe", "graphoil"];
const STEM_TIPS: ManifoldTip[] = ["vee", "ball"];

export const MANIFOLD_VARIANTS: ManifoldVariant[] = MANIFOLD_PRODUCTS.flatMap((product) =>
  product.connections.flatMap((connection) =>
    PACKINGS.flatMap((packing) =>
      STEM_TIPS.map((stemTip) => ({
        variantId: [
          "manifold",
          product.slug,
          connection.id,
          packing,
          stemTip,
        ].join("-"),
        productCode: product.code,
        system: "imperial" as const,
        connectionOptionId: connection.id,
        processConnection: connection.process,
        instrumentConnection: connection.instrument,
        drainConnection: connection.drain,
        packing,
        stemTip,
      })),
    ),
  ),
);

export const MANIFOLD_PRESSURE = {
  maximum: "6000 psig · 414 bar",
  note: text(
    "Pressão máxima publicada para a família. A classe final depende de material, gaxeta, temperatura, interfaces e condição de serviço.",
    "Published maximum for the family. Final rating depends on material, packing, temperature, interfaces and service condition.",
    "Máximo publicado para la familia. La clasificación final depende del material, empaquetadura, temperatura, interfaces y condición de servicio.",
  ),
  packings: {
    ptfe: text(
      "PTFE para serviço geral; aplicar o desrating de pressão e temperatura da proposta.",
      "PTFE for general service; apply the pressure-temperature derating stated in the proposal.",
      "PTFE para servicio general; aplicar la reducción de presión-temperatura indicada en la propuesta.",
    ),
    graphoil: text(
      "Grafoil para aplicações de temperatura elevada; confirmar a classe na seleção final.",
      "Graphoil for elevated-temperature applications; confirm the rating during final selection.",
      "Grafoil para aplicaciones de temperatura elevada; confirmar la clase en la selección final.",
    ),
  },
} as const;

export function getManifoldProduct(codeOrSlug: string) {
  const value = codeOrSlug.toLowerCase();
  return MANIFOLD_PRODUCTS.find(
    (product) => product.slug === value || product.code.toLowerCase() === value,
  );
}

export function getManifoldVariants(productCode: string) {
  return MANIFOLD_VARIANTS.filter(
    (variant) => variant.productCode === productCode.toUpperCase(),
  );
}

export function getManifoldVariantById(variantId: string) {
  return MANIFOLD_VARIANTS.find((variant) => variant.variantId === variantId);
}

export function getManifoldConnectionOption(
  product: ManifoldProduct,
  optionId: string,
) {
  return product.connections.find((connection) => connection.id === optionId);
}

export function getManifoldPackingLabel(packing: ManifoldPacking, locale: Locale) {
  const labels: Record<ManifoldPacking, LocalizedText> = {
    ptfe: text("PTFE", "PTFE", "PTFE"),
    graphoil: text("Grafoil", "Graphoil", "Grafoil"),
  };
  return labels[packing][locale];
}

export function getManifoldTipLabel(tip: ManifoldTip, locale: Locale) {
  const labels: Record<ManifoldTip, LocalizedText> = {
    vee: text("Ponta Vee", "Vee tip", "Punta Vee"),
    ball: text("Ponta esférica", "Ball tip", "Punta esférica"),
  };
  return labels[tip][locale];
}

export function formatManifoldVariant(
  variant: ManifoldVariant,
  locale: Locale = "pt",
) {
  const product = getManifoldProduct(variant.productCode);
  const connection = product
    ? getManifoldConnectionOption(product, variant.connectionOptionId)
    : undefined;
  return `${variant.productCode} · ${connection?.label[locale] ?? variant.connectionOptionId}`;
}
