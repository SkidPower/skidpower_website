import type { ReactNode } from "react";
import {
  FITTING_FAMILIES,
  FITTING_PRODUCTS,
  PRESSURE_TABLES,
  S68_VARIANTS,
  getProductDimensionTables,
  type FittingDimensionTable,
  type FittingProduct,
  type VariantSystem,
} from "@/lib/fittings-catalog";
import type { Locale } from "@/lib/i18n";

type Styles = Record<string, string>;

export const fittingsCatalogCopy = {
  pt: {
    catalog: "Catálogo técnico",
    line: "CONEXÕES DUPLA ANILHA",
    coverLead: "Conexões para instrumentação desenvolvidas para montagem precisa, vedação confiável e especificação técnica em aplicações industriais exigentes.",
    revision: "REV 01 · 2026",
    edition: "Edição Brasil",
    tocTitle: "ESCOLHA A CONEXÃO PARA SUA APLICAÇÃO.",
    tocBody: "Navegue por famílias, identifique o código e consulte dimensões, materiais e configurações disponíveis para cada geometria.",
    contents: "Sumário visual",
    tocKicker: "Linha completa",
    systemTitle: "DUAS ANILHAS. UMA VEDAÇÃO COORDENADA.",
    systemBody: "A anilha frontal estabelece a vedação; a traseira transmite o aperto e oferece suporte mecânico ao tubo. Corpo, porca e anilhas trabalham como um conjunto.",
    systemKicker: "Anatomia da conexão",
    systemLabel: "Tecnologia de vedação",
    assembled: "Conjunto dupla anilha",
    front: "Anilha frontal",
    frontBody: "Atua na vedação entre tubo e corpo da conexão.",
    back: "Anilha traseira",
    backBody: "Transmite o aperto e auxilia no suporte mecânico do tubo.",
    benefits: [
      ["Vedação superior", "Geometria coordenada para estabelecer contato de vedação no corpo e no tubo."],
      ["Resistência à vibração", "A anilha traseira ajuda a sustentar o tubo e distribuir o esforço de aperto."],
      ["Montagem controlada", "Cada componente exerce uma função distinta durante o aperto da conexão."],
    ],
    installTitle: "PRECISÃO DESDE A MONTAGEM.",
    installBody: "Preparação do tubo, limpeza e assentamento correto são parte do desempenho do conjunto.",
    installKicker: "Sequência de montagem",
    installLabel: "Instalação e manutenção",
    steps: [
      ["Prepare o tubo", "Corte em esquadro, remova rebarbas e preserve a superfície que entrará na conexão."],
      ["Insira até o batente", "Posicione o tubo completamente no corpo e confirme o assentamento antes do aperto."],
      ["Aperte manualmente", "Leve a porca à condição de aperto manual e marque a posição inicial."],
      ["Conclua a montagem", "Finalize conforme a instrução técnica aplicável ao tamanho, material e serviço."],
    ],
    installCaption: "Não desmonte componentes antes da instalação sem necessidade. Mantenha corpo, porca e anilhas limpos e protegidos.",
    installNotice: "Para remontagem, preserve a posição original e interrompa o aperto quando houver aumento perceptível de torque. Em aplicações críticas, valide o procedimento com a engenharia Skid Power.",
    selectionTitle: "TUBING E CONEXÃO: UM ÚNICO SISTEMA.",
    selectionBody: "A conexão não deve ser especificada isoladamente. Material, diâmetro externo, espessura de parede e condição de serviço definem o conjunto.",
    selectionKicker: "Critérios de aplicação",
    selectionLabel: "Especificação técnica",
    selectionItems: [
      ["Material", "Verifique compatibilidade química, temperatura, ambiente e requisitos do processo."],
      ["Parede", "A espessura do tubing participa diretamente da pressão admissível do sistema."],
      ["Superfície", "Riscos, ovalização e rebarbas na região de vedação podem comprometer a montagem."],
      ["Dureza", "Tubing e conexão devem formar um par mecanicamente compatível para a aplicação."],
    ],
    selectionFigure: "Tubing e conexão como um único sistema",
    materials: [
      ["Inox 316L", "Opção inicial do configurador. Confirme disponibilidade por código."],
      ["Cobre", "Seleção sujeita à aplicação, pressão, temperatura e compatibilidade."],
      ["UNS S32750", "Super Duplex para especificações que exigem maior resistência à corrosão."],
    ],
    pressureTitle: "A PRESSÃO É DEFINIDA PELO SISTEMA.",
    pressureBody: "As pressões de trabalho das conexões dupla anilha são limitadas pela capacidade do tubing e pelo componente de menor classificação.",
    pressureKicker: "Tabelas publicadas",
    pressureLabel: "Dados de engenharia",
    tube: "Tubo OD",
    wall: "Espessura de parede",
    pressureNotes: [
      ["Aplicação das tabelas", "Valores para as combinações publicadas de tubing em aço inoxidável sem costura ASTM A269/A213. Considere OD, parede, material, temperatura e condição de serviço."],
      ["Limite do conjunto", "A conexão não eleva a classificação do tubing. A seleção final deve respeitar sempre o componente de menor capacidade."],
    ],
    threadPressureTitle: "EXTREMIDADES ROSCADAS E LIMITES DE APLICAÇÃO.",
    threadPressureBody: "A classificação da extremidade roscada deve ser analisada junto com tubing, material e temperatura.",
    threadKicker: "Pressão máxima publicada",
    threadLabel: "Limites de aplicação",
    threadEnds: "Extremidades macho e fêmea",
    safetyTitle: "Antes de especificar",
    safetyItems: [
      ["Temperatura", "A elevação de temperatura reduz a pressão admissível de materiais e componentes. Solicite o fator aplicável à engenharia."],
      ["Serviço com gás", "Moléculas pequenas exigem atenção especial à espessura de parede, acabamento superficial e qualidade da montagem."],
      ["Compatibilidade", "Confirme fluido, concentração, temperatura, pressão, ciclos e ambiente antes de fechar o código."],
      ["Responsabilidade técnica", "Projeto, instalação, operação e manutenção devem ser executados por profissionais qualificados."],
    ],
    product: "Produto",
    drawing: "Desenho técnico",
    dimensions: "Dimensões",
    metric: "Milímetro",
    imperial: "Polegada",
    variants: "configurações",
    sourceNote: "Cotas dimensionais para especificação.",
    flangeNote: "Flange adaptador para tubo OD conforme ASME B16.5. Face de junção com ranhura espiral, flange ASTM A182 F-316 e certificado de qualidade 3.1 conforme informações da planilha do produto.",
    backTitle: "EXCELÊNCIA BRASILEIRA PARA A INDÚSTRIA GLOBAL.",
    backLead: "Desde 2009, a Skid Power desenvolve e fabrica conexões, válvulas e tubings no Brasil, combinando engenharia, documentação e suporte técnico para a indústria global.",
    headOffice: "Escritório central",
    factory: "Fábrica",
    distribution: "Centro de distribuição",
    contact: "skidpower.com",
    qualityEyebrow: "ISO 9001:2015",
    qualityTitle: "Sistema de Gestão da Qualidade",
    qualityBody: "Processos orientados à consistência, ao foco no cliente e à melhoria contínua.",
    isoSection: "Gestão da qualidade",
    isoKicker: "Certificação ISO 9001:2015",
    isoTitle: "QUALIDADE QUE SE REPETE. PROCESSO QUE EVOLUI.",
    isoIntro: "A Skid Power opera com um Sistema de Gestão da Qualidade certificado conforme a ISO 9001:2015, integrando excelência aos processos de engenharia, fabricação e atendimento.",
    isoProofTitle: "Qualidade não termina na peça.",
    isoProofBody: "Ela está na repetibilidade do processo, no controle da informação técnica e na capacidade de melhorar continuamente cada entrega.",
    isoPrinciples: [
      ["Consistência", "Processos definidos para entregar qualidade de forma repetível."],
      ["Foco no cliente", "Requisitos técnicos e de aplicação orientam cada solução."],
      ["Melhoria contínua", "Dados, auditorias e aprendizado fortalecem o sistema."],
    ],
    websiteLabel: "Website",
    salesLabel: "Contato comercial",
    disclaimer: "Dados sujeitos à revisão técnica. Confirme materiais, disponibilidade e limites de aplicação antes da especificação final.",
  },
  en: {
    catalog: "Technical catalog",
    line: "DOUBLE FERRULE FITTINGS",
    coverLead: "Instrumentation fittings engineered for precise assembly, reliable sealing and clear technical specification across demanding industrial applications.",
    revision: "REV 01 · 2026",
    edition: "Global edition",
    tocTitle: "SELECT THE RIGHT FITTING FOR YOUR APPLICATION.",
    tocBody: "Browse by family, identify the ordering code and review dimensions, materials and available configurations for each geometry.",
    contents: "Visual contents",
    tocKicker: "Complete range",
    systemTitle: "TWO FERRULES. ONE COORDINATED SEAL.",
    systemBody: "The front ferrule establishes the seal; the back ferrule transfers tightening force and mechanically supports the tube. Body, nut and ferrules work as one assembly.",
    systemKicker: "Fitting anatomy",
    systemLabel: "Sealing technology",
    assembled: "Double ferrule assembly",
    front: "Front ferrule",
    frontBody: "Acts on the seal between the tube and fitting body.",
    back: "Back ferrule",
    backBody: "Transfers tightening force and helps mechanically support the tube.",
    benefits: [
      ["Superior sealing", "Coordinated geometry establishes sealing contact at the body and tube."],
      ["Vibration resistance", "The back ferrule helps support the tube and distribute tightening force."],
      ["Controlled assembly", "Each component performs a distinct function as the fitting is tightened."],
    ],
    installTitle: "PRECISION STARTS WITH ASSEMBLY.",
    installBody: "Tube preparation, cleanliness and correct seating are part of system performance.",
    installKicker: "Assembly sequence",
    installLabel: "Installation and maintenance",
    steps: [
      ["Prepare the tube", "Cut square, remove burrs and protect the surface entering the fitting."],
      ["Insert to the shoulder", "Fully position the tube in the body and confirm seating before tightening."],
      ["Finger-tighten", "Bring the nut to finger-tight condition and mark the starting position."],
      ["Complete assembly", "Finish according to the technical instruction for size, material and service."],
    ],
    installCaption: "Do not disassemble components before installation unless required. Keep the body, nut and ferrules clean and protected.",
    installNotice: "For reassembly, preserve the original position and stop tightening when a perceptible torque increase is reached. Validate critical procedures with Skid Power engineering.",
    selectionTitle: "TUBING AND FITTING: ONE SYSTEM.",
    selectionBody: "The fitting must not be specified in isolation. Material, outside diameter, wall thickness and service condition define the assembly.",
    selectionKicker: "Application criteria",
    selectionLabel: "Technical specification",
    selectionItems: [
      ["Material", "Check chemical compatibility, temperature, environment and process requirements."],
      ["Wall", "Tubing wall thickness directly contributes to the allowable system pressure."],
      ["Surface", "Scratches, ovality and burrs at the sealing area may compromise assembly."],
      ["Hardness", "Tubing and fitting must form a mechanically compatible pair for the application."],
    ],
    selectionFigure: "Tubing and fitting as one system",
    materials: [
      ["316L Stainless", "Initial configurator option. Confirm availability by product code."],
      ["Copper", "Selection depends on application, pressure, temperature and compatibility."],
      ["UNS S32750", "Super Duplex for specifications requiring higher corrosion resistance."],
    ],
    pressureTitle: "PRESSURE IS DEFINED BY THE SYSTEM.",
    pressureBody: "Double ferrule fitting working pressure is limited by tubing capacity and the lowest-rated component.",
    pressureKicker: "Published tables",
    pressureLabel: "Engineering data",
    tube: "Tube OD",
    wall: "Wall thickness",
    pressureNotes: [
      ["Using the tables", "Values apply to published combinations of seamless stainless steel tubing to ASTM A269/A213. Consider OD, wall, material, temperature and service condition."],
      ["System limit", "The fitting does not increase the tubing rating. Final selection must always respect the lowest-rated component."],
    ],
    threadPressureTitle: "THREADED ENDS AND APPLICATION LIMITS.",
    threadPressureBody: "Thread-end rating must be evaluated together with tubing, material and temperature.",
    threadKicker: "Published maximum pressure",
    threadLabel: "Application limits",
    threadEnds: "Male and female ends",
    safetyTitle: "Before specifying",
    safetyItems: [
      ["Temperature", "Higher temperature reduces allowable pressure for materials and components. Request the applicable factor from engineering."],
      ["Gas service", "Small molecules require special attention to wall thickness, surface finish and assembly quality."],
      ["Compatibility", "Confirm fluid, concentration, temperature, pressure, cycles and environment before finalizing the code."],
      ["Technical responsibility", "Design, installation, operation and maintenance must be performed by qualified professionals."],
    ],
    product: "Product",
    drawing: "Technical drawing",
    dimensions: "Dimensions",
    metric: "Millimeter",
    imperial: "Imperial",
    variants: "configurations",
    sourceNote: "Dimensional references for specification.",
    flangeNote: "Tube OD flange adapter according to ASME B16.5. Spiral-grooved mating face, ASTM A182 F-316 flange and quality certificate 3.1 according to the product workbook.",
    backTitle: "BRAZILIAN EXCELLENCE FOR GLOBAL INDUSTRY.",
    backLead: "Since 2009, Skid Power has developed and manufactured fittings, valves and tubing in Brazil, combining engineering, documentation and technical support for global industry.",
    headOffice: "Head Office",
    factory: "Factory",
    distribution: "Distribution Hub",
    contact: "skidpower.com",
    qualityEyebrow: "ISO 9001:2015",
    qualityTitle: "Quality Management System",
    qualityBody: "Processes focused on consistency, customer requirements and continual improvement.",
    isoSection: "Quality management",
    isoKicker: "ISO 9001:2015 certification",
    isoTitle: "REPEATABLE QUALITY. A SYSTEM THAT EVOLVES.",
    isoIntro: "Skid Power operates a Quality Management System certified to ISO 9001:2015, integrating excellence into engineering, manufacturing and customer support processes.",
    isoProofTitle: "Quality does not end with the part.",
    isoProofBody: "It lives in process repeatability, control of technical information and the ability to continually improve every delivery.",
    isoPrinciples: [
      ["Consistency", "Defined processes support repeatable product and service quality."],
      ["Customer focus", "Technical and application requirements guide each solution."],
      ["Continual improvement", "Data, audits and learning strengthen the system."],
    ],
    websiteLabel: "Website",
    salesLabel: "Sales contact",
    disclaimer: "Data is subject to technical review. Confirm materials, availability and application limits before final specification.",
  },
  es: {
    catalog: "Catálogo técnico",
    line: "CONEXIONES DE DOBLE FÉRULA",
    coverLead: "Conexiones de instrumentación desarrolladas para montaje preciso, sellado confiable y especificación técnica en aplicaciones industriales exigentes.",
    revision: "REV 01 · 2026",
    edition: "Edición internacional",
    tocTitle: "SELECCIONE LA CONEXIÓN PARA SU APLICACIÓN.",
    tocBody: "Navegue por familias, identifique el código y consulte dimensiones, materiales y configuraciones disponibles para cada geometría.",
    contents: "Índice visual",
    tocKicker: "Línea completa",
    systemTitle: "DOS FÉRULAS. UN SELLADO COORDINADO.",
    systemBody: "La férula frontal establece el sellado; la trasera transmite el apriete y ofrece soporte mecánico al tubo. Cuerpo, tuerca y férulas trabajan como un conjunto.",
    systemKicker: "Anatomía de la conexión",
    systemLabel: "Tecnología de sellado",
    assembled: "Conjunto de doble férula",
    front: "Férula frontal",
    frontBody: "Actúa en el sellado entre el tubo y el cuerpo de la conexión.",
    back: "Férula trasera",
    backBody: "Transmite el apriete y ayuda al soporte mecánico del tubo.",
    benefits: [
      ["Sellado superior", "La geometría coordinada establece contacto de sellado en el cuerpo y el tubo."],
      ["Resistencia a vibración", "La férula trasera ayuda a sostener el tubo y distribuir el esfuerzo de apriete."],
      ["Montaje controlado", "Cada componente cumple una función distinta durante el apriete."],
    ],
    installTitle: "PRECISIÓN DESDE EL MONTAJE.",
    installBody: "La preparación del tubo, la limpieza y el asiento correcto forman parte del desempeño.",
    installKicker: "Secuencia de montaje",
    installLabel: "Instalación y mantenimiento",
    steps: [
      ["Prepare el tubo", "Corte a escuadra, retire rebabas y proteja la superficie que entrará en la conexión."],
      ["Inserte hasta el tope", "Coloque completamente el tubo en el cuerpo y confirme el asiento antes del apriete."],
      ["Apriete manualmente", "Lleve la tuerca a apriete manual y marque la posición inicial."],
      ["Complete el montaje", "Finalice según la instrucción técnica aplicable al tamaño, material y servicio."],
    ],
    installCaption: "No desmonte componentes antes de la instalación sin necesidad. Mantenga cuerpo, tuerca y férulas limpios y protegidos.",
    installNotice: "Para el remontaje, preserve la posición original y detenga el apriete al percibir aumento de torque. Valide procedimientos críticos con ingeniería Skid Power.",
    selectionTitle: "TUBING Y CONEXIÓN: UN SOLO SISTEMA.",
    selectionBody: "La conexión no debe especificarse de forma aislada. Material, diámetro exterior, espesor y condición de servicio definen el conjunto.",
    selectionKicker: "Criterios de aplicación",
    selectionLabel: "Especificación técnica",
    selectionItems: [
      ["Material", "Verifique compatibilidad química, temperatura, ambiente y requisitos del proceso."],
      ["Espesor", "El espesor de pared del tubing participa directamente de la presión admisible."],
      ["Superficie", "Rayas, ovalidad y rebabas en la zona de sellado pueden comprometer el montaje."],
      ["Dureza", "Tubing y conexión deben formar un par mecánicamente compatible para la aplicación."],
    ],
    selectionFigure: "Tubing y conexión como un solo sistema",
    materials: [
      ["Inox 316L", "Opción inicial del configurador. Confirme disponibilidad por código."],
      ["Cobre", "Selección sujeta a aplicación, presión, temperatura y compatibilidad."],
      ["UNS S32750", "Super Duplex para especificaciones con mayor resistencia a la corrosión."],
    ],
    pressureTitle: "LA PRESIÓN ES DEFINIDA POR EL SISTEMA.",
    pressureBody: "La presión de trabajo de conexiones de doble férula está limitada por el tubing y el componente de menor clasificación.",
    pressureKicker: "Tablas publicadas",
    pressureLabel: "Datos de ingeniería",
    tube: "Tubo OD",
    wall: "Espesor de pared",
    pressureNotes: [
      ["Aplicación de tablas", "Valores para combinaciones publicadas de tubing inoxidable sin costura ASTM A269/A213. Considere OD, espesor, material, temperatura y servicio."],
      ["Límite del conjunto", "La conexión no eleva la clasificación del tubing. La selección debe respetar el componente de menor capacidad."],
    ],
    threadPressureTitle: "EXTREMOS ROSCADOS Y LÍMITES DE APLICACIÓN.",
    threadPressureBody: "La clasificación del extremo roscado debe evaluarse junto con tubing, material y temperatura.",
    threadKicker: "Presión máxima publicada",
    threadLabel: "Límites de aplicación",
    threadEnds: "Extremos macho y hembra",
    safetyTitle: "Antes de especificar",
    safetyItems: [
      ["Temperatura", "La temperatura elevada reduce la presión admisible. Solicite el factor aplicable a ingeniería."],
      ["Servicio con gas", "Moléculas pequeñas exigen atención al espesor, acabado superficial y calidad del montaje."],
      ["Compatibilidad", "Confirme fluido, concentración, temperatura, presión, ciclos y ambiente antes de cerrar el código."],
      ["Responsabilidad técnica", "Diseño, instalación, operación y mantenimiento deben ser realizados por profesionales calificados."],
    ],
    product: "Producto",
    drawing: "Dibujo técnico",
    dimensions: "Dimensiones",
    metric: "Milímetro",
    imperial: "Pulgada",
    variants: "configuraciones",
    sourceNote: "Cotas dimensionales para especificación.",
    flangeNote: "Adaptador de brida para tubo OD conforme a ASME B16.5. Cara con ranura espiral, brida ASTM A182 F-316 y certificado de calidad 3.1 según la planilla del producto.",
    backTitle: "EXCELENCIA BRASILEÑA PARA LA INDUSTRIA GLOBAL.",
    backLead: "Desde 2009, Skid Power desarrolla y fabrica conexiones, válvulas y tubings en Brasil, combinando ingeniería, documentación y soporte técnico para la industria global.",
    headOffice: "Oficina central",
    factory: "Fábrica",
    distribution: "Centro de distribución",
    contact: "skidpower.com",
    qualityEyebrow: "ISO 9001:2015",
    qualityTitle: "Sistema de Gestión de la Calidad",
    qualityBody: "Procesos orientados a la consistencia, al enfoque en el cliente y a la mejora continua.",
    isoSection: "Gestión de la calidad",
    isoKicker: "Certificación ISO 9001:2015",
    isoTitle: "CALIDAD REPETIBLE. UN SISTEMA QUE EVOLUCIONA.",
    isoIntro: "Skid Power opera con un Sistema de Gestión de la Calidad certificado según ISO 9001:2015, integrando excelencia en ingeniería, fabricación y atención al cliente.",
    isoProofTitle: "La calidad no termina en la pieza.",
    isoProofBody: "Está en la repetibilidad del proceso, el control de la información técnica y la capacidad de mejorar continuamente cada entrega.",
    isoPrinciples: [
      ["Consistencia", "Procesos definidos respaldan una calidad repetible."],
      ["Enfoque en el cliente", "Los requisitos técnicos y de aplicación guían cada solución."],
      ["Mejora continua", "Datos, auditorías y aprendizaje fortalecen el sistema."],
    ],
    websiteLabel: "Sitio web",
    salesLabel: "Contacto comercial",
    disclaimer: "Datos sujetos a revisión técnica. Confirme materiales, disponibilidad y límites antes de la especificación final.",
  },
} as const;

const PRODUCT_START_PAGE = 9;
const TOTAL_PAGES = 34;
const WEBSITE_URL = "https://www.skidpower.com";
const printImage = (src: string, width: 128 | 384 | 828 | 1080 = 828, quality = 78) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`;

function PageFrame({ styles, locale, page, section, children, className = "" }: { styles: Styles; locale: Locale; page: number; section: string; children: ReactNode; className?: string }) {
  return (
    <section className={`${styles.page} ${className}`} data-catalog-page={page}>
      <header className={styles.pageHeader}>
        <a className={styles.brandLink} href={WEBSITE_URL} aria-label="Skid Power"><img src={printImage("/assets/logo.png", 384, 86)} alt="Skid Power" /></a>
        <span className={styles.pageHeaderMeta}>{section}</span>
      </header>
      {children}
      <footer className={styles.pageFooter}><strong>{fittingsCatalogCopy[locale].line}</strong><a href={WEBSITE_URL}>www.skidpower.com</a><span>{String(page).padStart(2, "0")} / {TOTAL_PAGES}</span></footer>
    </section>
  );
}

function PressureTable({ styles, table, firstLabel }: { styles: Styles; table: typeof PRESSURE_TABLES.imperial | typeof PRESSURE_TABLES.metric | typeof PRESSURE_TABLES.npt; firstLabel: string }) {
  return (
    <div className={styles.pressureTableWrap}>
      <div className={styles.pressureTitle}><strong>{table.title}</strong><span>{table.unit}</span></div>
      <table className={styles.dataTable}>
        <thead><tr><th>{firstLabel}</th>{table.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
        <tbody>{table.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={index}>{cell || "-"}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function s68Tables(): Partial<Record<VariantSystem, FittingDimensionTable>> {
  const dimensions = {
    metric: ["D", "W", "N", "L", "I"],
    imperial: ["D", "E", "F", "L", "C"],
  } as const;
  return Object.fromEntries(((["metric", "imperial"] as VariantSystem[]).map((system) => {
    const columns = dimensions[system];
    const rows = S68_VARIANTS.filter((variant) => variant.system === system).map((variant) => [variant.code, variant.tubeOD, variant.threadSize, ...columns.map((column) => variant.dimensions[column] ?? "")]);
    return [system, { columns: ["SKU", "Tubo OD", "Rosca", ...columns], rows }];
  }))) as Partial<Record<VariantSystem, FittingDimensionTable>>;
}

function localizedColumn(column: string, locale: Locale) {
  if (locale === "pt") return column;
  const replacements: Record<string, Record<"en" | "es", string>> = {
    "Tubo OD": { en: "Tube OD", es: "Tubo OD" },
    "Tubo OD (in)": { en: "Tube OD (in)", es: "Tubo OD (in)" },
    "Rosca": { en: "Thread", es: "Rosca" },
    "Classe": { en: "Class", es: "Clase" },
  };
  return replacements[column]?.[locale] ?? column;
}

function DimensionBlock({ styles, locale, system, table }: { styles: Styles; locale: Locale; system: VariantSystem; table: FittingDimensionTable }) {
  const c = fittingsCatalogCopy[locale];
  const dense = table.rows.length > 28 || table.columns.length > 8;
  return (
    <section className={styles.dimensionBlock}>
      <h3>{system === "metric" ? c.metric : c.imperial}<span>{table.rows.length} {c.variants}</span></h3>
      <table className={`${styles.dimensionTable} ${dense ? styles.dimensionTableDense : ""}`}>
        <thead><tr>{table.columns.map((column) => <th key={column}>{localizedColumn(column, locale)}</th>)}</tr></thead>
        <tbody>{table.rows.map((row, rowIndex) => <tr key={`${row[0]}-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell || "-"}</td>)}</tr>)}</tbody>
      </table>
    </section>
  );
}

function ProductPage({ styles, locale, product, index }: { styles: Styles; locale: Locale; product: FittingProduct; index: number }) {
  const c = fittingsCatalogCopy[locale];
  const family = FITTING_FAMILIES.find((item) => item.id === product.family)!;
  const tables = product.code === "S68" ? s68Tables() : getProductDimensionTables(product.code);
  const entries = (["imperial", "metric"] as VariantSystem[]).flatMap((system) => tables[system] ? [[system, tables[system]!] as const] : []);
  const stacked = entries.length === 1 || entries.some(([, table]) => table.columns.length > 8);
  const page = PRODUCT_START_PAGE + index;
  return (
    <PageFrame styles={styles} locale={locale} page={page} section={`${c.catalog} · ${family.label[locale]}`}>
      <div className={styles.productHeading}>
        <strong className={styles.productCode}>{product.code}</strong>
        <div className={styles.productIdentity}><strong>{product.name[locale]}</strong><span>{family.label[locale]} · {c.line}</span></div>
      </div>
      <div className={styles.productMedia}>
        <figure><img src={printImage(product.productImage)} alt={product.name[locale]} /><figcaption><span>{c.product}</span><span>{product.code}</span></figcaption></figure>
        <figure><img src={printImage(product.drawingImage, 828, 84)} alt={`${c.drawing} ${product.code}`} /><figcaption><span>{c.drawing}</span><span>{c.sourceNote}</span></figcaption></figure>
      </div>
      <div className={styles.productMeta}><strong>{c.dimensions}</strong><span>{entries.map(([system]) => system === "metric" ? c.metric : c.imperial).join(" · ")}</span><span>{family.description[locale]}</span></div>
      <div className={`${styles.productTables} ${stacked ? styles.productTablesStacked : ""}`}>
        {entries.map(([system, table]) => <DimensionBlock key={system} styles={styles} locale={locale} system={system} table={table} />)}
      </div>
      {product.code === "F300" && <div className={styles.flangeFlag}>{c.flangeNote}</div>}
    </PageFrame>
  );
}

export default function FittingsPrintCatalog({ locale, styles }: { locale: Locale; styles: Styles }) {
  const c = fittingsCatalogCopy[locale];
  const coverProducts = ["S68", "S69", "S64", "S102", "F300"]
    .map((code) => FITTING_PRODUCTS.find((product) => product.code === code))
    .filter((product): product is (typeof FITTING_PRODUCTS)[number] => Boolean(product));
  return (
    <>
      <section className={`${styles.page} ${styles.cover}`} data-catalog-page="1">
        <div className={styles.coverTop}><a className={styles.brandLink} href={WEBSITE_URL} aria-label="Skid Power"><img src={printImage("/assets/logo.png", 384, 86)} alt="Skid Power" /></a><span>{c.catalog} · {c.revision}</span></div>
        <div className={styles.coverStage}>
          <img className={styles.coverMark} src={printImage("/assets/marcadagua.png", 828, 80)} alt="" />
          <div className={styles.coverCopy}><span className={styles.coverKicker}>Skid Power Instrumentation</span><h1>{c.line}</h1><p className={styles.coverLead}>{c.coverLead}</p></div>
          <div className={styles.coverShowcase} aria-label={c.line}>
            {coverProducts.map((product, index) => (
              <figure key={product.code} className={`${styles.coverCard} ${index === 0 ? styles.coverCardMain : ""} ${product.code === "S69" ? styles.coverCardS69 : ""}`}>
                <img src={printImage(product.image, index === 0 ? 828 : 384, 82)} alt={product.name[locale]} />
                <figcaption><strong>{product.code}</strong><span>{product.name[locale]}</span></figcaption>
              </figure>
            ))}
          </div>
          <div className={styles.coverFooter}><div><strong>Brazilian Engineering for Global Industry Since 2009</strong><br />Jundiaí · São Paulo · Brazil</div><a href={WEBSITE_URL}>www.skidpower.com</a></div>
        </div>
      </section>

      <PageFrame styles={styles} locale={locale} page={2} section={c.isoSection} className={styles.isoPage}>
        <span className={styles.sectionKicker}>{c.isoKicker}</span><h1 className={styles.pageTitle}>{c.isoTitle}</h1><p className={styles.pageIntro}>{c.isoIntro}</p>
        <div className={styles.isoStage}>
          <div className={styles.isoSeal}><img src="/assets/iso9001.svg" alt="ISO 9001:2015" /></div>
          <div className={styles.isoStatement}><span>ISO 9001:2015</span><strong>{c.isoProofTitle}</strong><p>{c.isoProofBody}</p></div>
        </div>
        <div className={styles.isoPrinciples}>{c.isoPrinciples.map(([title, body], index) => <div key={title}><b>{String(index + 1).padStart(2, "0")}</b><strong>{title}</strong><p>{body}</p></div>)}</div>
      </PageFrame>

      <PageFrame styles={styles} locale={locale} page={3} section={c.contents}>
        <span className={styles.sectionKicker}>{c.tocKicker}</span><h1 className={styles.pageTitle}>{c.tocTitle}</h1><p className={styles.pageIntro}>{c.tocBody}</p>
        <div className={styles.tocGrid}>{FITTING_PRODUCTS.map((product, index) => { const family = FITTING_FAMILIES.find((item) => item.id === product.family)!; return <a key={product.code} href={`#${product.slug}`} className={styles.tocItem}><img className={styles.tocThumb} src={printImage(product.image, 128, 74)} alt="" /><span><strong className={styles.tocCode}>{product.code}</strong><span className={styles.tocName}>{product.name[locale]}</span><small className={styles.tocFamily}>{family.label[locale]}</small></span><b className={styles.tocPage}>{PRODUCT_START_PAGE + index}</b></a>; })}</div>
      </PageFrame>

      <PageFrame styles={styles} locale={locale} page={4} section={c.systemKicker}>
        <span className={styles.sectionKicker}>{c.systemLabel}</span><h1 className={styles.pageTitle}>{c.systemTitle}</h1><p className={styles.pageIntro}>{c.systemBody}</p>
        <div className={styles.anatomyStage}><figure className={styles.anatomyVisual}><img src={printImage("/assets/fittings/products/s68/drawing.png", 828, 84)} alt={c.assembled} /><figcaption className={styles.anatomyVisualLabel}>{c.assembled}</figcaption></figure><div className={styles.anatomyCopy}><h2>{c.line}</h2><p>{c.systemBody}</p><div className={styles.ferrulePair}><figure className={styles.ferrule}><img src={printImage("/assets/fittings/anilha_frente.png", 384, 84)} alt={c.front} /><figcaption><strong>{c.front}</strong>{c.frontBody}</figcaption></figure><figure className={styles.ferrule}><img src={printImage("/assets/fittings/anilha_back.png", 384, 84)} alt={c.back} /><figcaption><strong>{c.back}</strong>{c.backBody}</figcaption></figure></div></div></div>
        <div className={styles.benefitRail}>{c.benefits.map(([title, body]) => <div key={title} className={styles.benefit}><strong>{title}</strong><p>{body}</p></div>)}</div>
      </PageFrame>

      <PageFrame styles={styles} locale={locale} page={5} section={c.installKicker}>
        <span className={styles.sectionKicker}>{c.installLabel}</span><h1 className={styles.pageTitle}>{c.installTitle}</h1><p className={styles.pageIntro}>{c.installBody}</p>
        <div className={styles.processGrid}><div className={styles.steps}>{c.steps.map(([title, body]) => <div key={title} className={styles.step}><strong>{title}</strong><p>{body}</p></div>)}</div><figure className={styles.processFigure}><img src={printImage("/assets/fittings/products/s68/product.png")} alt={c.line} /><figcaption>{c.installCaption}</figcaption></figure></div><div className={styles.notice}>{c.installNotice}</div>
      </PageFrame>

      <PageFrame styles={styles} locale={locale} page={6} section={c.selectionKicker}>
        <span className={styles.sectionKicker}>{c.selectionLabel}</span><h1 className={styles.pageTitle}>{c.selectionTitle}</h1><p className={styles.pageIntro}>{c.selectionBody}</p>
        <div className={styles.selectionGrid}><figure className={styles.selectionFigure}><img src={printImage("/assets/tubings.png", 828, 84)} alt={c.selectionFigure} /><span>{c.selectionFigure}</span></figure><div className={styles.selectionList}>{c.selectionItems.map(([title, body], index) => <div key={title} className={styles.selectionItem}><b>{String(index + 1).padStart(2, "0")}</b><div><strong>{title}</strong><p>{body}</p></div></div>)}</div></div><div className={styles.materialBand}>{c.materials.map(([title, body]) => <div key={title}><strong>{title}</strong><span>{body}</span></div>)}</div>
      </PageFrame>

      <PageFrame styles={styles} locale={locale} page={7} section={c.pressureKicker}>
        <span className={styles.sectionKicker}>{c.pressureLabel}</span><h1 className={styles.pageTitle}>{c.pressureTitle}</h1><p className={styles.pageIntro}>{c.pressureBody}</p>
        <div className={styles.pressureLayout}><PressureTable styles={styles} table={PRESSURE_TABLES.imperial} firstLabel={c.tube} /><PressureTable styles={styles} table={PRESSURE_TABLES.metric} firstLabel={c.tube} /></div>
        <div className={styles.pressureNotes}>{c.pressureNotes.map(([title, body]) => <div key={title} className={styles.pressureNote}><strong>{title}</strong><p>{body}</p></div>)}</div>
      </PageFrame>

      <PageFrame styles={styles} locale={locale} page={8} section={c.threadKicker}>
        <span className={styles.sectionKicker}>{c.threadLabel}</span><h1 className={styles.pageTitle}>{c.threadPressureTitle}</h1><p className={styles.pageIntro}>{c.threadPressureBody}</p>
        <div className={styles.pressureLayout}><PressureTable styles={styles} table={PRESSURE_TABLES.npt} firstLabel={c.threadEnds} /></div>
        <h2 className={styles.pageTitle} style={{ fontSize: "17pt", marginTop: "10mm" }}>{c.safetyTitle}</h2>
        <div className={styles.pressureNotes}>{c.safetyItems.map(([title, body]) => <div key={title} className={styles.pressureNote}><strong>{title}</strong><p>{body}</p></div>)}</div>
        <div className={styles.notice}>{c.disclaimer}</div>
      </PageFrame>

      {FITTING_PRODUCTS.map((product, index) => <div key={product.code} id={product.slug}><ProductPage styles={styles} locale={locale} product={product} index={index} /></div>)}

      <section className={`${styles.page} ${styles.backCover}`} data-catalog-page="34">
        <div className={styles.backTop}><a className={styles.brandLink} href={WEBSITE_URL} aria-label="Skid Power"><img src={printImage("/assets/logo.png", 384, 86)} alt="Skid Power" /></a><span>Instrumentation, Fittings &amp; Valves</span></div>
        <div className={styles.backPanel}>
          <div className={styles.backHero}>
            <div className={styles.backIntro}>
              <span className={styles.backKicker}>Brazilian Engineering for Global Industry Since 2009</span>
              <h1 className={styles.backTitle}>{c.backTitle}</h1>
              <p className={styles.backLead}>{c.backLead}</p>
            </div>
            <figure className={styles.backFacade}>
              <img src={printImage("/assets/fachada_skid.png", 1080, 88)} alt="Skid Power em Jundiaí, São Paulo" />
              <figcaption><span>{c.factory}</span><strong>Jundiaí · São Paulo · Brazil</strong></figcaption>
            </figure>
          </div>
          <div className={styles.backPortal}>
            <div><span>{c.websiteLabel}</span><a href={WEBSITE_URL}>www.skidpower.com</a></div>
            <div><span>{c.salesLabel}</span><a href="mailto:vendas@skidpower.com">vendas@skidpower.com</a></div>
          </div>
          <div className={styles.addressList}>
            <div className={styles.address}><span>{c.headOffice}</span><strong>R. Casemiro Martho, 157</strong><small>Vila Maria Luiza · Jundiaí, SP · Brazil</small></div>
            <div className={styles.address}><span>{c.factory}</span><strong>Av. Pref. Luis Latorre, 4001</strong><small>Retiro · Jundiaí, SP · Brazil</small></div>
            <div className={styles.address}><span>{c.distribution}</span><strong>66 Elmwood Av.</strong><small>Edison · New Jersey · USA</small></div>
          </div>
          <div className={styles.backAccreditation}><div><span>{c.qualityEyebrow}</span><strong>{c.qualityTitle}</strong></div><p>{c.qualityBody}</p></div>
        </div>
      </section>
    </>
  );
}
