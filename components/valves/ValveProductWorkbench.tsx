"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  Check,
  FileText,
  Gauge,
  Minus,
  Plus,
  Ruler,
  SlidersHorizontal,
  Wrench,
} from "lucide-react";
import ComparisonSlider from "@/components/fittings/ComparisonSlider";
import InlineQuoteQuantity from "@/components/quote/InlineQuoteQuantity";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import { getFittingMaterialLabel } from "@/lib/fittings-materials";
import type { ThreadStandard } from "@/lib/fittings-catalog";
import {
  VALVE_FAMILIES,
  VALVE_PRESSURE_TABLES,
  VALVE_PRODUCTS,
  formatValveVariant,
  getValvePublishedPressure,
  getValveVariants,
  type ValveProduct,
  type ValveSystem,
  type ValveVariant,
} from "@/lib/valves-catalog";

type TabId = "overview" | "dimensions" | "construction" | "pressure";

const copy = {
  pt: {
    back: "Todas as válvulas",
    family: "Válvulas",
    tabs: { overview: "Visão geral", dimensions: "Dimensões", construction: "Construção", pressure: "Pressão" },
    configure: "Configure para cotar",
    configureBody: "Escolha a conexão, o material e a quantidade.",
    system: "Sistema de medida",
    imperial: "Polegada",
    metric: "Milímetro",
    threadStandard: "Padrão de rosca",
    material: "Material",
    quantity: "Quantidade",
    code: "Código configurado",
    add: "Adicionar à cotação",
    added: "Adicionado à lista",
    product: "Produto",
    drawing: "Desenho técnico",
    compare: "Arraste para comparar produto e desenho técnico",
    related: "Válvulas relacionadas",
    all: "Ver todas as válvulas",
    allMeta: "Voltar ao catálogo",
    dimensionsTitle: "Dimensões publicadas",
    dimensionsBody: "As cotas são apresentadas em polegada e milímetro, preservando os valores das fontes técnicas.",
    size: "Tamanho",
    directAdd: "Adicionar esta configuração",
    constructionTitle: "Construção orientada à função.",
    constructionBody: "Cada família combina geometria, acionamento e terminais de conexão para uma função específica no sistema.",
    pressureTitle: "Envelope de trabalho publicado",
    pressureBody: "A pressão admissível depende do tamanho, material, vedação, temperatura e condição real de serviço.",
    temperature: "Temperatura",
    published: "Pressão publicada",
    catalogReference: "Condição de referência do catálogo",
    pressureNote: "Consulte a Engenharia Skid Power para validar a configuração completa antes da especificação final.",
  },
  en: {
    back: "All valves",
    family: "Valves",
    tabs: { overview: "Overview", dimensions: "Dimensions", construction: "Construction", pressure: "Pressure" },
    configure: "Configure to quote",
    configureBody: "Choose the connection, material and quantity.",
    system: "Measurement system",
    imperial: "Inch",
    metric: "Millimeter",
    threadStandard: "Thread standard",
    material: "Material",
    quantity: "Quantity",
    code: "Configured code",
    add: "Add to quote",
    added: "Added to list",
    product: "Product",
    drawing: "Technical drawing",
    compare: "Drag to compare product and technical drawing",
    related: "Related valves",
    all: "View all valves",
    allMeta: "Back to catalog",
    dimensionsTitle: "Published dimensions",
    dimensionsBody: "Dimensions are shown in inches and millimeters, preserving the technical source values.",
    size: "Size",
    directAdd: "Add this configuration",
    constructionTitle: "Construction driven by function.",
    constructionBody: "Each family combines geometry, actuation and end connections for a specific role in the system.",
    pressureTitle: "Published operating envelope",
    pressureBody: "Allowable pressure depends on size, material, sealing, temperature and the actual service condition.",
    temperature: "Temperature",
    published: "Published pressure",
    catalogReference: "Catalog reference condition",
    pressureNote: "Consult Skid Power Engineering to validate the complete configuration before final specification.",
  },
  es: {
    back: "Todas las válvulas",
    family: "Válvulas",
    tabs: { overview: "Vista general", dimensions: "Dimensiones", construction: "Construcción", pressure: "Presión" },
    configure: "Configure para cotizar",
    configureBody: "Elija la conexión, el material y la cantidad.",
    system: "Sistema de medida",
    imperial: "Pulgada",
    metric: "Milímetro",
    threadStandard: "Estándar de rosca",
    material: "Material",
    quantity: "Cantidad",
    code: "Código configurado",
    add: "Agregar a cotización",
    added: "Agregado a la lista",
    product: "Producto",
    drawing: "Dibujo técnico",
    compare: "Arrastre para comparar producto y dibujo técnico",
    related: "Válvulas relacionadas",
    all: "Ver todas las válvulas",
    allMeta: "Volver al catálogo",
    dimensionsTitle: "Dimensiones publicadas",
    dimensionsBody: "Las cotas se muestran en pulgadas y milímetros, preservando los valores de las fuentes técnicas.",
    size: "Tamaño",
    directAdd: "Agregar esta configuración",
    constructionTitle: "Construcción orientada a la función.",
    constructionBody: "Cada familia combina geometría, accionamiento y conexiones para una función específica en el sistema.",
    pressureTitle: "Rango de trabajo publicado",
    pressureBody: "La presión admisible depende del tamaño, material, sellado, temperatura y condición real de servicio.",
    temperature: "Temperatura",
    published: "Presión publicada",
    catalogReference: "Condición de referencia del catálogo",
    pressureNote: "Consulte a Ingeniería Skid Power para validar la configuración completa antes de la especificación final.",
  },
} as const;

const tabIcons = {
  overview: Wrench,
  dimensions: Ruler,
  construction: Boxes,
  pressure: Gauge,
} satisfies Record<TabId, typeof Wrench>;

const constructionCopy = {
  check: {
    pt: ["Fluxo em um único sentido", "Resposta automática ao retorno", "Três opções de terminal"],
    en: ["One-direction flow", "Automatic reverse-flow response", "Three end-connection options"],
    es: ["Flujo en una sola dirección", "Respuesta automática al retorno", "Tres opciones de conexión"],
  },
  needle: {
    pt: ["Regulagem gradual", "Castelo bipartido", "Terminais dupla anilha ou rosca"],
    en: ["Gradual regulation", "Split-bonnet construction", "Double ferrule or threaded ends"],
    es: ["Regulación gradual", "Bonete dividido", "Conexiones de doble férula o rosca"],
  },
  "ball-s6800": {
    pt: ["Operação abre e fecha", "Esfera flutuante", "Duas vias, angular ou três vias"],
    en: ["On-off operation", "Floating ball design", "Two-way, angle or three-way"],
    es: ["Operación abre y cierra", "Diseño de esfera flotante", "Dos vías, angular o tres vías"],
  },
  "ball-s710": {
    pt: ["Passagem ampliada", "Alavanca de 1/4 de volta", "Aplicação em processo"],
    en: ["Larger flow passage", "Quarter-turn handle", "Process application"],
    es: ["Paso ampliado", "Palanca de cuarto de vuelta", "Aplicación en proceso"],
  },
} as const;

function clampQuantity(value: number) {
  return Math.min(9999, Math.max(1, Math.round(value || 1)));
}

function dimensionUnit(column: string) {
  if (column === "Cv") return "";
  if (column === "D × E") return "· mm";
  return "· in / mm";
}

function formatDimension(value: ValveVariant["dimensions"][string]) {
  if (!value.imperial) return value.metric;
  if (!value.metric || value.imperial === value.metric) return value.imperial;
  return `${value.imperial} / ${value.metric}`;
}

export default function ValveProductWorkbench({ product }: { product: ValveProduct }) {
  const { locale } = useLocale();
  const c = copy[locale];
  const { addItem, decrementItem, getItemQuantity } = useQuote();
  const variants = useMemo(() => getValveVariants(product.code), [product.code]);
  const systems = useMemo(
    () => [...new Set(variants.map((variant) => variant.system))] as ValveSystem[],
    [variants],
  );
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [system, setSystem] = useState<ValveSystem>(
    systems.includes("imperial") ? "imperial" : systems[0],
  );
  const systemVariants = variants.filter((variant) => variant.system === system);
  const [variantId, setVariantId] = useState(systemVariants[0]?.variantId ?? variants[0]?.variantId);
  const selected = variants.find((variant) => variant.variantId === variantId) ?? systemVariants[0] ?? variants[0];
  const [threadStandard, setThreadStandard] = useState<ThreadStandard>(
    product.threadStandards?.[0] ?? "NPT",
  );
  const [material, setMaterial] = useState(product.materials[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const family = VALVE_FAMILIES.find((item) => item.id === product.family)!;
  const publishedPressure = getValvePublishedPressure(product, selected);

  const chooseSystem = (next: ValveSystem) => {
    setSystem(next);
    const nextVariant = variants.find((variant) => variant.system === next);
    if (nextVariant) setVariantId(nextVariant.variantId);
  };

  const addVariant = (variant: ValveVariant, amount = 1) => {
    addItem({
      productCode: product.code,
      variantId: variant.variantId,
      threadStandard: product.connectionType === "threaded" ? threadStandard : undefined,
      material,
      quantity: amount,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const related = VALVE_PRODUCTS.filter((item) => item.code !== product.code)
    .sort((a, b) => Number(b.family === product.family) - Number(a.family === product.family))
    .slice(0, 6);

  return (
    <SiteShell>
      <div className="valve-workbench flex h-full min-h-0 flex-col px-5 pb-4 pt-3 sm:px-9 sm:pb-5 sm:pt-4 lg:px-12">
        <header className="valve-context-row flex shrink-0 flex-col gap-3 border-b border-line pb-3 lg:grid lg:grid-cols-[minmax(330px,430px)_minmax(0,1fr)] lg:items-center lg:gap-8">
          <div className="flex items-center gap-4">
            <Link href="/valves" className="flex shrink-0 items-center gap-2 text-[9px] font-bold uppercase tracking-[0.14em] text-ink-faint transition-colors hover:text-ink">
              <ArrowLeft className="h-3.5 w-3.5" />
              {c.back}
            </Link>
            <span className="hidden h-px w-7 bg-gold sm:block" />
            <span className="hidden text-[9px] font-bold uppercase tracking-[0.13em] text-gold-deep sm:block">
              {family.label[locale]}
            </span>
          </div>

          <nav className="no-scrollbar flex min-w-0 overflow-x-auto" aria-label={c.family}>
            {(Object.keys(c.tabs) as TabId[]).map((tab) => {
              const Icon = tabIcons[tab];
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative flex min-h-10 flex-1 items-center justify-center gap-2 px-3 text-[11px] font-bold whitespace-nowrap transition-colors ${
                    active ? "text-ink" : "text-ink-faint hover:text-ink"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {c.tabs[tab]}
                  {active && <motion.span layoutId="valve-tab" className="absolute inset-x-2 bottom-0 h-0.5 bg-gold" />}
                </button>
              );
            })}
          </nav>
        </header>

        <div className="min-h-0 flex-1">
          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.section
                key="overview"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="valve-overview-grid soft-scroll grid h-full min-h-0 overflow-y-auto pt-3 lg:grid-cols-[minmax(350px,440px)_minmax(0,1fr)] lg:gap-7 lg:overflow-visible"
                data-wheel-lock
              >
                <div className="valve-config-column flex min-h-0 flex-col">
                  <div className="valve-identity shrink-0">
                    <div className="flex items-end gap-3">
                      <h1 className="font-mono text-5xl font-black leading-none text-ink lg:text-[58px]">{product.code}</h1>
                      <p className="pb-1.5 text-base font-extrabold leading-tight text-ink lg:text-lg">{product.name[locale]}</p>
                    </div>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-soft">{product.description[locale]}</p>
                  </div>

                  <div className="mt-3 h-[300px] shrink-0 lg:hidden">
                    <ComparisonSlider
                      productLabel={c.product}
                      technicalLabel={c.drawing}
                      ariaLabel={c.compare}
                      productImage={product.productImage}
                      technicalImage={product.drawingImage}
                      scale={1.02}
                    />
                  </div>

                  <div className="valve-config-card mt-3 border border-line bg-surface-card p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-extrabold text-ink">{c.configure}</p>
                        <p className="mt-1 text-[10px] text-ink-faint">{c.configureBody}</p>
                      </div>
                      <SlidersHorizontal className="h-4 w-4 shrink-0 text-gold" />
                    </div>

                    {systems.length > 1 && (
                      <div className="mt-3">
                        <FieldLabel>{c.system}</FieldLabel>
                        <div className="mt-1 grid grid-cols-2 rounded-md bg-surface p-0.5">
                          {systems.map((item) => (
                            <button
                              key={item}
                              type="button"
                              onClick={() => chooseSystem(item)}
                              className={`h-8 rounded-[4px] text-xs font-bold transition-colors ${
                                system === item ? "bg-surface-card text-ink shadow-sm" : "text-ink-faint"
                              }`}
                            >
                              {c[item]}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className={`mt-3 grid gap-2 ${product.connectionType === "threaded" ? "grid-cols-2" : "grid-cols-[1fr_1fr]"}`}>
                      <label>
                        <FieldLabel>{product.primaryLabel[locale]}</FieldLabel>
                        <select
                          value={selected.variantId}
                          onChange={(event) => setVariantId(event.target.value)}
                          className="mt-1 h-10 w-full rounded-md border border-line bg-surface-card px-3 text-sm font-bold text-ink outline-none focus:border-gold"
                        >
                          {systemVariants.map((variant) => (
                            <option key={variant.variantId} value={variant.variantId}>
                              {variant.size}{variant.system === "metric" ? " mm" : ""}
                            </option>
                          ))}
                        </select>
                      </label>

                      {product.connectionType === "threaded" ? (
                        <div>
                          <FieldLabel>{c.threadStandard}</FieldLabel>
                          <div className="mt-1 flex h-10 items-center rounded-md border border-line bg-surface px-3">
                            <strong className="font-mono text-xs font-black text-ink">NPT</strong>
                          </div>
                        </div>
                      ) : (
                        <label>
                          <FieldLabel>{c.material}</FieldLabel>
                          <select
                            value={material}
                            onChange={(event) => setMaterial(event.target.value as typeof material)}
                            className="mt-1 h-10 w-full rounded-md border border-line bg-surface-card px-3 text-xs font-bold text-ink outline-none focus:border-gold"
                          >
                            {product.materials.map((item) => (
                              <option key={item} value={item}>{getFittingMaterialLabel(item, locale)}</option>
                            ))}
                          </select>
                        </label>
                      )}
                    </div>

                    {product.connectionType === "threaded" && (
                      <label className="mt-3 block">
                        <FieldLabel>{c.material}</FieldLabel>
                        <select
                          value={material}
                          onChange={(event) => setMaterial(event.target.value as typeof material)}
                          className="mt-1 h-10 w-full rounded-md border border-line bg-surface-card px-3 text-xs font-bold text-ink outline-none focus:border-gold"
                        >
                          {product.materials.map((item) => (
                            <option key={item} value={item}>{getFittingMaterialLabel(item, locale)}</option>
                          ))}
                        </select>
                      </label>
                    )}

                    <div className="valve-pressure-readout mt-3 flex items-center justify-between gap-4 border-y border-line py-2.5">
                      <span>
                        <FieldLabel>{c.published}</FieldLabel>
                        <span className="mt-0.5 block text-[9px] text-ink-faint">{c.catalogReference}</span>
                      </span>
                      <strong className="text-right font-mono text-[13px] font-black text-ink">
                        {publishedPressure}
                      </strong>
                    </div>

                    <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 border-t border-line pt-3">
                      <div className="min-w-0">
                        <FieldLabel>{c.code}</FieldLabel>
                        <strong className="mt-1 block truncate font-mono text-[15px] font-black text-ink">
                          {formatValveVariant(selected, threadStandard)}
                        </strong>
                      </div>
                      <div>
                        <FieldLabel>{c.quantity}</FieldLabel>
                        <Quantity value={quantity} onChange={setQuantity} label={c.quantity} />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => addVariant(selected, quantity)}
                      className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-strong text-sm font-extrabold text-white transition-colors hover:bg-gold hover:text-black"
                    >
                      {added ? <Check className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                      {added ? c.added : c.add}
                    </button>
                  </div>
                </div>

                <div className="valve-product-stage hidden min-h-0 lg:block">
                  <ComparisonSlider
                    productLabel={c.product}
                    technicalLabel={c.drawing}
                    ariaLabel={c.compare}
                    productImage={product.productImage}
                    technicalImage={product.drawingImage}
                    scale={1.13}
                  />
                </div>
              </motion.section>
            )}

            {activeTab === "dimensions" && (
              <motion.section
                key="dimensions"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="valve-technical-panel grid h-full min-h-0 gap-4 pt-4 lg:grid-cols-[minmax(250px,0.34fr)_minmax(0,1fr)]"
              >
                <TechnicalIntro product={product} title={c.dimensionsTitle} body={c.dimensionsBody} locale={locale} />
                <div className="flex min-h-0 flex-col border border-line bg-surface-card">
                  {systems.length > 1 && (
                    <div className="flex shrink-0 items-center gap-2 border-b border-line px-3 py-2">
                      {systems.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => chooseSystem(item)}
                          className={`rounded-md px-3 py-1.5 text-[10px] font-bold ${
                            system === item ? "bg-strong text-white" : "text-ink-faint hover:bg-surface"
                          }`}
                        >
                          {c[item]}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="soft-scroll min-h-0 flex-1 overflow-auto" data-wheel-lock>
                    <table className="w-full min-w-[720px] border-collapse text-left">
                      <thead className="sticky top-0 z-10 bg-strong text-white">
                        <tr>
                          <th className="px-3 py-2.5 text-[9px] uppercase tracking-[0.1em]">{c.size}</th>
                          {product.dimensionColumns.map((column) => (
                            <th key={column} className="px-3 py-2.5 text-[9px] uppercase tracking-[0.1em]">
                              {column} <span className="text-white/45">{dimensionUnit(column)}</span>
                            </th>
                          ))}
                          <th className="w-24 px-2 py-2.5" />
                        </tr>
                      </thead>
                      <tbody>
                        {systemVariants.map((variant) => {
                          const addedQuantity = getItemQuantity({
                            variantId: variant.variantId,
                            threadStandard:
                              product.connectionType === "threaded"
                                ? threadStandard
                                : undefined,
                            material,
                          });
                          return (
                          <tr key={variant.variantId} className="border-b border-line text-xs text-ink transition-colors hover:bg-gold-wash">
                            <td className="px-3 py-2.5 font-mono font-black">
                              {variant.size}{variant.system === "metric" ? " mm" : ""}
                            </td>
                            {product.dimensionColumns.map((column) => {
                              const value = variant.dimensions[column];
                              return (
                                <td key={column} className="px-3 py-2.5 font-mono text-[11px]">
                                  {value ? formatDimension(value) : "—"}
                                </td>
                              );
                            })}
                            <td className="px-2 py-1.5 text-right">
                              <InlineQuoteQuantity
                                quantity={addedQuantity}
                                itemLabel={formatValveVariant(variant, threadStandard)}
                                onIncrement={() => addVariant(variant)}
                                onDecrement={() =>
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
                            </td>
                          </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === "construction" && (
              <motion.section
                key="construction"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="valve-construction-grid grid h-full min-h-0 gap-5 pt-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,1.1fr)]"
              >
                <div className="flex min-h-0 flex-col justify-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gold-deep">{family.label[locale]}</p>
                  <h2 className="mt-3 max-w-xl text-3xl font-bold leading-[1.05] text-ink lg:text-5xl">{c.constructionTitle}</h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">{c.constructionBody}</p>
                  <div className="mt-6 divide-y divide-line border-y border-line">
                    {constructionCopy[product.family][locale].map((item, index) => (
                      <div key={item} className="grid grid-cols-[34px_1fr] items-center py-3">
                        <span className="font-mono text-xs font-black text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
                        <strong className="text-sm text-ink">{item}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-xs">
                    <Fact label={product.primaryLabel[locale]} value={product.connectionType === "threaded" ? product.threadStandards?.join(" · ") ?? "NPT" : systems.map((item) => c[item]).join(" · ")} />
                    <Fact label={c.material} value={product.materials.map((item) => getFittingMaterialLabel(item, locale)).join(" · ")} />
                    <Fact label={c.family} value={family.label[locale]} />
                    <Fact label={c.published} value={product.application[locale]} />
                  </div>
                </div>
                <div className="relative min-h-[260px] overflow-hidden">
                  <Image src={product.productImage} alt={product.name[locale]} fill sizes="50vw" className="object-contain scale-[1.08]" />
                </div>
              </motion.section>
            )}

            {activeTab === "pressure" && (
              <motion.section
                key="pressure"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="valve-pressure-grid grid h-full min-h-0 gap-5 pt-4 lg:grid-cols-[minmax(270px,0.42fr)_minmax(0,1fr)]"
              >
                <div className="flex min-h-0 flex-col justify-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gold-deep">{product.code} · {family.label[locale]}</p>
                  <h2 className="mt-3 text-3xl font-bold leading-tight text-ink lg:text-5xl">{c.pressureTitle}</h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-soft">{c.pressureBody}</p>
                  <div className="mt-5 border-l-2 border-gold pl-4 text-xs leading-relaxed text-ink-faint">{c.pressureNote}</div>
                </div>
                <PressureTable product={product} variants={variants} locale={locale} labels={c} />
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        <section className="valve-related-section shrink-0 pt-3">
          <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-ink-faint">{c.related}</p>
          <div className="valve-related-grid no-scrollbar flex gap-2 overflow-x-auto" data-wheel-lock>
            {related.map((item) => (
              <Link key={item.code} href={`/valves/${item.slug}`} className="group relative h-[92px] min-w-[150px] flex-1 overflow-hidden rounded-md border border-line bg-strong lg:h-[112px]">
                <Image src={item.blackImage} alt={item.name[locale]} fill sizes="180px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-2.5">
                  <strong className="font-mono text-xs font-black text-gold-bright">{item.code}</strong>
                  <span className="mt-0.5 block truncate text-[10px] font-bold text-white">{item.name[locale]}</span>
                </span>
              </Link>
            ))}
            <Link href="/valves" className="flex h-[92px] min-w-[190px] flex-[1.35] items-center justify-between gap-3 rounded-md border border-gold/55 bg-gold-wash px-4 text-ink lg:h-[112px]">
              <span>
                <strong className="block text-sm font-extrabold">{c.all}</strong>
                <span className="mt-1 block text-[9px] text-ink-faint">{c.allMeta}</span>
              </span>
              <ArrowRight className="h-5 w-5 text-gold-deep" />
            </Link>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <span className="block text-[8px] font-bold uppercase tracking-[0.13em] text-ink-faint">{children}</span>;
}

function Quantity({ value, onChange, label }: { value: number; onChange: (value: number) => void; label: string }) {
  return (
    <div className="mt-1 grid h-9 grid-cols-[30px_38px_30px] overflow-hidden rounded-md border border-line bg-surface-card">
      <button type="button" onClick={() => onChange(clampQuantity(value - 1))} aria-label={`${label} - 1`} className="grid place-items-center text-ink-faint hover:bg-surface hover:text-ink">
        <Minus className="h-3.5 w-3.5" />
      </button>
      <input
        value={value}
        onChange={(event) => onChange(clampQuantity(Number(event.target.value)))}
        inputMode="numeric"
        aria-label={label}
        className="w-full border-x border-line bg-transparent text-center font-mono text-xs font-black text-ink outline-none"
      />
      <button type="button" onClick={() => onChange(clampQuantity(value + 1))} aria-label={`${label} + 1`} className="grid place-items-center text-ink-faint hover:bg-surface hover:text-ink">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function TechnicalIntro({ product, title, body, locale }: { product: ValveProduct; title: string; body: string; locale: "pt" | "en" | "es" }) {
  return (
    <div className="flex min-h-0 flex-col">
      <p className="font-mono text-4xl font-black text-ink">{product.code}</p>
      <h2 className="mt-2 text-2xl font-bold leading-tight text-ink">{title}</h2>
      <p className="mt-3 text-xs leading-relaxed text-ink-soft">{body}</p>
      <div className="technical-drawing-surface relative mt-4 min-h-[180px] flex-1 overflow-hidden rounded-md">
        <Image src={product.drawingImage} alt={product.name[locale]} fill sizes="30vw" className="object-contain p-3" />
      </div>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-line pt-2">
      <span className="block text-[8px] font-bold uppercase tracking-[0.11em] text-ink-faint">{label}</span>
      <strong className="mt-1 block text-xs leading-snug text-ink">{value}</strong>
    </div>
  );
}

function PressureTable({
  product,
  variants,
  locale,
  labels,
}: {
  product: ValveProduct;
  variants: ValveVariant[];
  locale: "pt" | "en" | "es";
  labels: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
}) {
  const rows =
    product.pressureProfile === "s99"
      ? VALVE_PRESSURE_TABLES.s99
      : product.pressureProfile === "s6800"
        ? VALVE_PRESSURE_TABLES.s6800
        : product.pressureProfile === "s400"
          ? variants.map((variant) => ({
              temperature: `${formatValveVariant(variant)} · 37 °C`,
              pressure: variant.pressure ?? "—",
            }))
          : [{ temperature: locale === "en" ? "Published maximum" : locale === "es" ? "Máximo publicado" : "Máximo publicado", pressure: "6000 psig · 413 bar" }];

  const basis =
    product.pressureProfile === "s99"
      ? "316 SS"
      : product.pressureProfile === "s6800"
        ? "316 SS · vedação PEEK"
        : product.pressureProfile === "s400"
          ? "100 °F · 37 °C"
          : "Catálogo S710";

  return (
    <div className="flex min-h-0 flex-col border border-line bg-surface-card">
      <div className="flex shrink-0 items-center justify-between border-b border-line px-4 py-3">
        <div>
          <p className="text-xs font-extrabold text-ink">{labels.published}</p>
          <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-ink-faint">{basis}</p>
        </div>
        <Gauge className="h-4 w-4 text-gold" />
      </div>
      <div className="soft-scroll min-h-0 flex-1 overflow-auto" data-wheel-lock>
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 bg-strong text-white">
            <tr>
              <th className="px-4 py-2.5 text-[9px] uppercase tracking-[0.1em]">{labels.temperature}</th>
              <th className="px-4 py-2.5 text-[9px] uppercase tracking-[0.1em]">{labels.published}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.temperature}-${row.pressure}`} className="border-b border-line">
                <td className="px-4 py-3 font-mono text-xs font-bold text-ink">{row.temperature}</td>
                <td className="px-4 py-3 font-mono text-xs text-ink-soft">{row.pressure}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
