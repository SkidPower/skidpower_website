"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, FileText, Gauge, Minus, Plus, Ruler, Wrench } from "lucide-react";
import ComparisonSlider from "@/components/fittings/ComparisonSlider";
import DoubleFerrulePanel from "@/components/fittings/DoubleFerrulePanel";
import InlineQuoteQuantity from "@/components/quote/InlineQuoteQuantity";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import {
  FITTING_PRODUCTS,
  PRESSURE_TABLES,
  formatFittingVariant,
  getProductDimensionTables,
  getProductVariants,
  type FittingProduct,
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

const copy = {
  pt: {
    back: "Todas as conexões",
    eyebrow: "Conexão dupla anilha",
    tabs: { overview: "Visão geral", dimensions: "Dimensões", ferrule: "Dupla anilha", pressure: "Pressão" },
    configure: "Configure para cotar",
    configureBody: "Selecione a configuração documentada, o material e a quantidade.",
    system: "Sistema de medida",
    metric: "Milímetro",
    imperial: "Polegada",
    ansiImperial: "ANSI · Polegada",
    configuration: "Medida OD",
    weldEnd: "Ponta de solda",
    reductionSide: "Lado da redução",
    flangeNPS: "Flange NPS",
    flangeClass: "Classe",
    threadStandard: "Padrão de rosca",
    thread: "Rosca",
    material: "Material",
    quantity: "Quantidade",
    resolved: "Código configurado",
    add: "Adicionar à cotação",
    added: "Adicionado à lista",
    unavailable: "Cotas em consolidação",
    unavailableBody: "A estrutura da peça já está disponível; a tabela dimensional será publicada após a conferência técnica.",
    product: "Produto",
    drawing: "Desenho técnico",
    compare: "Arraste para comparar produto e desenho técnico",
    dimensionsTitle: "Cotas publicadas para esta peça",
    dimensionsBody: "Os valores permanecem na unidade e na forma apresentadas na fonte técnica.",
    dimensionUnit: "Sem conversão automática de unidades",
    addLine: "Adicionar à cotação",
    flangeFlagTitle: "Especificação ANSI",
    flangeFlagLead: "Flange adaptador para tubo OD conforme ASME B16.5.",
    flangeFlagItems: [
      "Face de junção com ranhura espiral",
      "Flange em ASTM A182 F-316",
      "Compressão para tubo OD com dupla anilha",
      "Certificado de Qualidade 3.1 e conformidade de análise química e mecânica",
    ],
    related: "Peças relacionadas",
    allFittings: "Ver todas as conexões",
    allFittingsMeta: "Voltar ao catálogo",
    ferruleTitle: "Duas anilhas, funções coordenadas.",
    ferruleBody: "A anilha frontal estabelece a vedação. A traseira transmite o aperto e oferece suporte mecânico ao tubo.",
    front: "Anilha frontal",
    backFerrule: "Anilha traseira",
    pressureTitle: "Referência de pressão do sistema",
    pressureBody: "A pressão de trabalho do conjunto é limitada pelo componente de menor capacidade. Para tubing, considere material, diâmetro externo, espessura de parede, temperatura e condição de serviço.",
    tube: "Tubo OD",
    wall: "Espessura de parede",
  },
  en: {
    back: "All fittings",
    eyebrow: "Double ferrule fitting",
    tabs: { overview: "Overview", dimensions: "Dimensions", ferrule: "Double Ferrule", pressure: "Pressure" },
    configure: "Configure to quote",
    configureBody: "Select the documented configuration, material and quantity.",
    system: "Measurement system",
    metric: "Millimeter",
    imperial: "Imperial",
    ansiImperial: "ANSI · Imperial",
    configuration: "OD size",
    weldEnd: "Weld end",
    reductionSide: "Reduction side",
    flangeNPS: "Flange NPS",
    flangeClass: "Class",
    threadStandard: "Thread standard",
    thread: "Thread",
    material: "Material",
    quantity: "Quantity",
    resolved: "Configured code",
    add: "Add to quote",
    added: "Added to list",
    unavailable: "Dimensions being consolidated",
    unavailableBody: "The product structure is available; its dimensional table will be published after technical review.",
    product: "Product",
    drawing: "Technical drawing",
    compare: "Drag to compare product and technical drawing",
    dimensionsTitle: "Published dimensions for this part",
    dimensionsBody: "Values remain in the unit and format shown in the technical source.",
    dimensionUnit: "No automatic unit conversion",
    addLine: "Add to quote",
    flangeFlagTitle: "ANSI specification",
    flangeFlagLead: "Tube OD flange adapter according to ASME B16.5.",
    flangeFlagItems: [
      "Spiral-grooved mating face",
      "ASTM A182 F-316 flange",
      "Double-ferrule compression connection for OD tubing",
      "Quality Certificate 3.1 and chemical and mechanical analysis conformity",
    ],
    related: "Related parts",
    allFittings: "View all fittings",
    allFittingsMeta: "Back to catalog",
    ferruleTitle: "Two ferrules, coordinated functions.",
    ferruleBody: "The front ferrule establishes the seal. The back ferrule transfers tightening force and mechanically supports the tube.",
    front: "Front ferrule",
    backFerrule: "Back ferrule",
    pressureTitle: "System pressure reference",
    pressureBody: "System working pressure is limited by the lowest-rated component. For tubing, consider material, outside diameter, wall thickness, temperature and service condition.",
    tube: "Tube OD",
    wall: "Wall thickness",
  },
  es: {
    back: "Todas las conexiones",
    eyebrow: "Conexión de doble férula",
    tabs: { overview: "Resumen", dimensions: "Dimensiones", ferrule: "Doble férula", pressure: "Presión" },
    configure: "Configure para cotizar",
    configureBody: "Seleccione la configuración documentada, el material y la cantidad.",
    system: "Sistema de medida",
    metric: "Milímetro",
    imperial: "Pulgada",
    ansiImperial: "ANSI · Pulgada",
    configuration: "Medida OD",
    weldEnd: "Extremo de soldadura",
    reductionSide: "Lado de reducción",
    flangeNPS: "Brida NPS",
    flangeClass: "Clase",
    threadStandard: "Estándar de rosca",
    thread: "Rosca",
    material: "Material",
    quantity: "Cantidad",
    resolved: "Código configurado",
    add: "Agregar a la cotización",
    added: "Agregado a la lista",
    unavailable: "Dimensiones en consolidación",
    unavailableBody: "La estructura de la pieza está disponible; su tabla dimensional se publicará después de la revisión técnica.",
    product: "Producto",
    drawing: "Dibujo técnico",
    compare: "Arrastre para comparar producto y dibujo técnico",
    dimensionsTitle: "Cotas publicadas para esta pieza",
    dimensionsBody: "Los valores permanecen en la unidad y forma mostradas en la fuente técnica.",
    dimensionUnit: "Sin conversión automática de unidades",
    addLine: "Agregar a la cotización",
    flangeFlagTitle: "Especificación ANSI",
    flangeFlagLead: "Adaptador de brida para tubo OD conforme a ASME B16.5.",
    flangeFlagItems: [
      "Cara de unión con ranura espiral",
      "Brida en ASTM A182 F-316",
      "Conexión de compresión para tubo OD con doble férula",
      "Certificado de Calidad 3.1 y conformidad de análisis químico y mecánico",
    ],
    related: "Piezas relacionadas",
    allFittings: "Ver todas las conexiones",
    allFittingsMeta: "Volver al catálogo",
    ferruleTitle: "Dos férulas, funciones coordinadas.",
    ferruleBody: "La férula frontal establece el sellado. La trasera transmite el apriete y ofrece soporte mecánico al tubo.",
    front: "Férula frontal",
    backFerrule: "Férula trasera",
    pressureTitle: "Referencia de presión del sistema",
    pressureBody: "La presión de trabajo está limitada por el componente de menor capacidad. Para tubing, considere material, diámetro exterior, espesor de pared, temperatura y servicio.",
    tube: "Tubo OD",
    wall: "Espesor de pared",
  },
} as const;

const panelIcon = { overview: Wrench, dimensions: Ruler, ferrule: FileText, pressure: Gauge };
const COMPARISON_SCALE: Partial<Record<string, number>> = {
  F300: 1.09,
  S102: 1.13,
  S108: 1.15,
  S121: 1.28,
  S39F: 1.2,
  S39M: 1.26,
  S64: 1.1,
  S64R: 1.1,
  S65: 1.03,
  S66: 1.19,
  S68W: 1.29,
  S69: 1.17,
  S70: 1.08,
  S71C: 1.05,
  S72C: 1.07,
  S74M: 1.27,
  S75: 1.28,
};

interface CatalogContext {
  href: string;
  back: Record<"pt" | "en" | "es", string>;
  all: Record<"pt" | "en" | "es", string>;
  meta: Record<"pt" | "en" | "es", string>;
}

export default function FittingProductWorkbench({
  product,
  catalogContext,
}: {
  product: FittingProduct;
  catalogContext?: CatalogContext;
}) {
  const { locale } = useLocale();
  const c = copy[locale];
  const { addItem, decrementItem, getItemQuantity } = useQuote();
  const tables = useMemo(() => getProductDimensionTables(product.code), [product.code]);
  const systems = useMemo(
    () => (["imperial", "metric"] as VariantSystem[]).filter((system) => Boolean(tables[system])),
    [tables],
  );
  const [activePanel, setActivePanel] = useState<PanelId>("overview");
  const [system, setSystem] = useState<VariantSystem>(systems[0] ?? "imperial");
  const variants = useMemo(
    () => getProductVariants(product.code).filter((variant) => variant.system === system),
    [product.code, system],
  );
  const [selectedId, setSelectedId] = useState(() => variants[0]?.variantId ?? "");
  const selected = variants.find((variant) => variant.variantId === selectedId) ?? variants[0];
  const [threadStandard, setThreadStandard] = useState<ThreadStandard>("NPT");
  const [material, setMaterial] = useState<FittingMaterial>(DEFAULT_FITTING_MATERIAL);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const changeSystem = (next: VariantSystem) => {
    setSystem(next);
    setSelectedId(getProductVariants(product.code).find((variant) => variant.system === next)?.variantId ?? "");
  };

  const addSelected = () => {
    if (!selected) return;
    const result = addItem({
      productCode: product.code,
      variantId: selected.variantId,
      threadStandard: product.connectionType === "threaded" ? threadStandard : undefined,
      material,
      quantity,
    });
    if (result.ok) {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1800);
    }
  };

  const addDimensionVariant = (variant: S68Variant) => addItem({
    productCode: product.code,
    variantId: variant.variantId,
    threadStandard: product.connectionType === "threaded" ? threadStandard : undefined,
    material,
    quantity: 1,
  }).ok;

  return (
    <SiteShell>
      <div className="flex h-full min-h-0 flex-col px-5 pb-3 pt-3 sm:px-9 sm:pb-4 sm:pt-4 lg:px-12 lg:pb-3 lg:pt-3">
        <div className="s68-context-row shrink-0">
          <div className="flex min-w-0 items-center gap-3">
            <Link href={catalogContext?.href ?? "/fittings"} className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-faint hover:text-gold-deep">
              <span aria-hidden>←</span> {catalogContext?.back[locale] ?? c.back}
            </Link>
            <span className="h-px w-7 shrink-0 bg-gold" aria-hidden />
            <span className="truncate text-[9px] font-bold uppercase tracking-[0.12em] text-gold-deep sm:text-[10px]">{c.eyebrow}</span>
          </div>
          <div className="s68-tabs mt-2 grid min-w-0 grid-cols-4 border-b border-line lg:mt-0" data-wheel-lock>
            {PANEL_ORDER.map((panel) => {
              const Icon = panelIcon[panel];
              const active = activePanel === panel;
              return (
                <button key={panel} type="button" onClick={() => setActivePanel(panel)} className={`relative flex h-8 min-w-0 items-center justify-center gap-1 px-1 text-[10px] font-semibold sm:gap-2 sm:px-3 sm:text-xs ${active ? "text-ink" : "text-ink-faint hover:text-ink"}`}>
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                  {c.tabs[panel]}
                  {active && <motion.span layoutId={`product-tab-${product.code}`} className="absolute inset-x-1 -bottom-px h-0.5 bg-gold" />}
                </button>
              );
            })}
          </div>
        </div>

        {activePanel !== "overview" && <header className="mt-2 shrink-0">
          <div className="flex min-w-0 flex-wrap items-end gap-x-4 gap-y-1">
            <h1 className="text-[62px] font-extrabold leading-[0.82] tracking-[-0.035em] text-ink sm:text-[72px] lg:text-[88px] 2xl:text-[96px]">{product.code}</h1>
            <p className="pb-1 text-lg font-bold leading-none text-ink sm:text-xl lg:pb-1.5 lg:text-[22px]">{product.name[locale]}</p>
          </div>
        </header>}

        <div className="relative mt-2 min-h-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div key={activePanel} initial={false} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
              {activePanel === "overview" && (
                <Overview
                  product={product}
                  locale={locale}
                  copy={c}
                  systems={systems}
                  system={system}
                  changeSystem={changeSystem}
                  variants={variants}
                  selectedId={selected?.variantId ?? ""}
                  setSelectedId={setSelectedId}
                  threadStandard={threadStandard}
                  setThreadStandard={setThreadStandard}
                  material={material}
                  setMaterial={setMaterial}
                  quantity={quantity}
                  setQuantity={setQuantity}
                  addSelected={addSelected}
                  justAdded={justAdded}
                  catalogContext={catalogContext}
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
                  onAddVariant={addDimensionVariant}
                  getAddedQuantity={(variant) =>
                    getItemQuantity({
                      variantId: variant.variantId,
                      threadStandard:
                        product.connectionType === "threaded"
                          ? threadStandard
                          : undefined,
                      material,
                    })
                  }
                  onDecrementVariant={(variant) =>
                    decrementItem({
                      variantId: variant.variantId,
                      threadStandard:
                        product.connectionType === "threaded"
                          ? threadStandard
                          : undefined,
                      material,
                    })
                  }
                />
              )}
              {activePanel === "ferrule" && <DoubleFerrulePanel />}
              {activePanel === "pressure" && <Pressure copy={c} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SiteShell>
  );
}

function Overview({ product, locale, copy: c, systems, system, changeSystem, variants, selectedId, setSelectedId, threadStandard, setThreadStandard, material, setMaterial, quantity, setQuantity, addSelected, justAdded, catalogContext }: {
  product: FittingProduct;
  locale: "pt" | "en" | "es";
  copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
  systems: VariantSystem[];
  system: VariantSystem;
  changeSystem: (value: VariantSystem) => void;
  variants: ReturnType<typeof getProductVariants>;
  selectedId: string;
  setSelectedId: (value: string) => void;
  threadStandard: ThreadStandard;
  setThreadStandard: (value: ThreadStandard) => void;
  material: FittingMaterial;
  setMaterial: (value: FittingMaterial) => void;
  quantity: number;
  setQuantity: (value: number) => void;
  addSelected: () => void;
  justAdded: boolean;
  catalogContext?: CatalogContext;
}) {
  const selected = variants.find((variant) => variant.variantId === selectedId) ?? variants[0];
  const threaded = product.connectionType === "threaded";
  const welded = product.connectionType === "weld";
  const reducing = product.connectionType === "od-reducing";
  const flanged = product.connectionType === "flange";
  const paired = welded || reducing || flanged;
  const pairValue = (variant: (typeof variants)[number] | undefined) =>
    flanged ? variant?.flangeNPS : variant?.secondaryOD;
  const tubeOptions = [...new Set(variants.map((variant) => variant.tubeOD))];
  const threadOptions = selected
    ? [...new Set(variants.filter((variant) => variant.tubeOD === selected.tubeOD).map((variant) => variant.threadSize))]
    : [];
  const selectTube = (tubeOD: string) => {
    const next = variants.find(
      (variant) => variant.tubeOD === tubeOD
        && (!threaded || variant.threadSize === selected?.threadSize)
        && (!paired || pairValue(variant) === pairValue(selected)),
    ) ?? variants.find((variant) => variant.tubeOD === tubeOD);
    if (next) setSelectedId(next.variantId);
  };
  const selectThread = (threadSize: string) => {
    const next = variants.find((variant) => variant.tubeOD === selected?.tubeOD && variant.threadSize === threadSize);
    if (next) setSelectedId(next.variantId);
  };
  const secondaryOptions = [...new Set(
    variants
      .map((variant) => pairValue(variant))
      .filter((value): value is string => Boolean(value)),
  )];
  const selectSecondary = (secondary: string) => {
    const next = variants.find(
      (variant) => variant.tubeOD === selected?.tubeOD
        && pairValue(variant) === secondary
        && (!flanged || variant.flangeClass === selected?.flangeClass),
    ) ?? variants.find(
      (variant) => variant.tubeOD === selected?.tubeOD && pairValue(variant) === secondary,
    ) ?? variants.find((variant) => pairValue(variant) === secondary);
    if (next) setSelectedId(next.variantId);
  };
  const flangeClassOptions = [...new Set(
    variants.map((variant) => variant.flangeClass).filter((value): value is string => Boolean(value)),
  )];
  const selectFlangeClass = (flangeClass: string) => {
    const next = variants.find(
      (variant) => variant.tubeOD === selected?.tubeOD
        && variant.flangeNPS === selected?.flangeNPS
        && variant.flangeClass === flangeClass,
    ) ?? variants.find((variant) => variant.flangeClass === flangeClass);
    if (next) setSelectedId(next.variantId);
  };

  return (
    <div className="s68-product-layout soft-scroll h-full min-h-0 min-w-0 overflow-x-hidden overflow-y-auto lg:overflow-hidden" data-overview-workbench data-panel-scroll>
      <header className="s68-product-identity flex min-w-0 items-end gap-x-3 pt-2 lg:pt-1">
        <h1 className="shrink-0 text-[62px] font-extrabold leading-[0.82] tracking-[-0.035em] text-ink sm:text-[72px] lg:text-[80px] 2xl:text-[88px]">{product.code}</h1>
        <p className="min-w-0 pb-1 text-lg font-bold leading-[1.05] text-ink sm:text-xl lg:pb-1.5 lg:text-[19px]">{product.name[locale]}</p>
      </header>
      <section className="s68-product-stage min-h-[330px] min-w-0 lg:min-h-0">
        <ComparisonSlider productLabel={c.product} technicalLabel={c.drawing} ariaLabel={c.compare} productImage={product.productImage} technicalImage={product.drawingImage} scale={COMPARISON_SCALE[product.code] ?? 1.3} />
      </section>
      <section className="s68-quote-panel flex min-w-0 flex-col" data-config-panel>
        <div className="flex items-start justify-between gap-4">
          <div><h2 className="text-lg font-bold text-ink lg:text-xl">{c.configure}</h2><p className="mt-1 text-[10px] leading-relaxed text-ink-soft lg:text-[11px]">{c.configureBody}</p></div>
          <FileText className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.6} />
        </div>
        {selected ? (
          <>
            <div className="s68-config-grid mt-5 grid gap-y-4">
              {systems.length > 1 ? (
                <div><FieldLabel>{c.system}</FieldLabel><Segmented value={system} options={systems.map((value) => ({ value, label: c[value] }))} onChange={changeSystem} /></div>
              ) : flanged ? (
                <div><FieldLabel>{c.system}</FieldLabel><div className="flex min-h-9 items-center border-b border-gold px-3 text-xs font-bold text-ink">{c.ansiImperial}</div></div>
              ) : null}
              {threaded && (
                <div><FieldLabel>{c.threadStandard}</FieldLabel><Segmented value={threadStandard} options={[{ value: "NPT", label: "NPT" }, { value: "BSP", label: "BSP" }]} onChange={setThreadStandard} /></div>
              )}
              <div className={`grid gap-3 ${flanged ? "grid-cols-2" : threaded || paired ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
                {threaded ? (
                  <>
                    <label><FieldLabel>{c.tube}</FieldLabel><select value={selected.tubeOD} onChange={(event) => selectTube(event.target.value)} className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-sm font-semibold text-ink outline-none hover:bg-surface/70 focus:border-gold focus:bg-gold-wash">{tubeOptions.map((value) => <option key={value}>{value}</option>)}</select></label>
                    <label><FieldLabel>{c.thread}</FieldLabel><select value={selected.threadSize} onChange={(event) => selectThread(event.target.value)} className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-sm font-semibold text-ink outline-none hover:bg-surface/70 focus:border-gold focus:bg-gold-wash">{threadOptions.map((value) => <option key={value}>{value}</option>)}</select></label>
                  </>
                ) : paired ? (
                  <>
                    <label><FieldLabel>{c.tube}</FieldLabel><select value={selected.tubeOD} onChange={(event) => selectTube(event.target.value)} className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-sm font-semibold text-ink outline-none hover:bg-surface/70 focus:border-gold focus:bg-gold-wash">{tubeOptions.map((value) => <option key={value}>{value}</option>)}</select></label>
                    <label><FieldLabel>{flanged ? c.flangeNPS : welded ? c.weldEnd : c.reductionSide}</FieldLabel><select value={pairValue(selected) ?? ""} onChange={(event) => selectSecondary(event.target.value)} className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-sm font-semibold text-ink outline-none hover:bg-surface/70 focus:border-gold focus:bg-gold-wash">{secondaryOptions.map((value) => <option key={value}>{value}</option>)}</select></label>
                    {flanged && <label><FieldLabel>{c.flangeClass}</FieldLabel><select value={selected.flangeClass ?? ""} onChange={(event) => selectFlangeClass(event.target.value)} className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-sm font-semibold text-ink outline-none hover:bg-surface/70 focus:border-gold focus:bg-gold-wash">{flangeClassOptions.map((value) => <option key={value}>{value}</option>)}</select></label>}
                  </>
                ) : (
                  <label><FieldLabel>{c.configuration}</FieldLabel><select value={selected.variantId} onChange={(event) => setSelectedId(event.target.value)} className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-sm font-semibold text-ink outline-none hover:bg-surface/70 focus:border-gold focus:bg-gold-wash">{variants.map((variant) => <option key={variant.variantId} value={variant.variantId}>{variant.secondaryOD ? `${variant.tubeOD} X ${variant.secondaryOD}` : variant.tubeOD}</option>)}</select></label>
                )}
                <label className={!flanged && (threaded || paired) ? "col-span-2 sm:col-span-1" : ""}><FieldLabel>{c.material}</FieldLabel><select value={material} onChange={(event) => setMaterial(event.target.value as FittingMaterial)} className="h-10 w-full cursor-pointer border-0 border-b border-line bg-surface/35 px-2 text-xs font-semibold text-ink outline-none hover:bg-surface/70 focus:border-gold focus:bg-gold-wash">{FITTING_MATERIALS.map((value) => <option key={value} value={value}>{getFittingMaterialLabel(value, locale)}</option>)}</select></label>
              </div>
            </div>
            <div className="s68-config-result mt-5 border-t border-line pt-4">
              <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_108px] items-end gap-5">
                <div className="min-w-0"><FieldLabel>{c.resolved}</FieldLabel><strong className="flex min-h-10 items-center font-mono text-[15px] font-extrabold leading-snug text-ink">{formatFittingVariant(selected, threaded ? threadStandard : undefined)}</strong></div>
                <div><FieldLabel>{c.quantity}</FieldLabel><Quantity value={quantity} onChange={setQuantity} label={c.quantity} /></div>
              </div>
              <button type="button" onClick={addSelected} className={`s68-config-submit mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-md text-sm font-bold text-white ${justAdded ? "bg-success" : "bg-strong hover:bg-gold"}`}>{justAdded ? <Check className="h-4 w-4" /> : <FileText className="h-4 w-4" />}{justAdded ? c.added : c.add}</button>
            </div>
          </>
        ) : (
          <div className="mt-6 border-t border-line pt-5"><strong className="text-sm font-bold text-ink">{c.unavailable}</strong><p className="mt-2 text-xs leading-relaxed text-ink-soft">{c.unavailableBody}</p></div>
        )}
      </section>
      <Related product={product} locale={locale} copy={c} catalogContext={catalogContext} />
    </div>
  );
}

function Dimensions({ product, copy: c, systems, system, changeSystem, table, onAddVariant, onDecrementVariant, getAddedQuantity }: {
  product: FittingProduct;
  copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
  systems: VariantSystem[];
  system: VariantSystem;
  changeSystem: (value: VariantSystem) => void;
  table: ReturnType<typeof getProductDimensionTables>[VariantSystem];
  onAddVariant: (variant: S68Variant) => boolean;
  onDecrementVariant: (variant: S68Variant) => void;
  getAddedQuantity: (variant: S68Variant) => number;
}) {
  const dimensionVariants = getProductVariants(product.code).filter(
    (variant) => variant.system === system,
  );

  const addRow = (variant: S68Variant) => {
    onAddVariant(variant);
  };

  return (
    <div className="grid h-full min-h-0 gap-3 lg:grid-cols-[minmax(250px,0.62fr)_minmax(0,1.38fr)]">
      <section className="hidden min-h-0 flex-col border border-line bg-surface-card p-3 lg:flex"><h2 className="text-lg font-bold text-ink">{c.dimensionsTitle}</h2><p className="mt-1 text-xs leading-relaxed text-ink-soft">{c.dimensionsBody}</p><div className="relative mt-2 min-h-0 flex-1"><Image src={product.drawingImage} alt={c.drawing} fill sizes="32vw" className="object-contain" /></div><p className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-faint">{c.dimensionUnit}</p></section>
      <section className="flex min-h-0 flex-col border border-line bg-surface-card p-3 sm:p-4">
        {systems.length > 1 ? <div className="mb-3 max-w-[320px]"><Segmented value={system} options={systems.map((value) => ({ value, label: c[value] }))} onChange={changeSystem} /></div> : product.connectionType === "flange" ? <div className="mb-3 inline-flex min-h-9 w-fit items-center border-b-2 border-gold px-3 text-xs font-bold text-ink">{c.ansiImperial}</div> : null}
        {product.connectionType === "flange" && (
          <aside role="note" className="mb-3 shrink-0 border-l-2 border-gold bg-gold-wash px-3 py-2.5">
            <div className="grid gap-2 xl:grid-cols-[minmax(220px,0.75fr)_minmax(0,1.25fr)] xl:items-center xl:gap-5">
              <div>
                <strong className="text-[11px] font-extrabold uppercase tracking-[0.11em] text-gold-deep">{c.flangeFlagTitle}</strong>
                <p className="mt-1 text-[11px] font-semibold leading-snug text-ink">{c.flangeFlagLead}</p>
              </div>
              <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
                {c.flangeFlagItems.map((item) => <span key={item} className="relative pl-3 text-[9px] font-medium leading-snug text-ink-soft before:absolute before:left-0 before:top-[0.45em] before:h-1 before:w-1 before:bg-gold">{item}</span>)}
              </div>
            </div>
          </aside>
        )}
        {table ? (
          <div className="soft-scroll min-h-0 flex-1 overflow-auto" data-wheel-lock>
            <table className="w-full min-w-[760px] border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 bg-strong text-white">
                <tr>
                  {table.columns.map((column) => (
                    <th key={column} className="whitespace-nowrap px-3 py-2.5 font-semibold first:text-gold-bright">
                      {column}
                    </th>
                  ))}
                  <th className="sticky right-0 w-24 bg-strong px-2 py-2.5">
                    <span className="sr-only">{c.addLine}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, index) => {
                  const variant = dimensionVariants[index];
                  const addedQuantity = variant ? getAddedQuantity(variant) : 0;
                  const itemLabel = variant
                    ? formatDimensionSku(product, variant, row[0])
                    : row[0];

                  return (
                    <tr key={`${row[0]}-${index}`} className="border-b border-line hover:bg-gold-wash">
                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className={`whitespace-nowrap px-3 py-2.5 ${
                            cellIndex === 0
                              ? "font-mono font-bold text-ink"
                              : "font-mono text-ink-soft"
                          }`}
                        >
                          {cellIndex === 0 ? itemLabel : cell || "—"}
                        </td>
                      ))}
                      <td className="sticky right-0 bg-surface-card px-2 py-1.5">
                        <InlineQuoteQuantity
                          quantity={addedQuantity}
                          itemLabel={itemLabel}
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
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <Ruler className="h-7 w-7 text-gold-deep" />
            <strong className="mt-3 text-base text-ink">{c.unavailable}</strong>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-soft">{c.unavailableBody}</p>
          </div>
        )}
      </section>
    </div>
  );
}

function formatDimensionSku(
  product: FittingProduct,
  variant: S68Variant | undefined,
  fallback: string,
) {
  if (!variant) return fallback;

  if (product.connectionType === "flange") {
    return fallback;
  }

  if (variant.system === "metric") return fallback;

  const secondary = variant.threadSize || variant.secondaryOD;
  return `${product.code}-${variant.tubeOD}${secondary ? `x${secondary}` : ""}`;
}

function Ferrule({ copy: c }: { copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"] }) {
  return <div className="grid h-full min-h-0 overflow-hidden border border-line bg-surface-card lg:grid-cols-[0.9fr_0.9fr_1.2fr]">
    {[{ src: "/assets/fittings/anilha_frente.png", title: c.front }, { src: "/assets/fittings/anilha_back.png", title: c.backFerrule }].map((item) => <figure key={item.title} className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto] border-b border-line bg-surface/40 p-4 lg:border-b-0 lg:border-r"><div className="relative min-h-[220px]"><Image src={item.src} alt={item.title} fill sizes="28vw" className="scale-[1.35] object-contain" /></div><figcaption className="border-t border-line bg-surface-card px-3 py-3 text-sm font-bold text-ink">{item.title}</figcaption></figure>)}
    <section className="relative min-h-[340px] overflow-hidden bg-strong"><video src="/assets/fittings/dupla_anilha_loop.mp4" aria-label={c.ferruleTitle} className="pointer-events-none h-full w-full object-cover" autoPlay loop muted playsInline preload="auto" controls={false} disablePictureInPicture tabIndex={-1} /><div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-5 text-white"><h2 className="text-2xl font-bold">{c.ferruleTitle}</h2><p className="mt-2 max-w-xl text-xs leading-relaxed text-white/75">{c.ferruleBody}</p></div></section>
  </div>;
}

function Pressure({ copy: c }: { copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"] }) {
  return <div className="flex h-full min-h-0 flex-col"><div className="shrink-0 bg-strong px-4 py-4 text-white"><h2 className="text-xl font-bold">{c.pressureTitle}</h2><p className="mt-2 max-w-[120ch] text-[11px] leading-relaxed text-white/72">{c.pressureBody}</p></div><div className="soft-scroll mt-3 grid min-h-0 flex-1 gap-3 overflow-y-auto lg:grid-cols-2 lg:overflow-hidden"><CompactPressure title="ASTM A269 / A213 · inch" table={PRESSURE_TABLES.imperial} first={c.tube} second={c.wall} /><CompactPressure title="ASTM A269 / A213 · metric" table={PRESSURE_TABLES.metric} first={c.tube} second={c.wall} /></div></div>;
}

function CompactPressure({ title, table, first, second }: { title: string; table: typeof PRESSURE_TABLES.imperial | typeof PRESSURE_TABLES.metric; first: string; second: string }) {
  return <section className="flex min-h-[260px] flex-col overflow-hidden border border-line border-t-2 border-t-gold bg-surface-card"><div className="border-b border-line bg-surface/40 px-3 py-3"><div className="flex justify-between gap-3"><h3 className="text-[13px] font-bold text-ink">{title}</h3><span className="bg-strong px-2 py-1 font-mono text-[9px] font-bold text-gold-bright">{table.unit}</span></div><p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-ink-faint">{second}</p></div><div className="soft-scroll min-h-0 flex-1 overflow-auto"><table className="w-full min-w-[390px] border-collapse text-[10px]"><thead className="sticky top-0 bg-surface"><tr><th className="px-2.5 py-2 text-left">{first}</th>{table.columns.map((column) => <th key={column} className="px-2 py-2 text-right font-mono">{column}</th>)}</tr></thead><tbody>{table.rows.map((row) => <tr key={row[0]} className="border-t border-line">{row.map((cell, index) => <td key={index} className={`px-2.5 py-2.5 ${index ? "text-right font-mono text-ink-soft" : "font-bold text-ink"}`}>{cell || "—"}</td>)}</tr>)}</tbody></table></div></section>;
}

function Related({ product, locale, copy: c, catalogContext }: { product: FittingProduct; locale: "pt" | "en" | "es"; copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"]; catalogContext?: CatalogContext }) {
  const family = FITTING_PRODUCTS.filter((item) => item.family === product.family && item.code !== product.code);
  const others = FITTING_PRODUCTS.filter((item) => item.family !== product.family && item.code !== product.code);
  const related = [...family, ...others].slice(0, 7);
  return <section className="s68-related-section min-h-0 shrink-0"><div className="mb-1 text-[9px] font-bold uppercase tracking-[0.13em] text-ink-faint sm:text-[10px]">{c.related}</div><div className="s68-related-grid no-scrollbar" data-related-grid data-wheel-lock>{related.map((item) => <Link key={item.code} href={`/fittings/${item.slug}`} className="s68-related-card group relative min-w-0 overflow-hidden rounded-md border border-line bg-strong hover:border-gold" data-related-card><Image src={item.image} alt={item.name[locale]} fill sizes="140px" className="object-cover transition-transform duration-300 group-hover:scale-[1.04]" /><span className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/5 to-transparent" /><span className="absolute inset-x-2 bottom-2"><strong className="block font-mono text-xs font-black text-gold-bright">{item.code}</strong><span className="block truncate text-[9px] font-bold text-white sm:text-[10px]">{item.name[locale]}</span></span></Link>)}<Link href={catalogContext?.href ?? "/fittings"} className="s68-related-all group flex min-h-0 min-w-0 items-center justify-center gap-2.5 overflow-hidden rounded-md border border-gold/45 bg-gold-wash px-2.5 py-2 text-left hover:border-gold" data-related-card><span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-strong"><Image src="/assets/marcadagua.png" alt="" aria-hidden fill sizes="48px" className="s68-catalog-mark scale-90 object-contain object-center p-1" /></span><span><strong className="block text-[13px] font-extrabold leading-[1.12] text-ink sm:text-sm">{catalogContext?.all[locale] ?? c.allFittings}</strong><span className="mt-1 block text-[11px] text-ink-faint">{catalogContext?.meta[locale] ?? c.allFittingsMeta}</span></span></Link></div></section>;
}

function FieldLabel({ children }: { children: React.ReactNode }) { return <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.13em] text-ink-faint">{children}</span>; }

function Segmented<T extends string>({ value, options, onChange }: { value: T; options: { value: T; label: string }[]; onChange: (value: T) => void }) { return <div className={`grid border-b border-line ${options.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>{options.map((option) => <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)} className={`relative min-h-9 px-3 py-2 text-xs font-semibold ${value === option.value ? "text-ink after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:bg-gold" : "text-ink-faint hover:bg-surface/70 hover:text-ink"}`}>{option.label}</button>)}</div>; }

function Quantity({ value, onChange, label }: { value: number; onChange: (value: number) => void; label: string }) { return <div className="flex h-10 items-center border border-line"><button type="button" onClick={() => onChange(Math.max(1, value - 1))} className="grid h-full w-7 place-items-center text-ink-faint hover:text-ink" aria-label="Diminuir"><Minus className="h-3.5 w-3.5" /></button><input value={value} onChange={(event) => onChange(Math.min(9999, Math.max(1, Number(event.target.value) || 1)))} inputMode="numeric" aria-label={label} className="h-full min-w-0 flex-1 border-x border-line text-center font-mono text-xs font-bold outline-none" /><button type="button" onClick={() => onChange(Math.min(9999, value + 1))} className="grid h-full w-7 place-items-center text-ink-faint hover:text-ink" aria-label="Aumentar"><Plus className="h-3.5 w-3.5" /></button></div>; }
