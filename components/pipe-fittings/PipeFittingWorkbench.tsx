"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  FileDown,
  FileText,
  Gauge,
  Minus,
  Plus,
  Ruler,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import ComparisonSlider from "@/components/fittings/ComparisonSlider";
import InlineQuoteQuantity from "@/components/quote/InlineQuoteQuantity";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import type {
  ThreadStandard,
  VariantSystem,
} from "@/lib/fittings-catalog";
import {
  DEFAULT_FITTING_MATERIAL,
  PIPE_FITTING_MATERIALS,
  getFittingMaterialLabel,
  type FittingMaterial,
} from "@/lib/fittings-materials";
import {
  PIPE_FITTING_PRESSURE_TABLE,
  PIPE_FITTING_PRODUCTS,
  PIPE_THREAD_STANDARDS,
  formatPipeFittingVariant,
  getPipeFittingDimensionTables,
  getPipeFittingVariants,
  type PipeFittingDimensionTable,
  type PipeFittingProduct,
  type PipeFittingVariant,
} from "@/lib/pipe-fittings-catalog";

type PanelId = "overview" | "dimensions" | "pressure" | "specification";
const PANEL_ORDER: PanelId[] = ["overview", "dimensions", "pressure", "specification"];

const copy = {
  pt: {
    back: "Todas as conexões roscadas",
    eyebrow: "Pipe Fitting · Conexão roscada",
    tabs: {
      overview: "Visão geral",
      dimensions: "Dimensões",
      pressure: "Pressão",
      specification: "Especificação",
    },
    configure: "Configure para cotar",
    configureBody: "Selecione medida, padrão de rosca, material e quantidade.",
    system: "Exibição das cotas",
    imperial: "Polegada",
    metric: "Milímetro",
    threadStandard: "Padrão de rosca",
    material: "Material",
    quantity: "Quantidade",
    resolved: "Código configurado",
    add: "Adicionar à cotação",
    added: "Adicionado à lista",
    product: "Produto",
    drawing: "Desenho técnico",
    compare: "Arraste para comparar produto e desenho técnico",
    dimensionsTitle: "Dimensões publicadas",
    dimensionsBody: "A tabela preserva os valores e as unidades da fonte técnica de cada código.",
    dimensionNote: "A rosca nominal continua expressa em polegada. O seletor altera apenas a exibição das cotas físicas entre in e mm.",
    addLine: "Adicionar esta configuração à cotação",
    pressureTitle: "Pressões máximas de trabalho",
    pressureBody: "Valores de referência publicados no catálogo atual de Conexões Roscadas Skid Power, em psi.",
    pressureSize: "Rosca nominal",
    pressureColumns: ["Inox 316L · Macho", "Inox 316L · Fêmea", "Latão · Macho", "Latão · Fêmea"],
    pressureNote: "A pressão admissível do conjunto é sempre limitada pelo componente de menor capacidade, considerando material, temperatura, vedação e condição de serviço.",
    hosePressure: "Para conexões de mangueira e ponta para tubo, a tabela de roscas não define sozinha o limite do conjunto. A mangueira, o tubo e a montagem devem ser verificados para a aplicação.",
    specTitle: "Construção para linhas de instrumentação",
    specBody: "Geometrias compactas para interligação de componentes roscados, organizadas por código e configuração dimensional.",
    sizeRange: "Faixa nominal",
    sizeRangeValue: "1/16 a 2 polegadas",
    standards: "Roscas disponíveis",
    standardsValue: "NPT e BSPT / ISO",
    tubeStem: "Ponta para tubo · sem rosca",
    notApplicable: "Não aplicável à ponta para tubo",
    threadReference: "Referência de rosca",
    threadReferenceValue: "ASME / ANSI B1.20.1, conforme catálogo atual",
    packaging: "Proteção no fornecimento",
    packagingValue: "Roscas externas protegidas para transporte e entrega",
    materials: "Materiais",
    materialsValue: "Inox 316L, latão e materiais especiais sob consulta",
    datasheet: "Abrir ficha técnica original",
    related: "Peças relacionadas",
    all: "Ver todas as conexões roscadas",
    allMeta: "Voltar ao catálogo",
  },
  en: {
    back: "All pipe fittings",
    eyebrow: "Pipe Fitting · Threaded connection",
    tabs: {
      overview: "Overview",
      dimensions: "Dimensions",
      pressure: "Pressure",
      specification: "Specification",
    },
    configure: "Configure to quote",
    configureBody: "Select size, thread standard, material and quantity.",
    system: "Dimension display",
    imperial: "Imperial",
    metric: "Millimeter",
    threadStandard: "Thread standard",
    material: "Material",
    quantity: "Quantity",
    resolved: "Configured code",
    add: "Add to quote",
    added: "Added to list",
    product: "Product",
    drawing: "Technical drawing",
    compare: "Drag to compare product and technical drawing",
    dimensionsTitle: "Published dimensions",
    dimensionsBody: "The table preserves the values and units from each code's technical source.",
    dimensionNote: "Nominal thread remains expressed in inches. The selector only changes physical dimensions between in and mm.",
    addLine: "Add this configuration to quote",
    pressureTitle: "Maximum working pressures",
    pressureBody: "Reference values published in the current Skid Power Pipe Fittings catalog, in psi.",
    pressureSize: "Nominal thread",
    pressureColumns: ["316L SS · Male", "316L SS · Female", "Brass · Male", "Brass · Female"],
    pressureNote: "Assembly pressure is always limited by the lowest-rated component, considering material, temperature, sealing and service conditions.",
    hosePressure: "For hose and tube-stem connections, the thread table alone does not define the assembly limit. Hose, tube and assembly must be checked for the application.",
    specTitle: "Built for instrumentation lines",
    specBody: "Compact geometries for connecting threaded components, organized by code and dimensional configuration.",
    sizeRange: "Nominal range",
    sizeRangeValue: "1/16 to 2 inches",
    standards: "Available threads",
    standardsValue: "NPT and BSPT / ISO",
    tubeStem: "Tube stem · no thread",
    notApplicable: "Not applicable to the tube stem",
    threadReference: "Thread reference",
    threadReferenceValue: "ASME / ANSI B1.20.1, per current catalog",
    packaging: "Supply protection",
    packagingValue: "Exposed threads protected for transport and delivery",
    materials: "Materials",
    materialsValue: "316L stainless steel, brass and special materials on request",
    datasheet: "Open original technical sheet",
    related: "Related parts",
    all: "View all pipe fittings",
    allMeta: "Back to catalog",
  },
  es: {
    back: "Todas las conexiones roscadas",
    eyebrow: "Pipe Fitting · Conexión roscada",
    tabs: {
      overview: "Vista general",
      dimensions: "Dimensiones",
      pressure: "Presión",
      specification: "Especificación",
    },
    configure: "Configure para cotizar",
    configureBody: "Seleccione medida, estándar de rosca, material y cantidad.",
    system: "Visualización de cotas",
    imperial: "Pulgada",
    metric: "Milímetro",
    threadStandard: "Estándar de rosca",
    material: "Material",
    quantity: "Cantidad",
    resolved: "Código configurado",
    add: "Agregar a la cotización",
    added: "Agregado a la lista",
    product: "Producto",
    drawing: "Dibujo técnico",
    compare: "Arrastre para comparar producto y dibujo técnico",
    dimensionsTitle: "Dimensiones publicadas",
    dimensionsBody: "La tabla conserva los valores y unidades de la fuente técnica de cada código.",
    dimensionNote: "La rosca nominal permanece expresada en pulgadas. El selector solo cambia las cotas físicas entre in y mm.",
    addLine: "Agregar esta configuración a la cotización",
    pressureTitle: "Presiones máximas de trabajo",
    pressureBody: "Valores de referencia publicados en el catálogo actual de Pipe Fittings Skid Power, en psi.",
    pressureSize: "Rosca nominal",
    pressureColumns: ["Inox 316L · Macho", "Inox 316L · Hembra", "Latón · Macho", "Latón · Hembra"],
    pressureNote: "La presión admisible del conjunto siempre queda limitada por el componente de menor capacidad, considerando material, temperatura, sellado y servicio.",
    hosePressure: "En conexiones para manguera y punta de tubo, la tabla de roscas no define por sí sola el límite del conjunto. Deben verificarse manguera, tubo y montaje.",
    specTitle: "Construcción para líneas de instrumentación",
    specBody: "Geometrías compactas para interconectar componentes roscados, organizadas por código y configuración dimensional.",
    sizeRange: "Rango nominal",
    sizeRangeValue: "1/16 a 2 pulgadas",
    standards: "Roscas disponibles",
    standardsValue: "NPT y BSPT / ISO",
    tubeStem: "Punta para tubo · sin rosca",
    notApplicable: "No aplicable a la punta para tubo",
    threadReference: "Referencia de rosca",
    threadReferenceValue: "ASME / ANSI B1.20.1, según catálogo actual",
    packaging: "Protección de suministro",
    packagingValue: "Roscas externas protegidas para transporte y entrega",
    materials: "Materiales",
    materialsValue: "Acero inoxidable 316L, latón y materiales especiales bajo consulta",
    datasheet: "Abrir ficha técnica original",
    related: "Piezas relacionadas",
    all: "Ver todas las conexiones roscadas",
    allMeta: "Volver al catálogo",
  },
} as const;

const panelIcon = {
  overview: Settings2,
  dimensions: Ruler,
  pressure: Gauge,
  specification: ShieldCheck,
};

export default function PipeFittingWorkbench({ product }: { product: PipeFittingProduct }) {
  const { locale } = useLocale();
  const c = copy[locale];
  const { addItem, decrementItem, getItemQuantity } = useQuote();
  const tables = getPipeFittingDimensionTables(product.code);
  const systems = Object.keys(tables) as VariantSystem[];
  const allVariants = getPipeFittingVariants(product.code);
  const initialSystem = systems.includes("imperial") ? "imperial" : systems[0];
  const initialVariant = allVariants.find((variant) => variant.system === initialSystem);
  const [activePanel, setActivePanel] = useState<PanelId>("overview");
  const [system, setSystem] = useState<VariantSystem>(initialSystem);
  const [selectedId, setSelectedId] = useState(initialVariant?.variantId ?? "");
  const [threadStandard, setThreadStandard] = useState<ThreadStandard>("NPT");
  const [material, setMaterial] = useState<FittingMaterial>(DEFAULT_FITTING_MATERIAL);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const variants = useMemo(
    () => allVariants.filter((variant) => variant.system === system),
    [allVariants, system],
  );
  const selected = variants.find((variant) => variant.variantId === selectedId) ?? variants[0];

  const changeSystem = (nextSystem: VariantSystem) => {
    const matching = allVariants.find(
      (variant) =>
        variant.system === nextSystem &&
        variant.primarySize === selected?.primarySize &&
        variant.secondarySize === selected?.secondarySize,
    ) ?? allVariants.find((variant) => variant.system === nextSystem);
    setSystem(nextSystem);
    if (matching) setSelectedId(matching.variantId);
  };

  const addVariant = (variant: PipeFittingVariant, amount: number) => addItem({
    productCode: product.code,
    variantId: variant.variantId,
    threadStandard: product.requiresThreadStandard ? threadStandard : undefined,
    material,
    quantity: amount,
  }).ok;

  const addSelected = () => {
    if (!selected || !addVariant(selected, quantity)) return;
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <SiteShell>
      <div className="flex h-full min-h-0 flex-col px-5 pb-3 pt-3 sm:px-9 sm:pb-4 sm:pt-4 lg:px-12 lg:pb-3 lg:pt-3">
        <div className="s68-context-row shrink-0">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/pipe-fittings" className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-faint hover:text-gold-deep">
              <span aria-hidden>←</span> {c.back}
            </Link>
            <span className="h-px w-7 shrink-0 bg-gold" aria-hidden />
            <span className="truncate text-[9px] font-bold uppercase tracking-[0.12em] text-gold-deep sm:text-[10px]">{c.eyebrow}</span>
          </div>
          <div className="mt-2 grid min-w-0 grid-cols-4 border-b border-line lg:mt-0" data-wheel-lock>
            {PANEL_ORDER.map((panel) => {
              const Icon = panelIcon[panel];
              const active = activePanel === panel;
              return (
                <button
                  key={panel}
                  type="button"
                  onClick={() => setActivePanel(panel)}
                  className={`relative flex h-8 min-w-0 items-center justify-center gap-1 px-1 text-[10px] font-semibold sm:gap-2 sm:px-3 sm:text-xs ${active ? "text-ink" : "text-ink-faint hover:text-ink"}`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span className="truncate">{c.tabs[panel]}</span>
                  {active && <motion.span layoutId={`pipe-tab-${product.code}`} className="absolute inset-x-1 -bottom-px h-0.5 bg-gold" />}
                </button>
              );
            })}
          </div>
        </div>

        {activePanel !== "overview" && (
          <header className="mt-2 shrink-0">
            <div className="flex min-w-0 flex-wrap items-end gap-x-4 gap-y-1">
              <h1 className="text-[62px] font-extrabold leading-[0.82] text-ink sm:text-[72px] lg:text-[88px] 2xl:text-[96px]">{product.code}</h1>
              <p className="pb-1 text-lg font-bold leading-none text-ink sm:text-xl lg:pb-1.5 lg:text-[22px]">{product.name[locale]}</p>
            </div>
          </header>
        )}

        <div className="relative mt-2 min-h-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePanel}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              {activePanel === "overview" && (
                <Overview
                  product={product}
                  locale={locale}
                  copy={c}
                  systems={systems}
                  system={system}
                  changeSystem={changeSystem}
                  variants={variants}
                  selected={selected}
                  setSelectedId={setSelectedId}
                  threadStandard={threadStandard}
                  setThreadStandard={setThreadStandard}
                  material={material}
                  setMaterial={setMaterial}
                  quantity={quantity}
                  setQuantity={setQuantity}
                  addSelected={addSelected}
                  justAdded={justAdded}
                />
              )}
              {activePanel === "dimensions" && (
                <Dimensions
                  product={product}
                  copy={c}
                  systems={systems}
                  system={system}
                  changeSystem={changeSystem}
                  table={tables[system]}
                  variants={variants}
                  onAddVariant={(variant) => addVariant(variant, 1)}
                  getAddedQuantity={(variant) =>
                    getItemQuantity({
                      variantId: variant.variantId,
                      threadStandard: product.requiresThreadStandard
                        ? threadStandard
                        : undefined,
                      material,
                    })
                  }
                  onDecrementVariant={(variant) =>
                    decrementItem({
                      variantId: variant.variantId,
                      threadStandard: product.requiresThreadStandard
                        ? threadStandard
                        : undefined,
                      material,
                    })
                  }
                />
              )}
              {activePanel === "pressure" && <Pressure product={product} locale={locale} copy={c} />}
              {activePanel === "specification" && <Specification product={product} locale={locale} copy={c} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SiteShell>
  );
}

function Overview({
  product,
  locale,
  copy: c,
  systems,
  system,
  changeSystem,
  variants,
  selected,
  setSelectedId,
  threadStandard,
  setThreadStandard,
  material,
  setMaterial,
  quantity,
  setQuantity,
  addSelected,
  justAdded,
}: {
  product: PipeFittingProduct;
  locale: "pt" | "en" | "es";
  copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
  systems: VariantSystem[];
  system: VariantSystem;
  changeSystem: (value: VariantSystem) => void;
  variants: PipeFittingVariant[];
  selected?: PipeFittingVariant;
  setSelectedId: (value: string) => void;
  threadStandard: ThreadStandard;
  setThreadStandard: (value: ThreadStandard) => void;
  material: FittingMaterial;
  setMaterial: (value: FittingMaterial) => void;
  quantity: number;
  setQuantity: (value: number) => void;
  addSelected: () => void;
  justAdded: boolean;
}) {
  const primaryOptions = [...new Set(variants.map((variant) => variant.primarySize))];
  const secondaryOptions = selected
    ? [...new Set(
      variants
        .filter((variant) => variant.primarySize === selected.primarySize)
        .map((variant) => variant.secondarySize)
        .filter((value): value is string => Boolean(value)),
    )]
    : [];

  const selectPrimary = (primarySize: string) => {
    const next = variants.find(
      (variant) =>
        variant.primarySize === primarySize &&
        variant.secondarySize === selected?.secondarySize,
    ) ?? variants.find((variant) => variant.primarySize === primarySize);
    if (next) setSelectedId(next.variantId);
  };

  const selectSecondary = (secondarySize: string) => {
    const next = variants.find(
      (variant) =>
        variant.primarySize === selected?.primarySize &&
        variant.secondarySize === secondarySize,
    );
    if (next) setSelectedId(next.variantId);
  };

  return (
    <div className="s68-product-layout soft-scroll h-full min-h-0 min-w-0 overflow-x-hidden overflow-y-auto lg:overflow-hidden" data-panel-scroll>
      <header className="s68-product-identity flex min-w-0 items-end gap-x-3 pt-2 lg:pt-1">
        <h1 className="shrink-0 text-[62px] font-extrabold leading-[0.82] text-ink sm:text-[72px] lg:text-[80px] 2xl:text-[88px]">{product.code}</h1>
        <p className="min-w-0 pb-1 text-lg font-bold leading-[1.05] text-ink sm:text-xl lg:pb-1.5 lg:text-[19px]">{product.name[locale]}</p>
      </header>

      <section className="s68-product-stage min-h-[330px] min-w-0 lg:min-h-0">
        <ComparisonSlider
          productLabel={c.product}
          technicalLabel={c.drawing}
          ariaLabel={c.compare}
          productImage={product.productImage}
          technicalImage={product.drawingImage}
          scale={product.comparisonScale}
        />
      </section>

      <section className="s68-quote-panel flex min-w-0 flex-col" data-config-panel>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-ink lg:text-xl">{c.configure}</h2>
            <p className="mt-1 text-[10px] leading-relaxed text-ink-soft lg:text-[11px]">{c.configureBody}</p>
          </div>
          <FileText className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.6} />
        </div>

        {selected && (
          <>
            <div className="s68-config-grid mt-5 grid gap-y-4">
              <div>
                <FieldLabel>{c.system}</FieldLabel>
                <Segmented
                  value={system}
                  options={systems.map((value) => ({ value, label: c[value] }))}
                  onChange={changeSystem}
                />
              </div>
              {product.requiresThreadStandard && (
                <div>
                  <FieldLabel>{c.threadStandard}</FieldLabel>
                  <Segmented
                    value={threadStandard}
                    options={PIPE_THREAD_STANDARDS.map((value) => ({ value, label: value }))}
                    onChange={setThreadStandard}
                  />
                </div>
              )}
              <div className={`grid gap-3 ${product.secondaryLabel ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
                <label>
                  <FieldLabel>{product.primaryLabel[locale]}</FieldLabel>
                  <Select value={selected.primarySize} onChange={selectPrimary} options={primaryOptions} />
                </label>
                {product.secondaryLabel && (
                  <label>
                    <FieldLabel>{product.secondaryLabel[locale]}</FieldLabel>
                    <Select value={selected.secondarySize ?? ""} onChange={selectSecondary} options={secondaryOptions} />
                  </label>
                )}
                <label className={product.secondaryLabel ? "col-span-2 sm:col-span-1" : ""}>
                  <FieldLabel>{c.material}</FieldLabel>
                  <select
                    value={material}
                    onChange={(event) => setMaterial(event.target.value as FittingMaterial)}
                    className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-xs font-semibold text-ink outline-none hover:bg-surface/70 focus:border-gold focus:bg-gold-wash"
                  >
                    {PIPE_FITTING_MATERIALS.map((value) => (
                      <option key={value} value={value}>{getFittingMaterialLabel(value, locale)}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="s68-config-result mt-5 border-t border-line pt-4">
              <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_108px] items-end gap-5">
                <div className="min-w-0">
                  <FieldLabel>{c.resolved}</FieldLabel>
                  <strong className="flex min-h-10 items-center font-mono text-[15px] font-extrabold leading-snug text-ink">
                    {formatPipeFittingVariant(selected, product.requiresThreadStandard ? threadStandard : undefined)}
                  </strong>
                </div>
                <div>
                  <FieldLabel>{c.quantity}</FieldLabel>
                  <Quantity value={quantity} onChange={setQuantity} label={c.quantity} />
                </div>
              </div>
              <button
                type="button"
                onClick={addSelected}
                className={`s68-config-submit mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-md text-sm font-bold text-white ${justAdded ? "bg-success" : "bg-strong hover:bg-gold"}`}
              >
                {justAdded ? <Check className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                {justAdded ? c.added : c.add}
              </button>
            </div>
          </>
        )}
      </section>

      <Related product={product} locale={locale} copy={c} />
    </div>
  );
}

function Dimensions({
  product,
  copy: c,
  systems,
  system,
  changeSystem,
  table,
  variants,
  onAddVariant,
  onDecrementVariant,
  getAddedQuantity,
}: {
  product: PipeFittingProduct;
  copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
  systems: VariantSystem[];
  system: VariantSystem;
  changeSystem: (value: VariantSystem) => void;
  table?: PipeFittingDimensionTable;
  variants: PipeFittingVariant[];
  onAddVariant: (variant: PipeFittingVariant) => boolean;
  onDecrementVariant: (variant: PipeFittingVariant) => void;
  getAddedQuantity: (variant: PipeFittingVariant) => number;
}) {
  const addRow = (variant: PipeFittingVariant) => {
    onAddVariant(variant);
  };

  return (
    <div className="grid h-full min-h-0 gap-3 lg:grid-cols-[minmax(250px,0.62fr)_minmax(0,1.38fr)]">
      <section className="hidden min-h-0 flex-col border border-line bg-surface-card p-3 lg:flex">
        <h2 className="text-lg font-bold text-ink">{c.dimensionsTitle}</h2>
        <p className="mt-1 text-xs leading-relaxed text-ink-soft">{c.dimensionsBody}</p>
        <div className="relative mt-2 min-h-0 flex-1">
          <Image src={product.drawingImage} alt={c.drawing} fill sizes="32vw" className="object-contain" />
        </div>
      </section>
      <section className="flex min-h-0 flex-col border border-line bg-surface-card p-3 sm:p-4">
        <div className="mb-3 grid shrink-0 gap-3 xl:grid-cols-[320px_minmax(0,1fr)] xl:items-center">
          <Segmented
            value={system}
            options={systems.map((value) => ({ value, label: c[value] }))}
            onChange={changeSystem}
          />
          <p className="border-l-2 border-gold pl-3 text-[10px] leading-relaxed text-ink-soft">{c.dimensionNote}</p>
        </div>
        {table && (
          <div className="soft-scroll min-h-0 flex-1 overflow-auto" data-wheel-lock>
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 bg-strong text-white">
                <tr>
                  {table.columns.map((column) => (
                    <th key={column} className="whitespace-nowrap px-3 py-2.5 font-semibold first:text-gold-bright">{column}</th>
                  ))}
                  <th className="sticky right-0 w-24 bg-strong px-2 py-2.5"><span className="sr-only">{c.addLine}</span></th>
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, index) => {
                  const variant = variants[index];
                  const addedQuantity = variant ? getAddedQuantity(variant) : 0;
                  return (
                    <tr key={`${row[0]}-${index}`} className="border-b border-line hover:bg-gold-wash">
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex} className={`whitespace-nowrap px-3 py-2.5 ${cellIndex === 0 ? "font-mono font-bold text-ink" : "font-mono text-ink-soft"}`}>
                          {cell || "—"}
                        </td>
                      ))}
                      <td className="sticky right-0 bg-surface-card px-2 py-1.5">
                        <InlineQuoteQuantity
                          quantity={addedQuantity}
                          itemLabel={row[0]}
                          disabled={!variant}
                          onIncrement={() => variant && addRow(variant)}
                          onDecrement={() => variant && onDecrementVariant(variant)}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function Pressure({
  product,
  locale,
  copy: c,
}: {
  product: PipeFittingProduct;
  locale: "pt" | "en" | "es";
  copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 bg-strong px-4 py-4 text-white">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">{c.pressureTitle}</h2>
            <p className="mt-1 text-[11px] leading-relaxed text-white/68">{c.pressureBody}</p>
          </div>
          <span className="bg-gold px-2.5 py-1 font-mono text-[10px] font-black text-ink">PSI</span>
        </div>
      </div>
      <div className="grid min-h-0 flex-1 gap-3 pt-3 lg:grid-cols-[minmax(0,1.4fr)_minmax(250px,0.6fr)]">
        <section className="soft-scroll min-h-0 overflow-auto border border-line bg-surface-card" data-wheel-lock>
          <table className="w-full min-w-[680px] border-collapse text-[11px]">
            <thead className="sticky top-0 bg-surface text-ink">
              <tr>
                <th className="px-3 py-3 text-left">{c.pressureSize}</th>
                {c.pressureColumns.map((column) => (
                  <th key={column} className="px-3 py-3 text-right font-semibold">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PIPE_FITTING_PRESSURE_TABLE.rows.map((row) => (
                <tr key={row[0]} className="border-t border-line hover:bg-gold-wash">
                  {row.map((cell, index) => (
                    <td key={index} className={`px-3 py-2.5 ${index === 0 ? "font-bold text-ink" : "text-right font-mono text-ink-soft"}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <aside className="flex min-h-0 flex-col justify-between border border-line border-t-2 border-t-gold bg-surface-card p-5">
          <div>
            <Gauge className="h-6 w-6 text-gold-deep" strokeWidth={1.6} />
            <h3 className="mt-4 text-lg font-bold text-ink">{product.code} · {product.name[locale]}</h3>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft">{c.pressureNote}</p>
          </div>
          {product.configuration.startsWith("hose") && (
            <p className="mt-4 border-l-2 border-gold bg-gold-wash px-3 py-3 text-[10px] leading-relaxed text-ink-soft">{c.hosePressure}</p>
          )}
        </aside>
      </div>
    </div>
  );
}

function Specification({
  product,
  locale,
  copy: c,
}: {
  product: PipeFittingProduct;
  locale: "pt" | "en" | "es";
  copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
}) {
  const rows = [
    [c.sizeRange, c.sizeRangeValue],
    [c.standards, product.requiresThreadStandard ? c.standardsValue : c.tubeStem],
    [c.threadReference, product.requiresThreadStandard ? c.threadReferenceValue : c.notApplicable],
    [c.packaging, c.packagingValue],
    [c.materials, c.materialsValue],
  ];

  return (
    <div className="grid h-full min-h-0 overflow-hidden border border-line bg-surface-card lg:grid-cols-[0.82fr_1.18fr]">
      <section className="relative min-h-[300px] overflow-hidden bg-strong">
        <Image src={product.image} alt={product.name[locale]} fill sizes="42vw" className="object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <p className="font-mono text-sm font-black text-gold-bright">{product.code}</p>
          <h2 className="mt-1 text-2xl font-bold">{c.specTitle}</h2>
          <p className="mt-2 max-w-lg text-xs leading-relaxed text-white/70">{c.specBody}</p>
        </div>
      </section>
      <section className="soft-scroll min-h-0 overflow-y-auto p-5 sm:p-7" data-wheel-lock>
        <div className="divide-y divide-line border-y border-line">
          {rows.map(([label, value]) => (
            <div key={label} className="grid gap-2 py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:items-start">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink-faint">{label}</span>
              <strong className="text-sm leading-relaxed text-ink">{value}</strong>
            </div>
          ))}
        </div>
        <a
          href={product.datasheet}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-md bg-strong px-4 text-xs font-bold text-white hover:bg-gold"
        >
          <FileDown className="h-4 w-4" />
          {c.datasheet}
        </a>
      </section>
    </div>
  );
}

function Related({
  product,
  locale,
  copy: c,
}: {
  product: PipeFittingProduct;
  locale: "pt" | "en" | "es";
  copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
}) {
  const sameFamily = PIPE_FITTING_PRODUCTS.filter(
    (item) => item.family === product.family && item.code !== product.code,
  );
  const otherFamilies = PIPE_FITTING_PRODUCTS.filter(
    (item) => item.family !== product.family && item.code !== product.code,
  );
  const related = [...sameFamily, ...otherFamilies].slice(0, 7);

  return (
    <section className="s68-related-section min-h-0 shrink-0">
      <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.13em] text-ink-faint sm:text-[10px]">{c.related}</div>
      <div className="s68-related-grid no-scrollbar" data-wheel-lock>
        {related.map((item) => (
          <Link
            key={item.code}
            href={`/pipe-fittings/${item.slug}`}
            className="s68-related-card group relative min-w-0 overflow-hidden rounded-md border border-line bg-strong hover:border-gold"
          >
            <Image src={item.image} alt={item.name[locale]} fill sizes="140px" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/5 to-transparent" />
            <span className="absolute inset-x-2 bottom-2">
              <strong className="block font-mono text-xs font-black text-gold-bright">{item.code}</strong>
              <span className="block truncate text-[9px] font-bold text-white sm:text-[10px]">{item.name[locale]}</span>
            </span>
          </Link>
        ))}
        <Link href="/pipe-fittings" className="s68-related-all group flex min-h-0 min-w-0 items-center justify-center gap-2.5 overflow-hidden rounded-md border border-gold/45 bg-gold-wash px-2.5 py-2 text-left hover:border-gold">
          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-strong">
            <Image src="/assets/marcadagua.png" alt="" aria-hidden fill sizes="48px" className="s68-catalog-mark scale-90 object-contain object-center p-1" />
          </span>
          <span>
            <strong className="block text-[13px] font-extrabold leading-[1.12] text-ink sm:text-sm">{c.all}</strong>
            <span className="mt-1 block text-[11px] text-ink-faint">{c.allMeta}</span>
          </span>
        </Link>
      </div>
    </section>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.13em] text-ink-faint">{children}</span>;
}

function Segmented<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className={`grid border-b border-line ${options.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`relative min-h-9 px-3 py-2 text-xs font-semibold ${value === option.value ? "text-ink after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:bg-gold" : "text-ink-faint hover:bg-surface/70 hover:text-ink"}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function Select({
  value,
  options,
  onChange,
}: {
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-sm font-semibold text-ink outline-none hover:bg-surface/70 focus:border-gold focus:bg-gold-wash"
    >
      {options.map((option) => <option key={option}>{option}</option>)}
    </select>
  );
}

function Quantity({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
}) {
  return (
    <div className="flex h-10 items-center border border-line">
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} className="grid h-full w-7 place-items-center text-ink-faint hover:text-ink" aria-label="Diminuir">
        <Minus className="h-3.5 w-3.5" />
      </button>
      <input
        value={value}
        onChange={(event) => onChange(Math.min(9999, Math.max(1, Number(event.target.value) || 1)))}
        inputMode="numeric"
        aria-label={label}
        className="h-full min-w-0 flex-1 border-x border-line text-center font-mono text-xs font-bold outline-none"
      />
      <button type="button" onClick={() => onChange(Math.min(9999, value + 1))} className="grid h-full w-7 place-items-center text-ink-faint hover:text-ink" aria-label="Aumentar">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
