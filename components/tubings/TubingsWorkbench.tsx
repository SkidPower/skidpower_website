"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, FileDown, FileText, Gauge, Minus, Plus, Ruler, ShieldCheck } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import {
  formatTubingVariant,
  getTubingVariants,
  TUBING_PRESSURE_TABLES,
  type TubingSystem,
} from "@/lib/tubings-catalog";

type TabId = "overview" | "pressure" | "specification";

const copy = {
  pt: {
    context: "Produtos / Instrumentação",
    title: "TU1",
    family: "ASTM A269",
    tabs: { overview: "Visão geral", pressure: "Dimensões e pressão", specification: "Especificação" },
    eyebrow: "Fornecimento em barras de 6 m",
    headline: "Tubing sem costura.",
    body: "Selecione o diâmetro externo e a espessura de parede publicados para compor uma solicitação técnica precisa.",
    configure: "Configure para cotar",
    system: "Sistema de medida",
    inch: "Polegada",
    metric: "Milímetro",
    od: "Tubo OD",
    wall: "Espessura de parede",
    material: "Material",
    imageTitle: "Tubing sem costura",
    imageMeta: "ASTM A269 · barras completas de 6 m",
    catalog: "Ver catálogo",
    pressure: "Pressão publicada",
    quantity: "Barras de 6 m",
    supply: "Fornecimento padrão",
    supplyValue: "1 unidade = 1 barra completa de 6 m",
    resolved: "Código configurado",
    add: "Adicionar à cotação",
    added: "Adicionado",
    openQuote: "Abrir lista",
    tableTitle: "Combinações publicadas",
    tableBody: "Escolha uma célula de pressão para levar a mesma combinação ao configurador.",
    odColumn: "Tubo OD",
    standardTitle: "Especificação clara, fornecimento definido.",
    standardBody: "TU1 identifica o produto Skid Power. A seleção combina diâmetro externo, espessura de parede e pressão publicada para tubos de aço inoxidável ASTM A269.",
    facts: [
      ["Produto", "TU1"],
      ["Norma de referência", "ASTM A269"],
      ["Seleção", "OD + espessura de parede"],
      ["Fornecimento", "Barras completas de 6 m; acabamento e certificados confirmados na proposta"],
    ],
    note: "A pressão admissível do sistema depende do material, temperatura, condição de serviço e do componente de menor classificação.",
  },
  en: {
    context: "Products / Instrumentation",
    title: "TU1",
    family: "ASTM A269",
    tabs: { overview: "Overview", pressure: "Dimensions & pressure", specification: "Specification" },
    eyebrow: "Supplied in 6 m bars",
    headline: "Seamless tubing.",
    body: "Select the published outside diameter and wall thickness to prepare a precise technical request.",
    configure: "Configure to quote",
    system: "Measurement system",
    inch: "Inch",
    metric: "Millimeter",
    od: "Tube OD",
    wall: "Wall thickness",
    material: "Material",
    imageTitle: "Seamless tubing",
    imageMeta: "ASTM A269 · complete 6 m bars",
    catalog: "View catalog",
    pressure: "Published pressure",
    quantity: "6 m bars",
    supply: "Standard supply",
    supplyValue: "1 unit = one complete 6 m bar",
    resolved: "Configured code",
    add: "Add to quote",
    added: "Added",
    openQuote: "Open list",
    tableTitle: "Published combinations",
    tableBody: "Select a pressure cell to load the same combination in the configurator.",
    odColumn: "Tube OD",
    standardTitle: "Clear specification, defined supply.",
    standardBody: "TU1 identifies the Skid Power product. Selection combines outside diameter, wall thickness and published pressure for ASTM A269 stainless steel tubing.",
    facts: [
      ["Product", "TU1"],
      ["Reference standard", "ASTM A269"],
      ["Selection", "OD + wall thickness"],
      ["Supply", "Complete 6 m bars; finish and certificates confirmed in the proposal"],
    ],
    note: "Allowable system pressure depends on material, temperature, service condition and the lowest-rated component.",
  },
  es: {
    context: "Productos / Instrumentación",
    title: "TU1",
    family: "ASTM A269",
    tabs: { overview: "Vista general", pressure: "Dimensiones y presión", specification: "Especificación" },
    eyebrow: "Suministro en barras de 6 m",
    headline: "Tubing sin costura.",
    body: "Seleccione el diámetro exterior y el espesor de pared publicados para preparar una solicitud técnica precisa.",
    configure: "Configure para cotizar",
    system: "Sistema de medida",
    inch: "Pulgada",
    metric: "Milímetro",
    od: "Tubo OD",
    wall: "Espesor de pared",
    material: "Material",
    imageTitle: "Tubing sin costura",
    imageMeta: "ASTM A269 · barras completas de 6 m",
    catalog: "Ver catálogo",
    pressure: "Presión publicada",
    quantity: "Barras de 6 m",
    supply: "Suministro estándar",
    supplyValue: "1 unidad = 1 barra completa de 6 m",
    resolved: "Código configurado",
    add: "Agregar a cotización",
    added: "Agregado",
    openQuote: "Abrir lista",
    tableTitle: "Combinaciones publicadas",
    tableBody: "Seleccione una celda de presión para cargar la misma combinación en el configurador.",
    odColumn: "Tubo OD",
    standardTitle: "Especificación clara, suministro definido.",
    standardBody: "TU1 identifica el producto Skid Power. La selección combina diámetro exterior, espesor de pared y presión publicada para tubos de acero inoxidable ASTM A269.",
    facts: [
      ["Producto", "TU1"],
      ["Norma de referencia", "ASTM A269"],
      ["Selección", "OD + espesor de pared"],
      ["Suministro", "Barras completas de 6 m; acabado y certificados confirmados en la propuesta"],
    ],
    note: "La presión admisible depende del material, temperatura, condición de servicio y del componente de menor clasificación.",
  },
} as const;

const tabs: TabId[] = ["overview", "pressure", "specification"];

export default function TubingsWorkbench() {
  const { locale } = useLocale();
  const { addItem } = useQuote();
  const c = copy[locale];
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [system, setSystem] = useState<TubingSystem>("imperial");
  const [selectedId, setSelectedId] = useState(getTubingVariants("imperial")[0].variantId);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const variants = useMemo(() => getTubingVariants(system), [system]);
  const selected = variants.find((variant) => variant.variantId === selectedId) ?? variants[0];
  const odOptions = [...new Set(variants.map((variant) => variant.outerDiameter))];
  const wallOptions = variants.filter((variant) => variant.outerDiameter === selected.outerDiameter);

  const chooseSystem = (nextSystem: TubingSystem) => {
    const first = getTubingVariants(nextSystem)[0];
    setSystem(nextSystem);
    setSelectedId(first.variantId);
  };

  const chooseOd = (od: string) => {
    const first = variants.find((variant) => variant.outerDiameter === od);
    if (first) setSelectedId(first.variantId);
  };

  const addSelected = () => {
    addItem({
      productCode: "TU1",
      variantId: selected.variantId,
      material: "stainless-a269",
      quantity,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <SiteShell>
      <div className="tubings-workbench flex h-full min-h-0 flex-col px-5 pb-4 pt-3 sm:px-9 sm:pb-6 sm:pt-4 lg:px-12">
        <header className="tubings-header grid shrink-0 gap-3 border-b border-line pb-3 lg:grid-cols-[minmax(280px,420px)_minmax(0,1fr)] lg:items-end lg:gap-8">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink-faint">{c.context}</p>
            <div className="mt-1.5 flex items-baseline gap-3">
              <h1 className="text-3xl font-bold leading-none text-ink sm:text-[40px]">{c.title}</h1>
              <span className="hidden border-l border-gold pl-3 text-xs font-semibold text-gold-deep sm:inline">{c.family}</span>
            </div>
          </div>
          <div role="tablist" aria-label={c.title} className="no-scrollbar flex min-w-0 max-w-full overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`relative min-h-9 flex-1 whitespace-nowrap px-3 text-xs font-semibold sm:px-4 ${
                  activeTab === tab ? "text-ink" : "text-ink-faint hover:text-ink"
                }`}
              >
                {c.tabs[tab]}
                <span className={`absolute inset-x-3 bottom-0 h-0.5 ${activeTab === tab ? "bg-gold" : "bg-transparent"}`} />
              </button>
            ))}
          </div>
        </header>

        <div className="min-h-0 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === "overview" && (
              <motion.section
                key="overview"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="tubings-overview grid h-full min-h-0 gap-5 py-4 lg:grid-cols-[minmax(360px,0.86fr)_minmax(520px,1.14fr)]"
              >
                <div className="tubings-overview-copy flex min-h-0 flex-col justify-center">
                  <div className="flex w-full items-end justify-between gap-5">
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.eyebrow}</p>
                      <h2 className="tubings-headline mt-2 text-[clamp(34px,3.8vw,58px)] font-bold leading-[0.94] text-ink">{c.headline}</h2>
                    </div>
                    <a
                      href="/assets/catalogs/Skid-Power-Tubings-TU1-ASTM-A269.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="mb-1 ml-auto inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md border border-line bg-surface-card px-3 text-xs font-bold text-ink transition-colors hover:border-gold hover:text-gold-deep"
                    >
                      <FileDown className="h-4 w-4" />
                      {c.catalog}
                    </a>
                  </div>
                  <p className="tubings-body mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">{c.body}</p>

                  <div className="tubings-config mt-5 border border-line bg-surface-card p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <strong className="text-sm text-ink">{c.configure}</strong>
                      <span className="rounded-sm bg-gold-wash px-2 py-1 text-[9px] font-black uppercase tracking-[0.1em] text-gold-deep">6 m</span>
                    </div>
                    <label className="block">
                      <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint">{c.system}</span>
                      <span className="mt-1 grid grid-cols-2 rounded-md bg-surface p-1">
                        {(["imperial", "metric"] as const).map((value) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => chooseSystem(value)}
                            className={`min-h-8 rounded-sm text-xs font-semibold ${
                              system === value ? "bg-surface-card text-ink shadow-sm" : "text-ink-faint"
                            }`}
                          >
                            {value === "imperial" ? c.inch : c.metric}
                          </button>
                        ))}
                      </span>
                    </label>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <label>
                        <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint">{c.od}</span>
                        <select value={selected.outerDiameter} onChange={(event) => chooseOd(event.target.value)} className="mt-1 h-10 w-full border border-line bg-surface px-3 text-sm font-semibold text-ink outline-none focus:border-gold">
                          {odOptions.map((od) => <option key={od}>{od}</option>)}
                        </select>
                      </label>
                      <label>
                        <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint">{c.wall}</span>
                        <select value={selected.variantId} onChange={(event) => setSelectedId(event.target.value)} className="mt-1 h-10 w-full border border-line bg-surface px-3 text-sm font-semibold text-ink outline-none focus:border-gold">
                          {wallOptions.map((variant) => <option key={variant.variantId} value={variant.variantId}>{variant.wallThickness}</option>)}
                        </select>
                      </label>
                    </div>
                    <div className="tubings-supply-band mt-3 flex items-center justify-between gap-4 rounded-md border border-gold/55 bg-gold-wash px-3 py-2">
                      <span className="text-[8px] font-black uppercase tracking-[0.13em] text-gold-deep">{c.supply}</span>
                      <strong className="text-right text-[11px] font-extrabold text-ink">{c.supplyValue}</strong>
                    </div>
                    <div className="mt-3 grid grid-cols-[1fr_auto] items-start gap-3 border-t border-line pt-3">
                      <div className="min-w-0">
                        <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint">{c.pressure}</span>
                        <strong className="mt-1 flex h-10 items-center text-[15px] font-extrabold text-ink">{selected.workingPressure} {selected.pressureUnit}</strong>
                      </div>
                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint">{c.quantity}</span>
                        <TubingQuantity value={quantity} onChange={setQuantity} label={c.quantity} />
                      </div>
                    </div>
                    <div className="mt-3 min-w-0">
                      <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint">{c.resolved}</span>
                      <strong className="mt-1 block truncate font-mono text-[15px] font-extrabold leading-snug text-ink">{formatTubingVariant(selected)}</strong>
                    </div>
                    <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
                      <button type="button" onClick={addSelected} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-strong px-4 text-xs font-bold text-white hover:bg-gold hover:text-black">
                        {added ? <Check className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                        {added ? c.added : c.add}
                      </button>
                      <Link href="/quote" className="inline-flex min-h-10 items-center justify-center rounded-md border border-line px-3 text-xs font-bold text-ink hover:border-gold">{c.openQuote}</Link>
                    </div>
                  </div>
                </div>

                <figure className="tubings-image-stage relative min-h-0 overflow-hidden bg-[#070809]">
                  <Image src="/assets/tubings.png" alt={c.headline} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-center" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent p-5 text-white">
                    <strong className="block text-xl">{c.imageTitle}</strong>
                    <span className="mt-1 block text-xs text-white/65">{c.imageMeta}</span>
                  </span>
                </figure>
              </motion.section>
            )}

            {activeTab === "pressure" && (
              <PressurePanel
                key="pressure"
                locale={locale}
                system={system}
                onSystem={chooseSystem}
                onSelect={(variantId) => {
                  setSelectedId(variantId);
                  setActiveTab("overview");
                }}
              />
            )}

            {activeTab === "specification" && (
              <motion.section key="specification" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid h-full min-h-0 gap-6 py-5 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="flex flex-col justify-center">
                  <ShieldCheck className="h-7 w-7 text-gold" />
                  <h2 className="mt-4 max-w-xl text-[clamp(34px,4vw,60px)] font-bold leading-[0.95] text-ink">{c.standardTitle}</h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">{c.standardBody}</p>
                  <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-ink-faint">{c.note}</p>
                </div>
                <div className="flex min-h-0 flex-col justify-center border-y border-line">
                  {c.facts.map(([label, value], index) => (
                    <div key={label} className="grid grid-cols-[40px_minmax(120px,0.55fr)_1fr] items-center gap-4 border-b border-line py-4 last:border-b-0">
                      <span className="font-mono text-xs font-bold text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
                      <strong className="text-sm text-ink">{label}</strong>
                      <span className="text-sm leading-relaxed text-ink-soft">{value}</span>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SiteShell>
  );
}

function TubingQuantity({ value, onChange, label }: { value: number; onChange: (value: number) => void; label: string }) {
  return (
    <div className="mt-1 flex h-10 w-[108px] items-center border border-line bg-surface">
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} className="grid h-full w-8 place-items-center text-ink-faint transition-colors hover:text-ink" aria-label="Diminuir">
        <Minus className="h-3.5 w-3.5" />
      </button>
      <input value={value} onChange={(event) => onChange(Math.min(9999, Math.max(1, Number(event.target.value) || 1)))} inputMode="numeric" aria-label={label} className="h-full min-w-0 flex-1 border-x border-line bg-transparent text-center font-mono text-xs font-bold text-ink outline-none focus:bg-gold-wash" />
      <button type="button" onClick={() => onChange(Math.min(9999, value + 1))} className="grid h-full w-8 place-items-center text-ink-faint transition-colors hover:text-ink" aria-label="Aumentar">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function PressurePanel({
  locale,
  system,
  onSystem,
  onSelect,
}: {
  locale: "pt" | "en" | "es";
  system: TubingSystem;
  onSystem: (system: TubingSystem) => void;
  onSelect: (variantId: string) => void;
}) {
  const c = copy[locale];
  const table = TUBING_PRESSURE_TABLES[system];
  const variants = getTubingVariants(system);

  return (
    <motion.section initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex h-full min-h-0 flex-col py-4">
      <div className="flex shrink-0 items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">{c.tableTitle}</h2>
          <p className="mt-1 text-xs text-ink-soft">{c.tableBody}</p>
        </div>
        <div className="grid shrink-0 grid-cols-2 rounded-md bg-surface p-1">
          {(["imperial", "metric"] as const).map((value) => (
            <button key={value} type="button" onClick={() => onSystem(value)} className={`min-h-8 px-4 text-xs font-semibold ${system === value ? "bg-surface-card text-ink shadow-sm" : "text-ink-faint"}`}>
              {value === "imperial" ? c.inch : c.metric}
            </button>
          ))}
        </div>
      </div>
      <div className="soft-scroll mt-4 min-h-0 flex-1 overflow-auto border border-line" data-wheel-lock>
        <table className="min-w-[820px] w-full border-collapse text-left text-xs">
          <thead className="sticky top-0 z-10 bg-strong text-white">
            <tr>
              <th className="px-4 py-3">{c.odColumn}</th>
              {table.columns.map((column) => <th key={column} className="px-3 py-3 text-center">{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]} className="border-b border-line last:border-b-0">
                <th className="bg-surface px-4 py-3 font-mono text-ink">{row[0]}</th>
                {table.columns.map((wall, index) => {
                  const pressure = row[index + 1];
                  const variant = variants.find((item) => item.outerDiameter === row[0] && item.wallThickness === wall);
                  return (
                    <td key={wall} className="border-l border-line p-1.5 text-center">
                      {pressure && variant ? (
                        <button type="button" onClick={() => onSelect(variant.variantId)} className="group inline-flex min-h-8 w-full items-center justify-center gap-1.5 rounded-sm px-2 font-mono font-bold text-ink hover:bg-gold-wash hover:text-gold-deep">
                          {pressure}
                          <Plus className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                        </button>
                      ) : <span className="text-ink-faint">—</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex shrink-0 items-center gap-4 text-[10px] text-ink-faint">
        <span className="inline-flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5 text-gold" />{table.unit}</span>
        <span className="inline-flex items-center gap-1.5"><Ruler className="h-3.5 w-3.5 text-gold" />{system === "imperial" ? c.inch : c.metric}</span>
        <span>{c.note}</span>
      </div>
    </motion.section>
  );
}
