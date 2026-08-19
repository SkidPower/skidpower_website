import type { ReactNode } from "react";
import {
  PIPE_FITTING_FAMILIES,
  PIPE_FITTING_PRESSURE_TABLE,
  PIPE_FITTING_PRODUCTS,
  getPipeFittingDimensionTables,
  type PipeFittingDimensionTable,
} from "@/lib/pipe-fittings-catalog";
import {
  VALVE_FAMILIES,
  VALVE_PRESSURE_TABLES,
  VALVE_PRODUCTS,
  getValveVariants,
  type ValveProduct,
  type ValveSystem,
} from "@/lib/valves-catalog";
import type { VariantSystem } from "@/lib/fittings-catalog";
import type { Locale } from "@/lib/i18n";
import type { TechnicalCatalogId } from "@/lib/catalog-publications";

type Styles = Record<string, string>;
type LocalizedText = Record<Locale, string>;

interface DisplayTable {
  title: string;
  columns: string[];
  rows: string[][];
}

interface CatalogProduct {
  code: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  family: LocalizedText;
  image: string;
  productImage: string;
  drawingImage: string;
  tables: (locale: Locale) => DisplayTable[];
}

interface CatalogProfile {
  id: TechnicalCatalogId;
  line: LocalizedText;
  coverLead: LocalizedText;
  overviewTitle: LocalizedText;
  overviewBody: LocalizedText;
  pressureTitle: LocalizedText;
  pressureBody: LocalizedText;
  features: Array<{ title: LocalizedText; body: LocalizedText }>;
  construction: Array<{ item: LocalizedText; material: LocalizedText }>;
  pressureColumns: LocalizedText[];
  pressureRows: string[][];
  pressureNote: LocalizedText;
  products: CatalogProduct[];
  coverCodes: string[];
}

const WEBSITE_URL = "https://www.skidpower.com";
const PRODUCT_START_PAGE = 6;
const lt = (pt: string, en: string, es: string): LocalizedText => ({ pt, en, es });
const printImage = (
  src: string,
  width: 128 | 384 | 828 | 1080 = 828,
  quality = 82,
) => `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`;

export const sharedCopy = {
  pt: {
    catalog: "Catálogo técnico",
    revision: "REV 01 · 2026",
    contents: "Sumário visual",
    tocTitle: "ENCONTRE O MODELO PARA SUA APLICAÇÃO.",
    tocBody:
      "Consulte cada construção por código, conexão, dimensões e condição de operação publicada.",
    tocKicker: "Linha documentada",
    qualitySection: "Gestão da qualidade",
    qualityKicker: "Certificação ISO 9001:2015",
    qualityTitle: "QUALIDADE QUE SE REPETE. PROCESSO QUE EVOLUI.",
    qualityIntro:
      "A Skid Power integra qualidade aos processos de engenharia, fabricação, documentação e atendimento.",
    qualityProof: "Qualidade não termina na peça.",
    qualityBody:
      "Ela está na repetibilidade do processo, no controle da informação técnica e na melhoria contínua de cada entrega.",
    principles: [
      ["Consistência", "Processos definidos para entregar qualidade de forma repetível."],
      ["Foco no cliente", "Requisitos técnicos e de aplicação orientam cada solução."],
      ["Melhoria contínua", "Dados, auditorias e aprendizado fortalecem o sistema."],
    ],
    overviewSection: "Engenharia da linha",
    pressureSection: "Dados de aplicação",
    construction: "Construção e materiais",
    applications: "Características da linha",
    product: "Produto",
    drawing: "Desenho técnico",
    dimensions: "Dimensões",
    sourceNote: "Referência dimensional para especificação",
    configurations: "configurações",
    disclaimer:
      "Dados sujeitos à revisão técnica. Confirme material, vedação, temperatura, pressão, compatibilidade e disponibilidade antes da especificação final.",
    backTitle: "EXCELÊNCIA BRASILEIRA PARA A INDÚSTRIA GLOBAL.",
    backLead:
      "Desde 2009, a Skid Power desenvolve e fabrica conexões, válvulas e tubings no Brasil, combinando engenharia, documentação e suporte técnico.",
    headOffice: "Escritório central",
    factory: "Fábrica",
    distribution: "Centro de distribuição",
    websiteLabel: "Website",
    salesLabel: "Contato comercial",
    qualityLabel: "Sistema de Gestão da Qualidade",
  },
  en: {
    catalog: "Technical catalog",
    revision: "REV 01 · 2026",
    contents: "Visual contents",
    tocTitle: "FIND THE RIGHT MODEL FOR YOUR APPLICATION.",
    tocBody:
      "Review each construction by code, connection, dimensions and published operating condition.",
    tocKicker: "Documented range",
    qualitySection: "Quality management",
    qualityKicker: "ISO 9001:2015 certification",
    qualityTitle: "REPEATABLE QUALITY. A SYSTEM THAT EVOLVES.",
    qualityIntro:
      "Skid Power integrates quality into engineering, manufacturing, documentation and customer support.",
    qualityProof: "Quality does not end with the part.",
    qualityBody:
      "It lives in process repeatability, technical information control and continual improvement of every delivery.",
    principles: [
      ["Consistency", "Defined processes support repeatable product and service quality."],
      ["Customer focus", "Technical and application requirements guide each solution."],
      ["Continual improvement", "Data, audits and learning strengthen the system."],
    ],
    overviewSection: "Product-line engineering",
    pressureSection: "Application data",
    construction: "Construction and materials",
    applications: "Product-line features",
    product: "Product",
    drawing: "Technical drawing",
    dimensions: "Dimensions",
    sourceNote: "Dimensional reference for specification",
    configurations: "configurations",
    disclaimer:
      "Data is subject to technical review. Confirm material, sealing, temperature, pressure, compatibility and availability before final specification.",
    backTitle: "BRAZILIAN EXCELLENCE FOR GLOBAL INDUSTRY.",
    backLead:
      "Since 2009, Skid Power has developed and manufactured fittings, valves and tubing in Brazil, combining engineering, documentation and technical support.",
    headOffice: "Head Office",
    factory: "Factory",
    distribution: "Distribution Hub",
    websiteLabel: "Website",
    salesLabel: "Sales contact",
    qualityLabel: "Quality Management System",
  },
  es: {
    catalog: "Catálogo técnico",
    revision: "REV 01 · 2026",
    contents: "Sumario visual",
    tocTitle: "ENCUENTRE EL MODELO PARA SU APLICACIÓN.",
    tocBody:
      "Consulte cada construcción por código, conexión, dimensiones y condición de operación publicada.",
    tocKicker: "Línea documentada",
    qualitySection: "Gestión de calidad",
    qualityKicker: "Certificación ISO 9001:2015",
    qualityTitle: "CALIDAD REPETIBLE. UN SISTEMA QUE EVOLUCIONA.",
    qualityIntro:
      "Skid Power integra calidad en ingeniería, fabricación, documentación y atención al cliente.",
    qualityProof: "La calidad no termina en la pieza.",
    qualityBody:
      "Está en la repetibilidad del proceso, el control de la información técnica y la mejora continua de cada entrega.",
    principles: [
      ["Consistencia", "Procesos definidos respaldan una calidad repetible."],
      ["Enfoque en el cliente", "Los requisitos técnicos y de aplicación guían cada solución."],
      ["Mejora continua", "Datos, auditorías y aprendizaje fortalecen el sistema."],
    ],
    overviewSection: "Ingeniería de la línea",
    pressureSection: "Datos de aplicación",
    construction: "Construcción y materiales",
    applications: "Características de la línea",
    product: "Producto",
    drawing: "Dibujo técnico",
    dimensions: "Dimensiones",
    sourceNote: "Referencia dimensional para especificación",
    configurations: "configuraciones",
    disclaimer:
      "Datos sujetos a revisión técnica. Confirme material, sellado, temperatura, presión, compatibilidad y disponibilidad antes de la especificación final.",
    backTitle: "EXCELENCIA BRASILEÑA PARA LA INDUSTRIA GLOBAL.",
    backLead:
      "Desde 2009, Skid Power desarrolla y fabrica conexiones, válvulas y tubing en Brasil, combinando ingeniería, documentación y soporte técnico.",
    headOffice: "Oficina central",
    factory: "Fábrica",
    distribution: "Centro de distribución",
    websiteLabel: "Sitio web",
    salesLabel: "Contacto comercial",
    qualityLabel: "Sistema de Gestión de Calidad",
  },
} as const;

function localizeDimensionColumn(column: string, locale: Locale) {
  if (locale === "pt") return column;

  const labels: Record<string, LocalizedText> = {
    "T - rosca fêmea": lt(
      "T - rosca fêmea",
      "T - female thread",
      "T - rosca hembra",
    ),
    "T - rosca macho": lt(
      "T - rosca macho",
      "T - male thread",
      "T - rosca macho",
    ),
    "T - rosca macho/fêmea": lt(
      "T - rosca macho/fêmea",
      "T - male/female thread",
      "T - rosca macho/hembra",
    ),
    "T1 - rosca fêmea": lt(
      "T1 - rosca fêmea",
      "T1 - female thread",
      "T1 - rosca hembra",
    ),
    "T1 - rosca macho": lt(
      "T1 - rosca macho",
      "T1 - male thread",
      "T1 - rosca macho",
    ),
    "Tubo OD": lt("Tubo OD", "Tube OD", "Tubo OD"),
    "Hose ID": lt("Mangueira ID", "Hose ID", "Manguera ID"),
  };

  return labels[column]?.[locale] ?? column;
}

function pipeProducts(): CatalogProduct[] {
  return PIPE_FITTING_PRODUCTS.map((product) => {
    const family = PIPE_FITTING_FAMILIES.find((item) => item.id === product.family)!;
    return {
      code: product.code,
      slug: product.slug,
      name: product.name,
      description: product.summary,
      family: family.label,
      image: product.image,
      productImage: product.productImage,
      drawingImage: product.drawingImage,
      tables: (locale) => {
        const source = getPipeFittingDimensionTables(product.code);
        return (["imperial", "metric"] as VariantSystem[])
          .filter((system) => Boolean(source[system]))
          .map((system) => {
            const table = source[system] as PipeFittingDimensionTable;
            return {
              title:
                system === "imperial"
                  ? lt("Polegada", "Imperial", "Pulgada")[locale]
                  : lt("Milímetro", "Millimeter", "Milímetro")[locale],
              columns: table.columns.map((column) =>
                localizeDimensionColumn(column, locale),
              ),
              rows: table.rows,
            };
          });
      },
    };
  });
}

function valveProducts(familyId: ValveProduct["family"]): CatalogProduct[] {
  const family = VALVE_FAMILIES.find((item) => item.id === familyId)!;
  return VALVE_PRODUCTS.filter((product) => product.family === familyId).map(
    (product) => ({
      code: product.code,
      slug: product.slug,
      name: product.name,
      description: product.description,
      family: family.label,
      image: product.blackImage,
      productImage: product.productImage,
      drawingImage: product.drawingImage,
      tables: (locale) => valveDimensionTables(product, locale),
    }),
  );
}

function valveDimensionTables(
  product: ValveProduct,
  locale: Locale,
): DisplayTable[] {
  const variants = getValveVariants(product.code);
  const sizeLabel = product.primaryLabel[locale];
  const systems = (["imperial", "metric"] as ValveSystem[]).filter((system) =>
    variants.some((variant) => variant.system === system),
  );
  return systems.map((system) => {
    const systemVariants = variants.filter((variant) => variant.system === system);
    return {
      title:
        system === "imperial"
          ? lt("Polegada", "Imperial", "Pulgada")[locale]
          : lt("Milímetro", "Millimeter", "Milímetro")[locale],
      columns: [
        "SKU",
        sizeLabel,
        ...product.dimensionColumns,
        lt("Pressão", "Pressure", "Presión")[locale],
      ],
      rows: systemVariants.map((variant) => [
        `${product.code} ${variant.size}${product.connectionType === "tube" ? (system === "metric" ? " mm OD" : " OD") : " NPT"}`,
        variant.size,
        ...product.dimensionColumns.map(
          (column) =>
            variant.dimensions[column]?.[
              system === "imperial" ? "imperial" : "metric"
            ] ?? "-",
        ),
        variant.pressure ?? "-",
      ]),
    };
  });
}

export const lineProfiles: Record<TechnicalCatalogId, Omit<CatalogProfile, "products">> = {
  "pipe-fittings": {
    id: "pipe-fittings",
    line: lt("CONEXÕES ROSCADAS", "PIPE FITTINGS", "CONEXIONES ROSCADAS"),
    coverLead: lt(
      "Geometrias roscadas para instrumentação, utilidades e integração de sistemas, organizadas por família, padrão de rosca e dimensão nominal.",
      "Threaded geometries for instrumentation, utilities and system integration, organized by family, thread standard and nominal size.",
      "Geometrías roscadas para instrumentación, servicios e integración de sistemas, organizadas por familia, estándar de rosca y medida nominal.",
    ),
    overviewTitle: lt(
      "GEOMETRIA, ROSCA E MATERIAL TRABALHANDO JUNTOS.",
      "GEOMETRY, THREAD AND MATERIAL WORKING TOGETHER.",
      "GEOMETRÍA, ROSCA Y MATERIAL TRABAJANDO JUNTOS.",
    ),
    overviewBody: lt(
      "Cotovelos, tees, cruzetas, luvas, adaptadores, niples, tampões e terminações para mangueira formam uma linha compacta para montagem industrial.",
      "Elbows, tees, crosses, couplings, adapters, nipples, plugs and hose ends form a compact range for industrial assembly.",
      "Codos, tees, cruces, manguitos, adaptadores, niples, tapones y terminales para manguera forman una línea compacta para montaje industrial.",
    ),
    pressureTitle: lt(
      "CLASSES DE PRESSÃO PUBLICADAS.",
      "PUBLISHED PRESSURE RATINGS.",
      "CLASES DE PRESIÓN PUBLICADAS.",
    ),
    pressureBody: lt(
      "Os valores abaixo são referências do catálogo atual para roscas NPT/BSPT à temperatura ambiente. A capacidade final é limitada pelo componente de menor classificação.",
      "The values below are current catalog references for NPT/BSPT threads at ambient temperature. Final capacity is limited by the lowest-rated component.",
      "Los valores siguientes son referencias del catálogo actual para roscas NPT/BSPT a temperatura ambiente. La capacidad final queda limitada por el componente de menor clasificación.",
    ),
    features: [
      {
        title: lt("Ampla geometria", "Broad geometry range", "Amplia gama geométrica"),
        body: lt("Sete famílias e dezenove códigos para direção, derivação, redução, fechamento e mangueira.", "Seven families and nineteen codes for direction, branching, reduction, closure and hose connections.", "Siete familias y diecinueve códigos para dirección, derivación, reducción, cierre y manguera."),
      },
      {
        title: lt("Padrões de rosca", "Thread standards", "Estándares de rosca"),
        body: lt("Configurações NPT e BSPT devem ser confirmadas por código e aplicação.", "NPT and BSPT configurations must be confirmed by code and application.", "Las configuraciones NPT y BSPT deben confirmarse por código y aplicación."),
      },
      {
        title: lt("Especificação clara", "Clear specification", "Especificación clara"),
        body: lt("Tabelas preservam tamanhos nominais e cotas físicas em polegada e milímetro.", "Tables preserve nominal sizes and physical dimensions in imperial and metric units.", "Las tablas preservan medidas nominales y cotas físicas en pulgadas y milímetros."),
      },
    ],
    construction: [
      { item: lt("Corpo", "Body", "Cuerpo"), material: lt("Inox 316L ou latão, conforme código", "316L stainless or brass, by code", "Inoxidable 316L o latón, según código") },
      { item: lt("Roscas", "Threads", "Roscas"), material: lt("NPT / BSPT conforme configuração", "NPT / BSPT by configuration", "NPT / BSPT según configuración") },
      { item: lt("Faixa nominal", "Nominal range", "Rango nominal"), material: lt("1/16 a 2 pol., conforme geometria", "1/16 to 2 in., depending on geometry", "1/16 a 2 pulg., según geometría") },
      { item: lt("Aplicação", "Application", "Aplicación"), material: lt("Instrumentação, utilidades e integração", "Instrumentation, utilities and integration", "Instrumentación, servicios e integración") },
    ],
    pressureColumns: [
      lt("NPT/BSPT", "NPT/BSPT", "NPT/BSPT"),
      lt("Inox macho", "SS male", "Inox. macho"),
      lt("Inox fêmea", "SS female", "Inox. hembra"),
      lt("Latão macho", "Brass male", "Latón macho"),
      lt("Latão fêmea", "Brass female", "Latón hembra"),
    ],
    pressureRows: PIPE_FITTING_PRESSURE_TABLE.rows.map((row) => [...row]),
    pressureNote: lt(
      "Valores em psi. Confirme temperatura, material, padrão de rosca, fluido e geometria com a Engenharia Skid Power.",
      "Values in psi. Confirm temperature, material, thread standard, fluid and geometry with Skid Power Engineering.",
      "Valores en psi. Confirme temperatura, material, estándar de rosca, fluido y geometría con Ingeniería Skid Power.",
    ),
    coverCodes: ["K100", "K101", "K102", "K110", "K130M"],
  },
  s400: {
    id: "s400",
    line: lt("VÁLVULAS DE RETENÇÃO S400", "S400 CHECK VALVES", "VÁLVULAS DE RETENCIÓN S400"),
    coverLead: lt(
      "Proteção automática contra retorno de fluxo em versões dupla anilha, rosca fêmea e rosca macho.",
      "Automatic reverse-flow protection in double ferrule, female-thread and male-thread versions.",
      "Protección automática contra retorno de flujo en versiones doble férula, rosca hembra y rosca macho.",
    ),
    overviewTitle: lt("FLUXO EM UMA DIREÇÃO. PROTEÇÃO NO RETORNO.", "ONE-WAY FLOW. REVERSE-FLOW PROTECTION.", "FLUJO EN UNA DIRECCIÓN. PROTECCIÓN CONTRA RETORNO."),
    overviewBody: lt(
      "A série S400 utiliza construção compacta acionada por mola para permitir fluxo no sentido correto e restringir o retorno.",
      "The S400 series uses a compact spring-loaded construction to allow flow in the correct direction and restrict reverse flow.",
      "La serie S400 utiliza una construcción compacta accionada por resorte para permitir el flujo correcto y restringir el retorno.",
    ),
    pressureTitle: lt("PRESSÃO POR TAMANHO E CONEXÃO.", "PRESSURE BY SIZE AND CONNECTION.", "PRESIÓN POR MEDIDA Y CONEXIÓN."),
    pressureBody: lt(
      "A classificação publicada varia conforme tamanho e tipo de extremidade, à condição de referência de 37 °C.",
      "Published rating varies by size and end connection at the 37 °C reference condition.",
      "La clasificación publicada varía según medida y conexión a la condición de referencia de 37 °C.",
    ),
    features: [
      { title: lt("Ação automática", "Automatic action", "Acción automática"), body: lt("Opera pela diferença de pressão entre entrada e saída.", "Operates from the pressure differential between inlet and outlet.", "Opera por la diferencia de presión entre entrada y salida.") },
      { title: lt("Pressão de abertura", "Cracking pressure", "Presión de apertura"), body: lt("Faixas de mola devem ser selecionadas conforme a aplicação.", "Spring ranges must be selected for the application.", "Los rangos de resorte deben seleccionarse según la aplicación.") },
      { title: lt("Três interfaces", "Three interfaces", "Tres interfaces"), body: lt("Dupla anilha, rosca fêmea NPT e rosca macho NPT.", "Double ferrule, female NPT and male NPT.", "Doble férula, NPT hembra y NPT macho.") },
    ],
    construction: [
      { item: lt("Corpo", "Body", "Cuerpo"), material: lt("Inox 316", "316 stainless steel", "Acero inoxidable 316") },
      { item: lt("Esfera", "Ball", "Esfera"), material: lt("Viton, conforme catálogo atual", "Viton, per current catalog", "Viton, según catálogo actual") },
      { item: lt("Mola", "Spring", "Resorte"), material: lt("Inox 302", "302 stainless steel", "Acero inoxidable 302") },
      { item: lt("Corpo intermediário", "Center body", "Cuerpo intermedio"), material: lt("Inox 316", "316 stainless steel", "Acero inoxidable 316") },
    ],
    pressureColumns: [lt("Modelo", "Model", "Modelo"), lt("Conexão", "Connection", "Conexión"), lt("Pressão publicada", "Published pressure", "Presión publicada")],
    pressureRows: [],
    pressureNote: lt("Condição de referência: temperatura ambiente. Pressão de abertura e serviço devem ser confirmadas na especificação.", "Reference condition: ambient temperature. Cracking and service pressure must be confirmed during specification.", "Condición de referencia: temperatura ambiente. La presión de apertura y servicio debe confirmarse en la especificación."),
    coverCodes: ["S400", "S400F", "S400M"],
  },
  s99: {
    id: "s99",
    line: lt("VÁLVULAS AGULHA S99", "S99 NEEDLE VALVES", "VÁLVULAS AGUJA S99"),
    coverLead: lt(
      "Regulagem gradual e isolamento manual em construções dupla anilha e rosca fêmea NPT.",
      "Gradual regulation and manual isolation in double ferrule and female NPT constructions.",
      "Regulación gradual y aislamiento manual en construcciones doble férula y rosca hembra NPT.",
    ),
    overviewTitle: lt("CONTROLE FINO EM UMA CONSTRUÇÃO ROBUSTA.", "FINE CONTROL IN A ROBUST CONSTRUCTION.", "CONTROL FINO EN UNA CONSTRUCCIÓN ROBUSTA."),
    overviewBody: lt(
      "A linha S99 combina haste protegida contra expulsão, vedação de haste selecionável e geometria de agulha para ajuste progressivo de vazão.",
      "The S99 line combines a blowout-resistant stem, selectable stem packing and needle geometry for progressive flow adjustment.",
      "La línea S99 combina vástago protegido contra expulsión, empaquetadura seleccionable y geometría de aguja para ajuste progresivo del caudal.",
    ),
    pressureTitle: lt("PRESSÃO E TEMPERATURA DA CONFIGURAÇÃO PADRÃO.", "PRESSURE AND TEMPERATURE FOR THE STANDARD CONFIGURATION.", "PRESIÓN Y TEMPERATURA DE LA CONFIGURACIÓN ESTÁNDAR."),
    pressureBody: lt(
      "A curva publicada abaixo representa a referência em aço inoxidável. A vedação, o material e a conexão podem reduzir o limite.",
      "The curve below is the published stainless-steel reference. Packing, material and connection may reduce the limit.",
      "La curva siguiente representa la referencia publicada en acero inoxidable. La empaquetadura, el material y la conexión pueden reducir el límite.",
    ),
    features: [
      { title: lt("Regulagem gradual", "Progressive regulation", "Regulación gradual"), body: lt("Geometria de agulha para ajuste manual controlado.", "Needle geometry for controlled manual adjustment.", "Geometría de aguja para ajuste manual controlado.") },
      { title: lt("Haste protegida", "Protected stem", "Vástago protegido"), body: lt("Construção orientada a impedir a expulsão da haste.", "Construction designed to resist stem blowout.", "Construcción diseñada para resistir la expulsión del vástago.") },
      { title: lt("Vedação selecionável", "Selectable packing", "Empaquetadura seleccionable"), body: lt("PTFE ou fibra de carbono conforme temperatura e serviço.", "PTFE or carbon fiber according to temperature and service.", "PTFE o fibra de carbono según temperatura y servicio.") },
    ],
    construction: [
      { item: lt("Parafuso, manípulo e porca", "Adjusting screw, handle and nut", "Tornillo, manija y tuerca"), material: lt("Inox 304", "304 stainless steel", "Acero inoxidable 304") },
      { item: lt("Vedação da haste", "Stem packing", "Empaquetadura del vástago"), material: lt("PTFE ou fibra de carbono", "PTFE or carbon fiber", "PTFE o fibra de carbono") },
      { item: lt("Haste", "Stem", "Vástago"), material: lt("Inox 316", "316 stainless steel", "Acero inoxidable 316") },
      { item: lt("Corpo e castelo", "Body and bonnet", "Cuerpo y bonete"), material: lt("Inox 316 / CF8M conforme construção", "316 stainless / CF8M by construction", "Acero inoxidable 316 / CF8M según construcción") },
    ],
    pressureColumns: [lt("Temperatura", "Temperature", "Temperatura"), lt("Pressão", "Pressure", "Presión")],
    pressureRows: VALVE_PRESSURE_TABLES.s99.map((row) => [row.temperature, row.pressure]),
    pressureNote: lt("Referência publicada para 316 SS. Confirme a vedação de haste e a condição térmica antes da seleção.", "Published reference for 316 SS. Confirm stem packing and thermal condition before selection.", "Referencia publicada para 316 SS. Confirme la empaquetadura y la condición térmica antes de seleccionar."),
    coverCodes: ["S99", "S99F"],
  },
  s6800: {
    id: "s6800",
    line: lt("VÁLVULAS ESFERA S6800", "S6800 BALL VALVES", "VÁLVULAS ESFERA S6800"),
    coverLead: lt(
      "Bloqueio e comutação em versões de duas vias, angular e três vias, com conexões dupla anilha ou roscadas.",
      "Shutoff and switching in two-way, angle and three-way versions with double ferrule or threaded connections.",
      "Bloqueo y conmutación en versiones de dos vías, angular y tres vías, con conexiones doble férula o roscadas.",
    ),
    overviewTitle: lt("ACIONAMENTO DIRETO. VEDAÇÃO POSITIVA.", "DIRECT OPERATION. POSITIVE SEALING.", "ACCIONAMIENTO DIRECTO. SELLADO POSITIVO."),
    overviewBody: lt(
      "A linha S6800 reúne esfera flutuante, haste protegida contra expulsão e opções construtivas para bloqueio ou direcionamento de fluxo.",
      "The S6800 line combines a floating ball, blowout-resistant stem and construction options for shutoff or flow switching.",
      "La línea S6800 combina esfera flotante, vástago protegido contra expulsión y opciones para bloqueo o conmutación de flujo.",
    ),
    pressureTitle: lt("CLASSIFICAÇÃO PRESSÃO × TEMPERATURA.", "PRESSURE × TEMPERATURE RATING.", "CLASIFICACIÓN PRESIÓN × TEMPERATURA."),
    pressureBody: lt(
      "Referência publicada para corpo em aço inoxidável 316 e vedação PEEK. Outras vedações e materiais possuem limites próprios.",
      "Published reference for a 316 stainless body and PEEK seat. Other seats and materials have their own limits.",
      "Referencia publicada para cuerpo en acero inoxidable 316 y asiento PEEK. Otros asientos y materiales tienen límites propios.",
    ),
    features: [
      { title: lt("Duas e três vias", "Two and three ways", "Dos y tres vías"), body: lt("Bloqueio, montagem angular ou comutação de fluxo.", "Shutoff, angle installation or flow switching.", "Bloqueo, montaje angular o conmutación de flujo.") },
      { title: lt("Baixo torque", "Low operating torque", "Bajo par de operación"), body: lt("Esfera flutuante e manopla para acionamento direto.", "Floating ball and handle for direct operation.", "Esfera flotante y manija para accionamiento directo.") },
      { title: lt("Conexões disponíveis", "Available connections", "Conexiones disponibles"), body: lt("Dupla anilha e rosca fêmea NPT conforme modelo.", "Double ferrule and female NPT according to model.", "Doble férula y NPT hembra según modelo.") },
    ],
    construction: [
      { item: lt("Corpo, esfera e haste", "Body, ball and stem", "Cuerpo, esfera y vástago"), material: lt("Inox 316 / 316L conforme configuração", "316 / 316L stainless by configuration", "Acero inoxidable 316 / 316L según configuración") },
      { item: lt("Vedação da esfera", "Ball seat", "Asiento de esfera"), material: lt("PTFE, PCTFE ou PEEK", "PTFE, PCTFE or PEEK", "PTFE, PCTFE o PEEK") },
      { item: lt("O-ring", "O-ring", "O-ring"), material: lt("Fluorcarbono FKM", "Fluorocarbon FKM", "Fluorocarbono FKM") },
      { item: lt("Manopla", "Handle", "Manija"), material: lt("Nylon, baquelite ou alumínio", "Nylon, Bakelite or aluminum", "Nylon, baquelita o aluminio") },
    ],
    pressureColumns: [lt("Temperatura", "Temperature", "Temperatura"), lt("Pressão", "Pressure", "Presión")],
    pressureRows: VALVE_PRESSURE_TABLES.s6800.map((row) => [row.temperature, row.pressure]),
    pressureNote: lt("Dados de referência para 316 SS com PEEK. A configuração completa deve ser validada para o fluido e a temperatura.", "Reference data for 316 SS with PEEK. Validate the complete configuration for fluid and temperature.", "Datos de referencia para 316 SS con PEEK. Valide la configuración completa para el fluido y la temperatura."),
    coverCodes: ["S6800", "S6800A", "S6800F", "S6803", "S6803F"],
  },
  s710: {
    id: "s710",
    line: lt("VÁLVULAS ESFERA S710", "S710 BALL VALVES", "VÁLVULAS ESFERA S710"),
    coverLead: lt(
      "Válvulas de passagem ampliada para bloqueio de linhas de processo, disponíveis com dupla anilha ou rosca fêmea NPT.",
      "Larger-bore ball valves for process-line shutoff, available with double ferrule or female NPT connections.",
      "Válvulas de paso ampliado para bloqueo de líneas de proceso, disponibles con doble férula o rosca hembra NPT.",
    ),
    overviewTitle: lt("PASSAGEM AMPLIADA PARA LINHAS DE PROCESSO.", "LARGER FLOW PASSAGE FOR PROCESS LINES.", "PASO AMPLIADO PARA LÍNEAS DE PROCESO."),
    overviewBody: lt(
      "A linha S710 foi organizada para abertura e fechamento direto em utilidades, gases especiais, produtos químicos e fluidos industriais.",
      "The S710 line is organized for direct opening and closing in utilities, specialty gases, chemicals and industrial fluids.",
      "La línea S710 está organizada para apertura y cierre directo en servicios, gases especiales, químicos y fluidos industriales.",
    ),
    pressureTitle: lt("CONDIÇÃO PUBLICADA DA LINHA S710.", "PUBLISHED S710 OPERATING CONDITION.", "CONDICIÓN PUBLICADA DE LA LÍNEA S710."),
    pressureBody: lt(
      "O catálogo atual informa pressão de trabalho de até 6.000 psig. A classificação final depende de tamanho, conexão, material, vedação e temperatura.",
      "The current catalog states working pressure up to 6,000 psig. Final rating depends on size, connection, material, seat and temperature.",
      "El catálogo actual informa presión de trabajo de hasta 6.000 psig. La clasificación final depende de medida, conexión, material, asiento y temperatura.",
    ),
    features: [
      { title: lt("Passagem ampliada", "Larger flow passage", "Paso ampliado"), body: lt("Diâmetros internos organizados para linhas de processo.", "Internal diameters organized for process lines.", "Diámetros internos organizados para líneas de proceso.") },
      { title: lt("Operação direta", "Direct operation", "Operación directa"), body: lt("Manopla de quarto de volta para bloqueio rápido.", "Quarter-turn handle for fast shutoff.", "Manija de cuarto de vuelta para bloqueo rápido.") },
      { title: lt("Duas interfaces", "Two interfaces", "Dos interfaces"), body: lt("Dupla anilha e rosca fêmea NPT.", "Double ferrule and female NPT.", "Doble férula y NPT hembra.") },
    ],
    construction: [
      { item: lt("Corpo", "Body", "Cuerpo"), material: lt("Inox 316L, conforme catálogo atual", "316L stainless, per current catalog", "Acero inoxidable 316L, según catálogo actual") },
      { item: lt("Conexões", "Connections", "Conexiones"), material: lt("Dupla anilha ou NPT fêmea", "Double ferrule or female NPT", "Doble férula o NPT hembra") },
      { item: lt("Faixa dimensional", "Size range", "Rango dimensional"), material: lt("1/4 a 1 pol. e 6 a 14 mm, conforme modelo", "1/4 to 1 in. and 6 to 14 mm, by model", "1/4 a 1 pulg. y 6 a 14 mm, según modelo") },
      { item: lt("Pressão publicada", "Published pressure", "Presión publicada"), material: lt("Até 6.000 psig · 413 bar", "Up to 6,000 psig · 413 bar", "Hasta 6.000 psig · 413 bar") },
    ],
    pressureColumns: [lt("Condição", "Condition", "Condición"), lt("Pressão publicada", "Published pressure", "Presión publicada")],
    pressureRows: [["Máximo publicado", "6000 psig · 413 bar"]],
    pressureNote: lt("Confirme a pressão aplicável à medida e à configuração selecionada com a Engenharia Skid Power.", "Confirm the pressure applicable to the selected size and configuration with Skid Power Engineering.", "Confirme la presión aplicable a la medida y configuración seleccionadas con Ingeniería Skid Power."),
    coverCodes: ["S710", "S710F"],
  },
};

export function getProfile(catalog: TechnicalCatalogId): CatalogProfile {
  const base = lineProfiles[catalog];
  const products =
    catalog === "pipe-fittings"
      ? pipeProducts()
      : catalog === "s400"
        ? valveProducts("check")
        : catalog === "s99"
          ? valveProducts("needle")
          : catalog === "s6800"
            ? valveProducts("ball-s6800")
            : valveProducts("ball-s710");

  if (catalog === "s400") {
    const rows = products.flatMap((product) =>
      getValveVariants(product.code).map((variant) => [
        product.code,
        variant.size,
        variant.pressure ?? "-",
      ]),
    );
    return { ...base, products, pressureRows: rows };
  }
  return { ...base, products };
}

function PageFrame({
  styles,
  locale,
  page,
  total,
  line,
  section,
  children,
  className = "",
}: {
  styles: Styles;
  locale: Locale;
  page: number;
  total: number;
  line: string;
  section: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`${styles.page} ${className}`} data-catalog-page={page}>
      <header className={styles.pageHeader}>
        <a className={styles.brandLink} href={WEBSITE_URL} aria-label="Skid Power">
          <img src={printImage("/assets/logo.png", 384, 86)} alt="Skid Power" />
        </a>
        <span className={styles.pageHeaderMeta}>{section}</span>
      </header>
      {children}
      <footer className={styles.pageFooter}>
        <strong>{line}</strong>
        <a href={WEBSITE_URL}>www.skidpower.com</a>
        <span>
          {String(page).padStart(2, "0")} / {total}
        </span>
      </footer>
    </section>
  );
}

function DisplayDimensionTable({
  styles,
  table,
}: {
  styles: Styles;
  table: DisplayTable;
}) {
  const dense = table.rows.length > 18 || table.columns.length > 8;
  return (
    <section className={styles.dimensionBlock}>
      <h3>
        {table.title}
        <span>{table.rows.length}</span>
      </h3>
      <table
        className={`${styles.dimensionTable} ${
          dense ? styles.dimensionTableDense : ""
        }`}
      >
        <thead>
          <tr>
            {table.columns.map((column, index) => (
              <th key={`${column}-${index}`}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell || "-"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function ProductPage({
  styles,
  locale,
  profile,
  product,
  page,
  total,
  tables,
  continuation = false,
}: {
  styles: Styles;
  locale: Locale;
  profile: CatalogProfile;
  product: CatalogProduct;
  page: number;
  total: number;
  tables: DisplayTable[];
  continuation?: boolean;
}) {
  const c = sharedCopy[locale];
  const stacked =
    tables.length === 1 ||
    tables.some((table) => table.columns.length > 8);
  return (
    <PageFrame
      styles={styles}
      locale={locale}
      page={page}
      total={total}
      line={profile.line[locale]}
      section={`${c.catalog} · ${product.family[locale]}`}
    >
      <div className={styles.productHeading}>
        <strong className={styles.productCode}>{product.code}</strong>
        <div className={styles.productIdentity}>
          <strong>{product.name[locale]}</strong>
          <span>
            {product.family[locale]}
            {continuation ? ` · ${c.dimensions}` : ""}
          </span>
        </div>
      </div>
      {!continuation && (
        <div className={styles.productMedia}>
          <figure>
            <img
              src={printImage(product.productImage)}
              alt={product.name[locale]}
            />
            <figcaption>
              <span>{c.product}</span>
              <span>{product.code}</span>
            </figcaption>
          </figure>
          <figure>
            <img
              src={printImage(product.drawingImage, 828, 86)}
              alt={`${c.drawing} ${product.code}`}
            />
            <figcaption>
              <span>{c.drawing}</span>
              <span>{c.sourceNote}</span>
            </figcaption>
          </figure>
        </div>
      )}
      <div className={styles.productMeta}>
        <strong>{c.dimensions}</strong>
        <span>
          {continuation
            ? `${product.name[locale]} · ${tables
                .map((table) => table.title)
                .join(" · ")}`
            : product.description[locale]}
        </span>
      </div>
      <div
        className={`${styles.productTables} ${
          stacked ? styles.productTablesStacked : ""
        }`}
      >
        {tables.map((table) => (
          <DisplayDimensionTable
            key={table.title}
            styles={styles}
            table={table}
          />
        ))}
      </div>
      <div className={styles.notice}>{c.disclaimer}</div>
    </PageFrame>
  );
}

export default function TechnicalPrintCatalog({
  catalog,
  locale,
  styles,
}: {
  catalog: TechnicalCatalogId;
  locale: Locale;
  styles: Styles;
}) {
  const c = sharedCopy[locale];
  const profile = getProfile(catalog);
  const productLayouts = profile.products.flatMap((product) => {
    const tables = product.tables(locale);
    const split =
      tables.length > 1 &&
      tables.some(
        (table) => table.columns.length > 8 && table.rows.length > 14,
      );
    return split
      ? [
          { product, tables: [tables[0]], continuation: false },
          { product, tables: tables.slice(1), continuation: true },
        ]
      : [{ product, tables, continuation: false }];
  });
  const total = PRODUCT_START_PAGE + productLayouts.length;
  const coverProducts = profile.coverCodes
    .map((code) => profile.products.find((product) => product.code === code))
    .filter((product): product is CatalogProduct => Boolean(product));

  return (
    <>
      <section className={`${styles.page} ${styles.cover}`} data-catalog-page="1">
        <div className={styles.coverTop}>
          <a className={styles.brandLink} href={WEBSITE_URL} aria-label="Skid Power">
            <img src={printImage("/assets/logo.png", 384, 86)} alt="Skid Power" />
          </a>
          <span>
            {c.catalog} · {c.revision}
          </span>
        </div>
        <div className={styles.coverStage}>
          <img
            className={styles.coverMark}
            src={printImage("/assets/marcadagua.png", 828, 80)}
            alt=""
          />
          <div className={styles.coverCopy}>
            <span className={styles.coverKicker}>Skid Power Instrumentation</span>
            <h1>{profile.line[locale]}</h1>
            <p className={styles.coverLead}>{profile.coverLead[locale]}</p>
          </div>
          <div className={styles.coverShowcase} aria-label={profile.line[locale]}>
            {coverProducts.map((product, index) => (
              <figure
                key={product.code}
                className={`${styles.coverCard} ${
                  index === 0 ? styles.coverCardMain : ""
                }`}
              >
                <img
                  src={printImage(
                    product.image,
                    index === 0 ? 828 : 384,
                    84,
                  )}
                  alt={product.name[locale]}
                />
                <figcaption>
                  <strong>{product.code}</strong>
                  <span>{product.name[locale]}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className={styles.coverFooter}>
            <div>
              <strong>Brazilian Engineering for Global Industry Since 2009</strong>
              <br />
              Jundiaí · São Paulo · Brazil
            </div>
            <a href={WEBSITE_URL}>www.skidpower.com</a>
          </div>
        </div>
      </section>

      <PageFrame
        styles={styles}
        locale={locale}
        page={2}
        total={total}
        line={profile.line[locale]}
        section={c.qualitySection}
        className={styles.isoPage}
      >
        <span className={styles.sectionKicker}>{c.qualityKicker}</span>
        <h1 className={styles.pageTitle}>{c.qualityTitle}</h1>
        <p className={styles.pageIntro}>{c.qualityIntro}</p>
        <div className={styles.isoStage}>
          <div className={styles.isoSeal}>
            <img src="/assets/iso9001.svg" alt="ISO 9001:2015" />
          </div>
          <div className={styles.isoStatement}>
            <span>ISO 9001:2015</span>
            <strong>{c.qualityProof}</strong>
            <p>{c.qualityBody}</p>
          </div>
        </div>
        <div className={styles.isoPrinciples}>
          {c.principles.map(([title, body], index) => (
            <div key={title}>
              <b>{String(index + 1).padStart(2, "0")}</b>
              <strong>{title}</strong>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </PageFrame>

      <PageFrame
        styles={styles}
        locale={locale}
        page={3}
        total={total}
        line={profile.line[locale]}
        section={c.contents}
      >
        <span className={styles.sectionKicker}>{c.tocKicker}</span>
        <h1 className={styles.pageTitle}>{c.tocTitle}</h1>
        <p className={styles.pageIntro}>{c.tocBody}</p>
        <div className={styles.tocGrid}>
          {profile.products.map((product) => {
            const layoutIndex = productLayouts.findIndex(
              (layout) => layout.product.code === product.code,
            );
            return (
            <a key={product.code} href={`#${product.slug}`} className={styles.tocItem}>
              <img
                className={styles.tocThumb}
                src={printImage(product.image, 128, 76)}
                alt=""
              />
              <span>
                <strong className={styles.tocCode}>{product.code}</strong>
                <span className={styles.tocName}>{product.name[locale]}</span>
                <small className={styles.tocFamily}>{product.family[locale]}</small>
              </span>
              <b className={styles.tocPage}>
                {PRODUCT_START_PAGE + layoutIndex}
              </b>
            </a>
            );
          })}
        </div>
      </PageFrame>

      <PageFrame
        styles={styles}
        locale={locale}
        page={4}
        total={total}
        line={profile.line[locale]}
        section={c.overviewSection}
      >
        <span className={styles.sectionKicker}>{profile.line[locale]}</span>
        <h1 className={styles.pageTitle}>{profile.overviewTitle[locale]}</h1>
        <p className={styles.pageIntro}>{profile.overviewBody[locale]}</p>
        <div className={styles.selectionGrid}>
          <figure className={styles.selectionFigure}>
            <img
              src={printImage(coverProducts[0]?.image ?? profile.products[0].image)}
              alt={profile.line[locale]}
            />
            <span>{profile.line[locale]}</span>
          </figure>
          <div className={styles.selectionList}>
            {profile.features.map((feature, index) => (
              <div key={feature.title.pt} className={styles.selectionItem}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <div>
                  <strong>{feature.title[locale]}</strong>
                  <p>{feature.body[locale]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <h2
          className={styles.pageTitle}
          style={{ fontSize: "15pt", marginTop: "9mm" }}
        >
          {c.construction}
        </h2>
        <div className={styles.materialBand}>
          {profile.construction.slice(0, 3).map((row) => (
            <div key={row.item.pt}>
              <strong>{row.item[locale]}</strong>
              <span>{row.material[locale]}</span>
            </div>
          ))}
        </div>
        {profile.construction[3] && (
          <div className={styles.notice}>
            <strong>{profile.construction[3].item[locale]}: </strong>
            {profile.construction[3].material[locale]}
          </div>
        )}
      </PageFrame>

      <PageFrame
        styles={styles}
        locale={locale}
        page={5}
        total={total}
        line={profile.line[locale]}
        section={c.pressureSection}
      >
        <span className={styles.sectionKicker}>{c.pressureSection}</span>
        <h1 className={styles.pageTitle}>{profile.pressureTitle[locale]}</h1>
        <p className={styles.pageIntro}>{profile.pressureBody[locale]}</p>
        <div className={styles.pressureLayout}>
          <div className={styles.pressureTableWrap}>
            <div className={styles.pressureTitle}>
              <strong>{profile.line[locale]}</strong>
              <span>PSI · BAR</span>
            </div>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  {profile.pressureColumns.map((column) => (
                    <th key={column.pt}>{column[locale]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {profile.pressureRows.map((row, rowIndex) => (
                  <tr key={`${row[0]}-${rowIndex}`}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell || "-"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className={styles.pressureNotes}>
          <div className={styles.pressureNote}>
            <strong>{c.applications}</strong>
            <p>{profile.features.map((item) => item.title[locale]).join(" · ")}</p>
          </div>
          <div className={styles.pressureNote}>
            <strong>{c.dimensions}</strong>
            <p>{profile.pressureNote[locale]}</p>
          </div>
        </div>
        <div className={styles.notice}>{c.disclaimer}</div>
      </PageFrame>

      {productLayouts.map((layout, index) => (
        <div
          key={`${layout.product.code}-${layout.continuation ? "continuation" : "main"}`}
          id={layout.continuation ? undefined : layout.product.slug}
        >
          <ProductPage
            styles={styles}
            locale={locale}
            profile={profile}
            product={layout.product}
            page={PRODUCT_START_PAGE + index}
            total={total}
            tables={layout.tables}
            continuation={layout.continuation}
          />
        </div>
      ))}

      <section
        className={`${styles.page} ${styles.backCover}`}
        data-catalog-page={total}
      >
        <div className={styles.backTop}>
          <a className={styles.brandLink} href={WEBSITE_URL} aria-label="Skid Power">
            <img src={printImage("/assets/logo.png", 384, 86)} alt="Skid Power" />
          </a>
          <span>Instrumentation, Fittings &amp; Valves</span>
        </div>
        <div className={styles.backPanel}>
          <div className={styles.backHero}>
            <div className={styles.backIntro}>
              <span className={styles.backKicker}>
                Brazilian Engineering for Global Industry Since 2009
              </span>
              <h1 className={styles.backTitle}>{c.backTitle}</h1>
              <p className={styles.backLead}>{c.backLead}</p>
            </div>
            <figure className={styles.backFacade}>
              <img
                src={printImage("/assets/fachada_skid.png", 1080, 88)}
                alt="Skid Power · Jundiaí"
              />
              <figcaption>
                <span>{c.factory}</span>
                <strong>Jundiaí · São Paulo · Brazil</strong>
              </figcaption>
            </figure>
          </div>
          <div className={styles.backPortal}>
            <div>
              <span>{c.websiteLabel}</span>
              <a href={WEBSITE_URL}>www.skidpower.com</a>
            </div>
            <div>
              <span>{c.salesLabel}</span>
              <a href="mailto:vendas@skidpower.com">vendas@skidpower.com</a>
            </div>
          </div>
          <div className={styles.addressList}>
            <div className={styles.address}>
              <span>{c.headOffice}</span>
              <strong>R. Casemiro Martho, 157</strong>
              <small>Vila Maria Luiza · Jundiaí, SP · Brazil</small>
            </div>
            <div className={styles.address}>
              <span>{c.factory}</span>
              <strong>Av. Pref. Luis Latorre, 4001</strong>
              <small>Retiro · Jundiaí, SP · Brazil</small>
            </div>
            <div className={styles.address}>
              <span>{c.distribution}</span>
              <strong>66 Elmwood Av.</strong>
              <small>Edison · New Jersey · USA</small>
            </div>
          </div>
          <div className={styles.backAccreditation}>
            <div>
              <span>ISO 9001:2015</span>
              <strong>{c.qualityLabel}</strong>
            </div>
            <p>{c.qualityBody}</p>
          </div>
        </div>
      </section>
    </>
  );
}
