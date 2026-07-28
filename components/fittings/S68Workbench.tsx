"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  FileText,
  Gauge,
  Minus,
  Plus,
  Ruler,
  Wrench,
} from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import ComparisonSlider from "@/components/fittings/ComparisonSlider";
import DoubleFerrulePanel from "@/components/fittings/DoubleFerrulePanel";
import InlineQuoteQuantity from "@/components/quote/InlineQuoteQuantity";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import {
  PRESSURE_TABLES,
  RELATED_PRODUCT_CODES,
  S68_VARIANTS,
  formatS68Variant,
  getProductByCode,
  type S68Variant,
  type ThreadStandard,
  type VariantSystem,
} from "@/lib/fittings-catalog";
import {
  DEFAULT_FITTING_MATERIAL,
  FITTING_MATERIALS,
  getFittingMaterialLabel,
  type FittingMaterial,
} from "@/lib/fittings-materials";

type PanelId = "overview" | "dimensions" | "ferrule" | "pressure";
const PANEL_ORDER: PanelId[] = ["overview", "dimensions", "ferrule", "pressure"];
const OVERVIEW_RELATED_CODES = [...RELATED_PRODUCT_CODES, "S64", "S67"];

const copy = {
  pt: {
    back: "Todas as conexões",
    eyebrow: "Conexão dupla anilha",
    title: "S68",
    technical: "União Macho",
    summary: "Conecta tubo de instrumentação a uma rosca macho com montagem compacta e dupla anilha.",
    configure: "Configure para cotar",
    configureBody: "Selecione medidas e quantidade para adicionar esta peça à cotação.",
    attributes: [
      { title: "Montagem dupla anilha", detail: "Vedação frontal e suporte traseiro em uma montagem controlada." },
      { title: "Roscas NPT ou BSP", detail: "Selecione o padrão compatível com a aplicação." },
      { title: "Métrico ou polegada", detail: "Variantes preservadas conforme o catálogo técnico." },
    ],
    tabs: { overview: "Visão geral", dimensions: "Dimensões", ferrule: "Dupla anilha", pressure: "Pressão" },
    system: "Sistema de medida",
    metric: "Milímetro",
    imperial: "Polegada",
    threadStandard: "Padrão de rosca",
    tube: "Tubo OD",
    thread: "Rosca",
    material: "Material",
    quantity: "Quantidade",
    resolved: "Código configurado",
    add: "Adicionar à cotação",
    added: "Adicionado à lista",
    viewQuote: "Abrir lista",
    product: "Produto",
    drawing: "Desenho técnico",
    compare: "Arraste para comparar produto e desenho técnico",
    dimensionsTitle: "Cotas preservadas do catálogo",
    dimensionsBody: "Selecione uma linha para manter o código e as dimensões vinculados à cotação.",
    dimensionUnit: "Unidades conforme a tabela do catálogo",
    addLine: "Adicionar linha",
    selected: "Selecionada",
    ferruleTitle: "Dupla anilha. Vedação e suporte coordenados.",
    ferruleBody: "A anilha dianteira realiza a vedação; a traseira transmite o aperto e ajuda a sustentar o tubo sob vibração.",
    ferruleSection: "Sistema de vedação",
    frontFerrule: "Anilha frontal",
    frontFerruleBody: "Atua na vedação entre o tubo e o corpo da conexão.",
    backFerrule: "Anilha traseira",
    backFerruleBody: "Transmite o aperto e ajuda a oferecer suporte mecânico ao tubo.",
    benefitsTitle: "Vantagens da dupla anilha",
    sealingTag: "Vedação superior",
    ferruleBenefits: [
      { title: "Vedação superior", detail: "A anilha frontal se conforma ao tubo e ao corpo para estabelecer a vedação." },
      { title: "Resistência à vibração", detail: "A anilha traseira ajuda a sustentar o tubo e distribuir o esforço de aperto." },
      { title: "Montagem controlada", detail: "Cada componente exerce uma função distinta durante o aperto da conexão." },
    ],
    assemblyTitle: "Sequência de montagem",
    video: "Dupla anilha em movimento",
    videoBody: "Veja a atuação coordenada dos componentes durante a montagem da conexão.",
    videoSoon: "Anatomia da conexão",
    steps: [
      "Insira o tubo até o batente do corpo.",
      "Aperte a porca manualmente.",
      "Marque a posição inicial da porca.",
      "Conclua o aperto conforme a instrução técnica aplicável.",
    ],
    pressureTitle: "Pressões de trabalho publicadas",
    pressureEyebrow: "Dados publicados no catálogo",
    pressureBody: "Valores transcritos do catálogo atual. A seleção final depende da combinação de tubo, parede, rosca, temperatura e aplicação.",
    pressureNoteLabel: "Nota de aplicação",
    pressureNote: "As tabelas de tubing aplicam-se às combinações publicadas de tubo de aço inoxidável sem costura ASTM A269/A213. A pressão de trabalho do conjunto é limitada pelo componente de menor capacidade; no tubo, o limite varia com OD, espessura de parede, material, temperatura e condição de serviço.",
    pressureTables: {
      imperial: "Tubos de aço inoxidável ASTM A-269 / A-213 tipos 304 ou 316",
      metric: "Tubos métricos de aço inoxidável",
      npt: "Pressão máxima das conexões roscadas NPT",
    },
    tubeOd: "Tubo OD",
    wall: "Espessura de parede",
    threadSize: "Rosca",
    threadEnds: "Extremidades macho e fêmea",
    related: "Peças relacionadas",
    coming: "Detalhamento em breve",
    allFittings: "Ver todas as conexões",
    allFittingsMeta: "Voltar ao catálogo",
  },
  en: {
    back: "All fittings",
    eyebrow: "Double ferrule fitting",
    title: "S68",
    technical: "Male Union",
    summary: "Connects instrumentation tubing to a male thread with a compact double ferrule assembly.",
    configure: "Configure to quote",
    configureBody: "Select dimensions and quantity to add this part to the quote.",
    attributes: [
      { title: "Double ferrule assembly", detail: "Front sealing and rear support in a controlled assembly." },
      { title: "NPT or BSP threads", detail: "Select the standard that matches the application." },
      { title: "Metric or imperial", detail: "Variants preserved from the technical catalog." },
    ],
    tabs: { overview: "Overview", dimensions: "Dimensions", ferrule: "Double Ferrule", pressure: "Pressure" },
    system: "Measurement system",
    metric: "Millimeter",
    imperial: "Imperial",
    threadStandard: "Thread standard",
    tube: "Tube OD",
    thread: "Thread",
    material: "Material",
    quantity: "Quantity",
    resolved: "Configured code",
    add: "Add to quote",
    added: "Added to list",
    viewQuote: "Open list",
    product: "Product",
    drawing: "Technical drawing",
    compare: "Drag to compare product and technical drawing",
    dimensionsTitle: "Catalog dimensions preserved",
    dimensionsBody: "Select a row to keep the code and dimensions linked to the quote.",
    dimensionUnit: "Units as indicated in the catalog table",
    addLine: "Add row",
    selected: "Selected",
    ferruleTitle: "Double ferrule. Coordinated sealing and support.",
    ferruleBody: "The front ferrule seals; the back ferrule transfers tightening force and helps support the tube under vibration.",
    ferruleSection: "Sealing system",
    frontFerrule: "Front ferrule",
    frontFerruleBody: "Acts on the seal between the tube and the fitting body.",
    backFerrule: "Back ferrule",
    backFerruleBody: "Transfers tightening force and helps provide mechanical support to the tube.",
    benefitsTitle: "Double ferrule advantages",
    sealingTag: "Superior sealing",
    ferruleBenefits: [
      { title: "Superior sealing", detail: "The front ferrule conforms to the tube and body to establish the seal." },
      { title: "Vibration resistance", detail: "The back ferrule helps support the tube and distribute tightening force." },
      { title: "Controlled assembly", detail: "Each component performs a distinct function as the fitting is tightened." },
    ],
    assemblyTitle: "Assembly sequence",
    video: "Double ferrule in motion",
    videoBody: "See how the components work together during fitting assembly.",
    videoSoon: "Fitting anatomy",
    steps: [
      "Insert the tube until it rests against the body shoulder.",
      "Tighten the nut finger-tight.",
      "Mark the nut's starting position.",
      "Complete tightening according to the applicable technical instruction.",
    ],
    pressureTitle: "Published working pressures",
    pressureEyebrow: "Catalog-published data",
    pressureBody: "Values transcribed from the current catalog. Final selection depends on tube, wall, thread, temperature and application.",
    pressureNoteLabel: "Application note",
    pressureNote: "The tubing tables apply to the published combinations of seamless stainless steel tubing to ASTM A269/A213. System working pressure is limited by the lowest-rated component; for tubing, the limit varies with OD, wall thickness, material, temperature, and service condition.",
    pressureTables: {
      imperial: "ASTM A-269 / A-213 type 304 or 316 stainless steel tubing",
      metric: "Metric stainless steel tubing",
      npt: "Maximum pressure for NPT threaded fittings",
    },
    tubeOd: "Tube OD",
    wall: "Wall thickness",
    threadSize: "Thread",
    threadEnds: "Male and female ends",
    related: "Related parts",
    coming: "Details coming soon",
    allFittings: "View all fittings",
    allFittingsMeta: "Back to catalog",
  },
  es: {
    back: "Todas las conexiones",
    eyebrow: "Conexión doble férula",
    title: "S68",
    technical: "Unión Macho",
    summary: "Conecta tubo de instrumentación a una rosca macho con montaje compacto de doble férula.",
    configure: "Configure para cotizar",
    configureBody: "Seleccione medidas y cantidad para agregar esta pieza a la cotización.",
    attributes: [
      { title: "Montaje de doble férula", detail: "Sellado frontal y soporte trasero en un montaje controlado." },
      { title: "Roscas NPT o BSP", detail: "Seleccione el estándar compatible con la aplicación." },
      { title: "Métrico o pulgada", detail: "Variantes preservadas según el catálogo técnico." },
    ],
    tabs: { overview: "Resumen", dimensions: "Dimensiones", ferrule: "Doble Férula", pressure: "Presión" },
    system: "Sistema de medida",
    metric: "Milímetro",
    imperial: "Pulgada",
    threadStandard: "Estándar de rosca",
    tube: "Tubo OD",
    thread: "Rosca",
    material: "Material",
    quantity: "Cantidad",
    resolved: "Código configurado",
    add: "Agregar a cotización",
    added: "Agregado a la lista",
    viewQuote: "Abrir lista",
    product: "Producto",
    drawing: "Dibujo técnico",
    compare: "Arrastre para comparar producto y dibujo técnico",
    dimensionsTitle: "Cotas preservadas del catálogo",
    dimensionsBody: "Seleccione una fila para mantener el código y las dimensiones vinculados a la cotización.",
    dimensionUnit: "Unidades según la tabla del catálogo",
    addLine: "Agregar fila",
    selected: "Seleccionada",
    ferruleTitle: "Doble férula. Sellado y soporte coordinados.",
    ferruleBody: "La férula frontal sella; la trasera transmite el apriete y ayuda a sostener el tubo bajo vibración.",
    ferruleSection: "Sistema de sellado",
    frontFerrule: "Férula frontal",
    frontFerruleBody: "Actúa en el sellado entre el tubo y el cuerpo de la conexión.",
    backFerrule: "Férula trasera",
    backFerruleBody: "Transmite el apriete y ayuda a proporcionar soporte mecánico al tubo.",
    benefitsTitle: "Ventajas de la doble férula",
    sealingTag: "Sellado superior",
    ferruleBenefits: [
      { title: "Sellado superior", detail: "La férula frontal se adapta al tubo y al cuerpo para establecer el sellado." },
      { title: "Resistencia a la vibración", detail: "La férula trasera ayuda a sostener el tubo y distribuir el esfuerzo de apriete." },
      { title: "Montaje controlado", detail: "Cada componente cumple una función distinta durante el apriete de la conexión." },
    ],
    assemblyTitle: "Secuencia de montaje",
    video: "Doble férula en movimiento",
    videoBody: "Vea la actuación coordinada de los componentes durante el montaje de la conexión.",
    videoSoon: "Anatomía de la conexión",
    steps: [
      "Inserte el tubo hasta el tope del cuerpo.",
      "Apriete la tuerca manualmente.",
      "Marque la posición inicial de la tuerca.",
      "Complete el apriete según la instrucción técnica aplicable.",
    ],
    pressureTitle: "Presiones de trabajo publicadas",
    pressureEyebrow: "Datos publicados en el catálogo",
    pressureBody: "Valores transcritos del catálogo actual. La selección final depende del tubo, pared, rosca, temperatura y aplicación.",
    pressureNoteLabel: "Nota de aplicación",
    pressureNote: "Las tablas de tubing se aplican a las combinaciones publicadas de tubo de acero inoxidable sin costura ASTM A269/A213. La presión de trabajo del conjunto queda limitada por el componente de menor capacidad; en el tubo, el límite varía según OD, espesor de pared, material, temperatura y condición de servicio.",
    pressureTables: {
      imperial: "Tubos de acero inoxidable ASTM A-269 / A-213 tipos 304 o 316",
      metric: "Tubos métricos de acero inoxidable",
      npt: "Presión máxima de conexiones roscadas NPT",
    },
    tubeOd: "Tubo OD",
    wall: "Espesor de pared",
    threadSize: "Rosca",
    threadEnds: "Extremos macho y hembra",
    related: "Piezas relacionadas",
    coming: "Detalles próximamente",
    allFittings: "Ver todas las conexiones",
    allFittingsMeta: "Volver al catálogo",
  },
} as const;

const panelIcon = {
  overview: Wrench,
  dimensions: Ruler,
  ferrule: FileText,
  pressure: Gauge,
};

export default function S68Workbench() {
  const { locale } = useLocale();
  const c = copy[locale];
  const { addItem, decrementItem, getItemQuantity } = useQuote();
  const [activePanel, setActivePanel] = useState<PanelId>("overview");
  const [system, setSystem] = useState<VariantSystem>("imperial");
  const [threadStandard, setThreadStandard] = useState<ThreadStandard>("NPT");
  const [selectedVariantId, setSelectedVariantId] = useState("s68-i-1");
  const [material, setMaterial] = useState<FittingMaterial>(DEFAULT_FITTING_MATERIAL);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const wheelLock = useRef(false);
  const touchStart = useRef<number | null>(null);

  const variants = useMemo(
    () => S68_VARIANTS.filter((variant) => variant.system === system),
    [system],
  );
  const selectedVariant =
    variants.find((variant) => variant.variantId === selectedVariantId) ?? variants[0];
  const tubeOptions = [...new Set(variants.map((variant) => variant.tubeOD))];
  const threadOptions = variants
    .filter((variant) => variant.tubeOD === selectedVariant.tubeOD)
    .map((variant) => variant.threadSize);

  const changeSystem = (next: VariantSystem) => {
    setSystem(next);
    setSelectedVariantId(S68_VARIANTS.find((variant) => variant.system === next)!.variantId);
  };

  const selectTube = (tubeOD: string) => {
    const next = variants.find((variant) => variant.tubeOD === tubeOD);
    if (next) setSelectedVariantId(next.variantId);
  };

  const selectThread = (threadSize: string) => {
    const next = variants.find(
      (variant) => variant.tubeOD === selectedVariant.tubeOD && variant.threadSize === threadSize,
    );
    if (next) setSelectedVariantId(next.variantId);
  };

  const addVariant = (variant: S68Variant = selectedVariant, itemQuantity = quantity) => {
    const result = addItem({
      productCode: "S68",
      variantId: variant.variantId,
      threadStandard,
      material,
      quantity: itemQuantity,
    });
    if (result.ok) {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1800);
    }
    return result.ok;
  };

  const movePanel = useCallback(
    (direction: 1 | -1) => {
      const index = PANEL_ORDER.indexOf(activePanel);
      const next = Math.min(Math.max(index + direction, 0), PANEL_ORDER.length - 1);
      if (next !== index) setActivePanel(PANEL_ORDER[next]);
    },
    [activePanel],
  );

  const onWheel = (event: React.WheelEvent) => {
    const target = event.target as HTMLElement;
    if (target.closest("[data-wheel-lock], input, select, button, a")) return;
    const panelScroll = target.closest<HTMLElement>("[data-panel-scroll]");
    if (panelScroll && panelScroll.scrollHeight > panelScroll.clientHeight + 2) return;
    if (wheelLock.current || Math.abs(event.deltaY) < 18) return;
    wheelLock.current = true;
    movePanel(event.deltaY > 0 ? 1 : -1);
    window.setTimeout(() => (wheelLock.current = false), 450);
  };

  return (
    <SiteShell>
      <div
        className="flex h-full min-h-0 flex-col px-5 pb-3 pt-3 sm:px-9 sm:pb-4 sm:pt-4 lg:px-12 lg:pb-3 lg:pt-3"
        onWheel={onWheel}
        onTouchStart={(event) => {
          const target = event.target as HTMLElement;
          const panelScroll = target.closest<HTMLElement>("[data-panel-scroll]");
          if (
            target.closest("[data-wheel-lock], input, select, button, a") ||
            (panelScroll && panelScroll.scrollHeight > panelScroll.clientHeight + 2)
          ) {
            touchStart.current = null;
            return;
          }
          touchStart.current = event.touches[0]?.clientY ?? null;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const delta = touchStart.current - (event.changedTouches[0]?.clientY ?? touchStart.current);
          if (Math.abs(delta) > 56) movePanel(delta > 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        <div className="s68-context-row shrink-0">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/fittings"
              className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-faint hover:text-gold-deep"
            >
              <span aria-hidden>←</span> {c.back}
            </Link>
            <span className="h-px w-7 shrink-0 bg-gold" aria-hidden />
            <span className="truncate text-[9px] font-bold uppercase tracking-[0.12em] text-gold-deep sm:text-[10px]">
              {c.eyebrow}
            </span>
          </div>

          <div className="s68-tabs mt-2 grid min-w-0 grid-cols-4 border-b border-line lg:mt-0" data-wheel-lock>
            {PANEL_ORDER.map((panel) => {
              const Icon = panelIcon[panel];
              const active = activePanel === panel;
              return (
                <button
                  key={panel}
                  type="button"
                  onClick={() => setActivePanel(panel)}
                  className={`relative flex h-8 min-w-0 items-center justify-center gap-1 px-1 text-[10px] font-semibold sm:gap-2 sm:px-3 sm:text-xs ${
                    active ? "text-ink" : "text-ink-faint hover:text-ink"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                  {c.tabs[panel]}
                  {active && <motion.span layoutId="s68-tab" className="absolute inset-x-1 -bottom-px h-0.5 bg-gold" />}
                </button>
              );
            })}
          </div>
        </div>

        {activePanel !== "overview" && <header className="s68-page-heading mt-2 shrink-0">
          <div className="flex min-w-0 flex-wrap items-end gap-x-4 gap-y-1">
            <h1 className="text-[62px] font-extrabold leading-[0.82] tracking-[-0.035em] text-ink sm:text-[72px] lg:text-[88px] 2xl:text-[96px]">
              {c.title}
            </h1>
            <p className="pb-1 text-lg font-bold leading-none text-ink sm:text-xl lg:pb-1.5 lg:text-[22px]">{c.technical}</p>
          </div>
        </header>}

        <div className="relative mt-2 min-h-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePanel}
              initial={{ opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              {activePanel === "overview" && (
                <OverviewPanel
                  c={c}
                  locale={locale}
                  system={system}
                  changeSystem={changeSystem}
                  threadStandard={threadStandard}
                  setThreadStandard={setThreadStandard}
                  selectedVariant={selectedVariant}
                  tubeOptions={tubeOptions}
                  threadOptions={threadOptions}
                  selectTube={selectTube}
                  selectThread={selectThread}
                  material={material}
                  setMaterial={setMaterial}
                  quantity={quantity}
                  setQuantity={setQuantity}
                  addVariant={addVariant}
                  justAdded={justAdded}
                />
              )}
              {activePanel === "dimensions" && (
                <DimensionsPanel
                  c={c}
                  system={system}
                  changeSystem={changeSystem}
                  variants={variants}
                  threadStandard={threadStandard}
                  selectedVariant={selectedVariant}
                  setSelectedVariantId={setSelectedVariantId}
                  addVariant={addVariant}
                  getAddedQuantity={(variant) =>
                    getItemQuantity({
                      variantId: variant.variantId,
                      threadStandard,
                      material,
                    })
                  }
                  decrementVariant={(variant) =>
                    decrementItem({
                      variantId: variant.variantId,
                      threadStandard,
                      material,
                    })
                  }
                />
              )}
              {activePanel === "ferrule" && <DoubleFerrulePanel />}
              {activePanel === "pressure" && <PressurePanel c={c} />}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </SiteShell>
  );
}

function Segmented<T extends string>({
  value,
  options,
  onChange,
  minimal = false,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  minimal?: boolean;
}) {
  return (
    <div
      className={minimal
        ? "grid min-w-0 grid-cols-2 border-b border-line"
        : "grid min-w-0 grid-cols-2 rounded-md bg-surface p-1 lg:p-0.5"}
      data-wheel-lock
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={minimal
            ? `relative min-h-9 cursor-pointer px-3 py-2 text-xs font-semibold transition-colors ${
              value === option.value
                ? "text-ink after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:bg-gold"
                : "text-ink-faint hover:bg-surface/70 hover:text-ink"
            }`
            : `cursor-pointer rounded-[4px] px-3 py-1.5 text-xs font-semibold transition-colors sm:py-2 lg:py-0.5 ${
              value === option.value ? "bg-surface-card text-ink shadow-sm" : "text-ink-faint hover:text-ink"
            }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function FieldLabel({ children, compact = false }: { children: React.ReactNode; compact?: boolean }) {
  return (
    <span className={`${compact ? "mb-1.5 lg:mb-0 lg:whitespace-nowrap" : "mb-1.5 lg:mb-0.5"} block text-[9px] font-bold uppercase tracking-[0.13em] text-ink-faint`}>
      {children}
    </span>
  );
}

function OverviewPanel({
  c,
  locale,
  system,
  changeSystem,
  threadStandard,
  setThreadStandard,
  selectedVariant,
  tubeOptions,
  threadOptions,
  selectTube,
  selectThread,
  material,
  setMaterial,
  quantity,
  setQuantity,
  addVariant,
  justAdded,
}: {
  c: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
  locale: "pt" | "en" | "es";
  system: VariantSystem;
  changeSystem: (value: VariantSystem) => void;
  threadStandard: ThreadStandard;
  setThreadStandard: (value: ThreadStandard) => void;
  selectedVariant: S68Variant;
  tubeOptions: string[];
  threadOptions: string[];
  selectTube: (value: string) => void;
  selectThread: (value: string) => void;
  material: FittingMaterial;
  setMaterial: (value: FittingMaterial) => void;
  quantity: number;
  setQuantity: (value: number) => void;
  addVariant: (variant?: S68Variant) => void;
  justAdded: boolean;
}) {
  return (
    <div
      className="s68-product-layout soft-scroll h-full min-h-0 min-w-0 overflow-x-hidden overflow-y-auto lg:overflow-hidden"
      data-overview-workbench
      data-panel-scroll
    >
      <header className="s68-product-identity flex min-w-0 items-end gap-x-3 pt-2 lg:pt-1">
        <h1 className="shrink-0 text-[62px] font-extrabold leading-[0.82] tracking-[-0.035em] text-ink sm:text-[72px] lg:text-[80px] 2xl:text-[88px]">{c.title}</h1>
        <p className="min-w-0 pb-1 text-lg font-bold leading-[1.05] text-ink sm:text-xl lg:pb-1.5 lg:text-[19px]">{c.technical}</p>
      </header>
      <section className="s68-product-stage min-h-[330px] min-w-0 lg:min-h-0">
        <ComparisonSlider productLabel={c.product} technicalLabel={c.drawing} ariaLabel={c.compare} scale={1.3} />
      </section>

      <section className="s68-quote-panel flex min-w-0 flex-col" data-config-panel>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold text-ink lg:text-xl">{c.configure}</h2>
            <p className="mt-2 text-[10px] leading-relaxed text-ink-soft lg:whitespace-nowrap lg:text-[11px]">{c.configureBody}</p>
          </div>
          <FileText className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.6} />
        </div>

        <div className="s68-config-grid mt-5 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-[0.78fr_0.78fr_1.44fr]">
          <div className="col-span-2 sm:col-span-3">
            <FieldLabel>{c.system}</FieldLabel>
            <Segmented
              value={system}
              options={[{ value: "metric", label: c.metric }, { value: "imperial", label: c.imperial }]}
              onChange={changeSystem}
              minimal
            />
          </div>
          <div className="col-span-2 sm:col-span-3">
            <FieldLabel>{c.threadStandard}</FieldLabel>
            <Segmented
              value={threadStandard}
              options={[{ value: "NPT", label: "NPT" }, { value: "BSP", label: "BSP" }]}
              onChange={setThreadStandard}
              minimal
            />
          </div>
          <label>
            <FieldLabel>{c.tube}</FieldLabel>
            <select
              value={selectedVariant.tubeOD}
              onChange={(event) => selectTube(event.target.value)}
              className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-sm font-semibold text-ink outline-none transition-colors hover:bg-surface/70 focus:border-gold focus:bg-gold-wash"
            >
              {tubeOptions.map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label>
            <FieldLabel>{c.thread}</FieldLabel>
            <select
              value={selectedVariant.threadSize}
              onChange={(event) => selectThread(event.target.value)}
              className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-sm font-semibold text-ink outline-none transition-colors hover:bg-surface/70 focus:border-gold focus:bg-gold-wash"
            >
              {threadOptions.map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label className="col-span-2 sm:col-span-1">
            <FieldLabel>{c.material}</FieldLabel>
            <select
              value={material}
              onChange={(event) => setMaterial(event.target.value as FittingMaterial)}
              className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-xs font-semibold text-ink outline-none transition-colors hover:bg-surface/70 focus:border-gold focus:bg-gold-wash"
            >
              {FITTING_MATERIALS.map((value) => (
                <option key={value} value={value}>{getFittingMaterialLabel(value, locale)}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="s68-config-result mt-5 border-t border-line pt-4">
          <div className="s68-config-result-row grid min-w-0 grid-cols-[minmax(0,1fr)_108px] items-end gap-5">
            <div className="min-w-0">
              <FieldLabel>{c.resolved}</FieldLabel>
              <strong className="flex h-10 min-w-0 items-center whitespace-nowrap font-mono text-[15px] font-extrabold leading-snug text-ink 2xl:text-base">
                {formatS68Variant(selectedVariant, threadStandard)}
              </strong>
            </div>
            <div>
              <FieldLabel>{c.quantity}</FieldLabel>
              <div className="flex h-10 items-center border border-line" data-wheel-lock>
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="grid h-full w-7 place-items-center text-ink-faint hover:text-ink" aria-label="Diminuir quantidade"><Minus className="h-3.5 w-3.5" /></button>
                <input
                  value={quantity}
                  onChange={(event) => setQuantity(Math.min(9999, Math.max(1, Number(event.target.value) || 1)))}
                  inputMode="numeric"
                  aria-label={c.quantity}
                  className="h-full min-w-0 flex-1 border-x border-line text-center font-mono text-xs font-bold outline-none"
                />
                <button type="button" onClick={() => setQuantity(Math.min(9999, quantity + 1))} className="grid h-full w-7 place-items-center text-ink-faint hover:text-ink" aria-label="Aumentar quantidade"><Plus className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => addVariant()}
            className={`s68-config-submit mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-md text-sm font-bold text-white transition-colors ${justAdded ? "bg-success" : "bg-strong hover:bg-gold"}`}
          >
            {justAdded ? <Check className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
            {justAdded ? c.added : c.add}
          </button>
        </div>
      </section>

      <RelatedGrid
        locale={locale}
        title={c.related}
        coming={c.coming}
        allFittings={c.allFittings}
        allFittingsMeta={c.allFittingsMeta}
      />
    </div>
  );
}

function DimensionsPanel({
  c,
  system,
  changeSystem,
  variants,
  threadStandard,
  selectedVariant,
  setSelectedVariantId,
  addVariant,
  getAddedQuantity,
  decrementVariant,
}: {
  c: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
  system: VariantSystem;
  changeSystem: (value: VariantSystem) => void;
  variants: S68Variant[];
  threadStandard: ThreadStandard;
  selectedVariant: S68Variant;
  setSelectedVariantId: (id: string) => void;
  addVariant: (variant: S68Variant, quantity?: number) => boolean;
  getAddedQuantity: (variant: S68Variant) => number;
  decrementVariant: (variant: S68Variant) => void;
}) {
  const columns = system === "metric" ? ["D", "W", "N", "L", "I"] : ["D", "E", "F", "L", "C"];

  const addRow = (variant: S68Variant) => {
    addVariant(variant, 1);
  };
  return (
    <div className="grid h-full min-h-0 gap-3 lg:grid-cols-[minmax(250px,0.62fr)_minmax(0,1.38fr)]">
      <section className="hidden min-h-0 flex-col border border-line bg-surface-card p-3 lg:flex">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-ink">{c.dimensionsTitle}</h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">{c.dimensionsBody}</p>
          </div>
        </div>
        <div className="relative mt-2 min-h-0 flex-1 bg-surface-card">
          <Image
            src="/assets/fittings/s68-draw.png"
            alt={c.drawing}
            fill
            sizes="32vw"
            className="object-contain"
          />
        </div>
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-faint">{c.dimensionUnit}</p>
      </section>

      <section className="flex min-h-0 flex-col border border-line bg-surface-card p-3 sm:p-4">
        <div className="mb-3 flex shrink-0 items-center justify-between gap-4">
          <div className="max-w-[280px] flex-1">
            <Segmented
              value={system}
              options={[{ value: "metric", label: c.metric }, { value: "imperial", label: c.imperial }]}
              onChange={changeSystem}
            />
          </div>
          <span className="hidden font-mono text-[10px] text-ink-faint sm:block">{variants.length} SKUs</span>
        </div>
        <div className="soft-scroll min-h-0 flex-1 overflow-auto" data-wheel-lock>
          <table className="w-full min-w-[650px] border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 bg-strong text-white">
              <tr>
                <th className="px-3 py-2.5 font-semibold">SKU</th>
                <th className="px-3 py-2.5 font-semibold">{c.tubeOd}</th>
                <th className="px-3 py-2.5 font-semibold">{c.threadSize}</th>
                {columns.map((column) => <th key={column} className="px-3 py-2.5 font-mono font-semibold text-gold-bright">{column}</th>)}
                <th className="sticky right-0 w-24 bg-strong px-2 py-2.5"><span className="sr-only">{c.addLine}</span></th>
              </tr>
            </thead>
            <tbody>
              {variants.map((variant) => {
                const active = variant.variantId === selectedVariant.variantId;
                const addedQuantity = getAddedQuantity(variant);
                return (
                  <tr
                    key={variant.variantId}
                    onClick={() => setSelectedVariantId(variant.variantId)}
                    className={`cursor-pointer border-b border-line ${active ? "bg-gold/10" : "hover:bg-surface"}`}
                  >
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono font-bold text-ink">{formatS68Variant(variant, threadStandard)}</td>
                    <td className="px-3 py-2.5">{variant.tubeOD}</td>
                    <td className="px-3 py-2.5">{variant.threadSize}</td>
                    {columns.map((column) => <td key={column} className="px-3 py-2.5 font-mono text-ink-soft">{variant.dimensions[column]}</td>)}
                    <td className={`sticky right-0 px-2 py-1.5 ${active ? "bg-gold-wash" : "bg-surface-card"}`}>
                      <InlineQuoteQuantity
                        quantity={addedQuantity}
                        itemLabel={formatS68Variant(variant, threadStandard)}
                        onIncrement={() => addRow(variant)}
                        onDecrement={() => decrementVariant(variant)}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function PressurePanel({ c }: { c: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"] }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 border border-ink bg-strong px-4 py-3 text-white">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-8">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-gold-bright">{c.pressureEyebrow}</span>
            <h2 className="mt-1 text-xl font-bold text-white">{c.pressureTitle}</h2>
          </div>
          <p className="mt-2 max-w-3xl text-[11px] leading-relaxed text-white/68 lg:mt-0 lg:text-right">{c.pressureBody}</p>
        </div>
        <div className="mt-2.5 flex flex-col gap-1.5 border-t border-white/15 pt-2.5 sm:flex-row sm:gap-2.5">
          <span className="shrink-0 text-[9px] font-bold uppercase tracking-[0.1em] text-gold-bright">{c.pressureNoteLabel}</span>
          <p className="max-w-[120ch] text-[10px] leading-relaxed text-white/76">{c.pressureNote}</p>
        </div>
      </div>
      <div className="soft-scroll mt-2 grid min-h-0 flex-1 gap-3 overflow-y-auto lg:grid-cols-[1fr_1fr_0.72fr] lg:overflow-hidden" data-wheel-lock>
        <PressureTable table={PRESSURE_TABLES.imperial} title={c.pressureTables.imperial} firstColumn={c.tubeOd} secondLabel={c.wall} />
        <PressureTable table={PRESSURE_TABLES.metric} title={c.pressureTables.metric} firstColumn={c.tubeOd} secondLabel={c.wall} />
        <PressureTable table={PRESSURE_TABLES.npt} title={c.pressureTables.npt} firstColumn={c.threadSize} secondLabel={c.threadEnds} />
      </div>
    </div>
  );
}

function PressureTable({
  table,
  title,
  firstColumn,
  secondLabel,
}: {
  table: { readonly title: string; readonly unit: string; readonly columns: readonly string[]; readonly rows: readonly (readonly string[])[] };
  title: string;
  firstColumn: string;
  secondLabel?: string;
}) {
  return (
    <section className="flex min-h-[250px] flex-col overflow-hidden border border-line border-t-2 border-t-gold bg-surface-card">
      <div className="shrink-0 border-b border-line bg-surface/40 px-3 py-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[13px] font-bold leading-snug text-ink">{title}</h3>
          <span className="shrink-0 rounded-[4px] bg-strong px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-gold-bright">
            {table.unit}
          </span>
        </div>
        {secondLabel && <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-ink-faint">{secondLabel}</p>}
      </div>
      <div className="soft-scroll min-h-0 flex-1 overflow-auto">
        <table className={`w-full border-collapse text-[10px] ${table.columns.length <= 2 ? "min-w-[260px]" : "min-w-[390px]"}`}>
          <thead className="sticky top-0 z-10 bg-surface">
            <tr>
              <th className="border-r border-line px-2.5 py-2.5 text-left text-[9px] font-bold uppercase tracking-[0.08em] text-ink">{firstColumn}</th>
              {table.columns.map((column) => <th key={column} className="px-2 py-2.5 text-right font-mono text-[9px] font-bold text-ink">{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={row[0]} className={`border-t border-line transition-colors hover:bg-gold-wash ${rowIndex % 2 ? "bg-surface/30" : "bg-surface-card"}`}>
                {row.map((cell, index) => <td key={index} className={`px-2.5 py-3 ${index === 0 ? "border-r border-line text-left font-bold text-ink" : "text-right font-mono font-medium text-ink-soft"}`}>{cell || "—"}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function RelatedGrid({
  locale,
  title,
  coming,
  allFittings,
  allFittingsMeta,
}: {
  locale: "pt" | "en" | "es";
  title: string;
  coming: string;
  allFittings: string;
  allFittingsMeta: string;
}) {
  return (
    <section className="s68-related-section min-h-0 shrink-0">
      <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.13em] text-ink-faint sm:text-[10px]">{title}</div>
      <div className="s68-related-grid no-scrollbar" data-related-grid data-wheel-lock>
        {OVERVIEW_RELATED_CODES.map((code) => {
          const item = getProductByCode(code)!;
          return (
            <Link
              key={code}
              href={`/fittings/${item.slug}`}
              className="s68-related-card group relative min-w-0 overflow-hidden rounded-md border border-line bg-strong transition-colors hover:border-gold"
              data-related-card
            >
              <Image src={item.image} alt="" fill sizes="140px" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/5 to-transparent" />
              <span className="absolute inset-x-2 bottom-2 min-w-0">
                <strong className="block font-mono text-xs font-black text-gold-bright">{item.code}</strong>
                <span className="block truncate text-[9px] font-bold text-white sm:text-[10px]">{item.name[locale]}</span>
                <span className="sr-only">{coming}</span>
              </span>
            </Link>
          );
        })}
        <Link
          href="/fittings"
          className="s68-related-all group flex min-h-0 min-w-0 items-center justify-center gap-2.5 overflow-hidden rounded-md border border-gold/45 bg-gold-wash px-2.5 py-2 text-left transition-colors hover:border-gold"
          data-related-card
        >
          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-strong">
            <Image
              src="/assets/marcadagua.png"
              alt=""
              aria-hidden
              fill
              sizes="48px"
              className="s68-catalog-mark -translate-y-1 scale-90 object-contain object-center p-1 opacity-100 transition-transform duration-300 group-hover:scale-100"
            />
          </span>
          <span className="min-w-0">
            <strong className="block text-[13px] font-extrabold leading-[1.12] text-ink sm:text-sm">{allFittings}</strong>
            <span className="mt-1 block text-[11px] text-ink-faint">{allFittingsMeta}</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
