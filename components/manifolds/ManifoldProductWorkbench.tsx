"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleGauge,
  FileText,
  Gauge,
  Layers3,
  Minus,
  Plus,
  Ruler,
  Settings2,
} from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import {
  getFittingMaterialLabel,
  type FittingMaterial,
} from "@/lib/fittings-materials";
import {
  formatManifoldVariant,
  getManifoldConnectionOption,
  getManifoldPackingLabel,
  getManifoldTipLabel,
  getManifoldVariants,
  MANIFOLD_FAMILIES,
  MANIFOLD_PRESSURE,
  MANIFOLD_PRODUCTS,
  type ManifoldPacking,
  type ManifoldProduct,
  type ManifoldTip,
} from "@/lib/manifolds-catalog";

type TabId = "overview" | "dimensions" | "construction" | "pressure";

const copy = {
  pt: {
    back: "Todos os manifolds",
    tabs: {
      overview: "Visão geral",
      dimensions: "Dimensões",
      construction: "Construção",
      pressure: "Pressão",
    },
    configure: "Configure para cotar",
    configuration: "Conexões",
    material: "Material",
    packing: "Gaxeta",
    tip: "Ponta da haste",
    process: "Processo",
    instrument: "Instrumento",
    drain: "Dreno / alívio",
    quantity: "Quantidade",
    resolved: "Código configurado",
    add: "Adicionar à cotação",
    added: "Adicionado",
    openQuote: "Abrir lista",
    mounting: "Montagem",
    remote: "Remota · pipe-to-pipe",
    direct: "Direta · pipe-to-flange",
    ways: "vias",
    related: "Outros manifolds",
    all: "Ver todos os manifolds",
    catalog: "Voltar ao catálogo",
    dimensionsTitle: "Desenho dimensional registrado.",
    dimensionsBody: "O desenho concentra as cotas publicadas para esta construção. As interfaces abaixo acompanham a configuração selecionada.",
    interfaceTitle: "Interfaces da configuração",
    function: "Função",
    valves: "Arranjo de válvulas",
    isolate: "Isolamento",
    equalize: "Equalização",
    bleed: "Alívio",
    constructionTitle: "Fluxo planejado em um único corpo.",
    constructionBody: "A arquitetura combina válvulas agulha para isolar, equalizar e aliviar o instrumento conforme o número de vias.",
    selectionTitle: "Seleção construtiva",
    materialBody: "Inox 316L como seleção inicial; materiais especiais são definidos com a engenharia.",
    packingBody: "PTFE para serviço geral ou Grafoil para condições de temperatura elevada.",
    tipBody: "Ponta Vee ou esférica conforme o comportamento de fechamento requerido.",
    pressureTitle: "Pressão de trabalho publicada",
    pressureBody: "Use este valor como referência inicial. A pressão admissível final é a do componente de menor classificação no conjunto.",
    verify: "A confirmar na proposta",
    technicalNote: "Material, gaxeta, temperatura, interfaces e fluido precisam ser avaliados em conjunto.",
  },
  en: {
    back: "All manifolds",
    tabs: {
      overview: "Overview",
      dimensions: "Dimensions",
      construction: "Construction",
      pressure: "Pressure",
    },
    configure: "Configure to quote",
    configuration: "Connections",
    material: "Material",
    packing: "Packing",
    tip: "Stem tip",
    process: "Process",
    instrument: "Instrument",
    drain: "Drain / bleed",
    quantity: "Quantity",
    resolved: "Configured code",
    add: "Add to quote",
    added: "Added",
    openQuote: "Open list",
    mounting: "Mounting",
    remote: "Remote · pipe-to-pipe",
    direct: "Direct · pipe-to-flange",
    ways: "way",
    related: "Other manifolds",
    all: "View all manifolds",
    catalog: "Back to catalog",
    dimensionsTitle: "Registered dimensional drawing.",
    dimensionsBody: "The drawing preserves the published dimensions for this construction. The interfaces below follow the selected configuration.",
    interfaceTitle: "Configuration interfaces",
    function: "Function",
    valves: "Valve arrangement",
    isolate: "Isolation",
    equalize: "Equalization",
    bleed: "Bleed",
    constructionTitle: "Planned flow in one body.",
    constructionBody: "The architecture combines needle valves to isolate, equalize and bleed the instrument according to the number of ways.",
    selectionTitle: "Construction selection",
    materialBody: "316L stainless steel is the initial selection; special materials are defined with engineering.",
    packingBody: "PTFE for general service or Grafoil for elevated-temperature conditions.",
    tipBody: "Vee or ball tip according to the required shutoff behavior.",
    pressureTitle: "Published working pressure",
    pressureBody: "Use this value as an initial reference. Final allowable pressure is limited by the lowest-rated component in the assembly.",
    verify: "To be confirmed in the proposal",
    technicalNote: "Material, packing, temperature, interfaces and fluid must be evaluated together.",
  },
  es: {
    back: "Todos los manifolds",
    tabs: {
      overview: "Vista general",
      dimensions: "Dimensiones",
      construction: "Construcción",
      pressure: "Presión",
    },
    configure: "Configure para cotizar",
    configuration: "Conexiones",
    material: "Material",
    packing: "Empaquetadura",
    tip: "Punta del vástago",
    process: "Proceso",
    instrument: "Instrumento",
    drain: "Drenaje / purga",
    quantity: "Cantidad",
    resolved: "Código configurado",
    add: "Agregar a cotización",
    added: "Agregado",
    openQuote: "Abrir lista",
    mounting: "Montaje",
    remote: "Remoto · pipe-to-pipe",
    direct: "Directo · pipe-to-flange",
    ways: "vías",
    related: "Otros manifolds",
    all: "Ver todos los manifolds",
    catalog: "Volver al catálogo",
    dimensionsTitle: "Plano dimensional registrado.",
    dimensionsBody: "El plano conserva las cotas publicadas para esta construcción. Las interfaces siguientes acompañan la configuración seleccionada.",
    interfaceTitle: "Interfaces de la configuración",
    function: "Función",
    valves: "Configuración de válvulas",
    isolate: "Aislamiento",
    equalize: "Ecualización",
    bleed: "Purga",
    constructionTitle: "Flujo planificado en un solo cuerpo.",
    constructionBody: "La arquitectura combina válvulas aguja para aislar, ecualizar y purgar el instrumento según el número de vías.",
    selectionTitle: "Selección constructiva",
    materialBody: "Acero inoxidable 316L como selección inicial; los materiales especiales se definen con ingeniería.",
    packingBody: "PTFE para servicio general o Grafoil para condiciones de temperatura elevada.",
    tipBody: "Punta Vee o esférica según el comportamiento de cierre requerido.",
    pressureTitle: "Presión de trabajo publicada",
    pressureBody: "Utilice este valor como referencia inicial. La presión admisible final queda limitada por el componente de menor clasificación.",
    verify: "A confirmar en la propuesta",
    technicalNote: "Material, empaquetadura, temperatura, interfaces y fluido deben evaluarse en conjunto.",
  },
} as const;

const tabs: Array<{ id: TabId; icon: typeof Settings2 }> = [
  { id: "overview", icon: Settings2 },
  { id: "dimensions", icon: Ruler },
  { id: "construction", icon: Layers3 },
  { id: "pressure", icon: Gauge },
];

export default function ManifoldProductWorkbench({
  product,
}: {
  product: ManifoldProduct;
}) {
  const { locale } = useLocale();
  const { addItem } = useQuote();
  const c = copy[locale];
  const variants = useMemo(() => getManifoldVariants(product.code), [product.code]);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [connectionId, setConnectionId] = useState(product.connections[0].id);
  const [packing, setPacking] = useState<ManifoldPacking>("ptfe");
  const [tip, setTip] = useState<ManifoldTip>("vee");
  const [material, setMaterial] = useState<FittingMaterial>("ss316l");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const variant =
    variants.find(
      (item) =>
        item.connectionOptionId === connectionId &&
        item.packing === packing &&
        item.stemTip === tip,
    ) ?? variants[0];
  const connection =
    getManifoldConnectionOption(product, connectionId) ?? product.connections[0];
  const family = MANIFOLD_FAMILIES.find((item) => item.id === product.family)!;
  const related = MANIFOLD_PRODUCTS.filter((item) => item.code !== product.code)
    .sort((a, b) => Number(b.family === product.family) - Number(a.family === product.family))
    .slice(0, 5);

  const addSelected = () => {
    addItem({
      productCode: product.code,
      variantId: variant.variantId,
      material,
      quantity,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <SiteShell>
      <div className="manifold-product flex h-full min-h-0 flex-col px-5 pb-4 pt-3 sm:px-9 sm:pb-5 sm:pt-4 lg:px-12">
        <header className="manifold-product-header grid shrink-0 gap-2 border-b border-line pb-2 lg:grid-cols-[minmax(320px,0.72fr)_minmax(520px,1.28fr)] lg:items-end lg:gap-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/manifolds"
              className="inline-flex shrink-0 items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint hover:text-gold-deep"
            >
              <ArrowLeft className="h-3 w-3" />
              {c.back}
            </Link>
            <span className="hidden h-px w-8 bg-gold sm:block" />
            <span className="truncate text-[9px] font-bold uppercase tracking-[0.12em] text-gold-deep">
              {family.label[locale]}
            </span>
          </div>
          <div
            role="tablist"
            aria-label={product.name[locale]}
            className="no-scrollbar flex min-w-0 overflow-x-auto"
          >
            {tabs.map(({ id, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`relative flex min-h-9 flex-1 items-center justify-center gap-2 whitespace-nowrap px-2 text-[11px] font-semibold sm:px-3 ${
                  activeTab === id
                    ? "text-ink"
                    : "text-ink-faint hover:text-ink"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {c.tabs[id]}
                <span
                  className={`absolute inset-x-2 bottom-0 h-0.5 ${
                    activeTab === id ? "bg-gold" : "bg-transparent"
                  }`}
                />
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
                className="manifold-overview flex h-full min-h-0 flex-col"
              >
                <div className="manifold-overview-main grid min-h-0 flex-1 gap-5 py-3 lg:grid-cols-[minmax(360px,0.72fr)_minmax(0,1.28fr)]">
                  <div className="soft-scroll min-h-0 overflow-y-auto pr-1" data-wheel-lock>
                    <div className="flex items-end gap-3">
                      <h1 className="font-mono text-[clamp(34px,4vw,58px)] font-black leading-none text-ink">
                        {product.code}
                      </h1>
                      <span className="mb-1 text-sm font-bold text-ink sm:text-base">
                        {family.label[locale]}
                      </span>
                    </div>
                    <h2 className="mt-1 text-lg font-bold text-ink">
                      {product.name[locale]}
                    </h2>
                    <p className="mt-2 max-w-xl text-xs leading-relaxed text-ink-soft">
                      {product.description[locale]}
                    </p>

                    <div className="manifold-config mt-3 border border-line bg-surface-card p-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <strong className="text-sm text-ink">{c.configure}</strong>
                        <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-gold-deep">
                          {product.mounting === "direct" ? c.direct : c.remote}
                        </span>
                      </div>

                      {product.connections.length > 1 ? (
                        <label className="mt-3 block">
                          <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-ink-faint">
                            {c.configuration}
                          </span>
                          <select
                            value={connectionId}
                            onChange={(event) => setConnectionId(event.target.value)}
                            className="mt-1 h-9 w-full border border-line bg-surface px-3 text-xs font-semibold text-ink outline-none focus:border-gold"
                          >
                            {product.connections.map((option) => (
                              <option key={option.id} value={option.id}>
                                {option.label[locale]}
                              </option>
                            ))}
                          </select>
                        </label>
                      ) : null}

                      <div className="mt-3 grid grid-cols-3 gap-2">
                        <SelectControl
                          label={c.material}
                          value={material}
                          onChange={(value) => setMaterial(value as FittingMaterial)}
                          options={product.materials.map((value) => ({
                            value,
                            label: getFittingMaterialLabel(value, locale),
                          }))}
                        />
                        <SelectControl
                          label={c.packing}
                          value={packing}
                          onChange={(value) => setPacking(value as ManifoldPacking)}
                          options={(["ptfe", "graphoil"] as const).map((value) => ({
                            value,
                            label: getManifoldPackingLabel(value, locale),
                          }))}
                        />
                        <SelectControl
                          label={c.tip}
                          value={tip}
                          onChange={(value) => setTip(value as ManifoldTip)}
                          options={(["vee", "ball"] as const).map((value) => ({
                            value,
                            label: getManifoldTipLabel(value, locale),
                          }))}
                        />
                      </div>

                      <div className="mt-3 grid grid-cols-3 border-y border-line py-2.5">
                        {[
                          [c.process, connection.process],
                          [c.instrument, connection.instrument],
                          [c.drain, connection.drain],
                        ].map(([label, value]) => (
                          <span key={label} className="min-w-0 border-r border-line px-2 first:pl-0 last:border-r-0 last:pr-0">
                            <small className="block text-[7px] font-bold uppercase tracking-[0.1em] text-ink-faint">
                              {label}
                            </small>
                            <strong className="mt-1 block text-[10px] leading-tight text-ink">
                              {value}
                            </strong>
                          </span>
                        ))}
                      </div>

                      <div className="mt-3 grid grid-cols-[1fr_auto] items-end gap-3">
                        <div className="min-w-0">
                          <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-ink-faint">
                            {c.resolved}
                          </span>
                          <strong className="mt-1 block truncate font-mono text-sm font-black text-ink">
                            {formatManifoldVariant(variant, locale)}
                          </strong>
                        </div>
                        <div>
                          <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-ink-faint">
                            {c.quantity}
                          </span>
                          <QuantityControl
                            value={quantity}
                            onChange={setQuantity}
                            label={c.quantity}
                          />
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
                        <button
                          type="button"
                          onClick={addSelected}
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-strong px-4 text-xs font-bold text-white hover:bg-gold hover:text-black"
                        >
                          {added ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <FileText className="h-4 w-4" />
                          )}
                          {added ? c.added : c.add}
                        </button>
                        <Link
                          href="/quote"
                          className="inline-flex min-h-10 items-center justify-center rounded-md border border-line px-3 text-xs font-bold text-ink hover:border-gold"
                        >
                          {c.openQuote}
                        </Link>
                      </div>
                    </div>
                  </div>

                  <figure className="manifold-product-stage relative min-h-[260px] overflow-hidden">
                    <Image
                      src={product.blackImage}
                      alt={product.name[locale]}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 62vw"
                      className="object-contain object-center p-[2%]"
                    />
                    <figcaption className="absolute right-0 top-1 flex flex-col items-end gap-1 text-right">
                      <span className="font-mono text-[10px] font-black text-gold-deep">
                        {product.family.replace("-way", "")} {c.ways}
                      </span>
                      <span className="text-[10px] font-semibold text-ink-faint">
                        {product.flowPath[locale]}
                      </span>
                    </figcaption>
                  </figure>
                </div>

                <RelatedRail
                  products={related}
                  locale={locale}
                  title={c.related}
                  all={c.all}
                  catalog={c.catalog}
                />
              </motion.section>
            )}

            {activeTab === "dimensions" && (
              <motion.section
                key="dimensions"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="manifold-panel grid h-full min-h-0 gap-5 py-4 lg:grid-cols-[minmax(420px,1.15fr)_minmax(320px,0.85fr)]"
              >
                <figure className="relative min-h-[320px] overflow-hidden border border-line bg-white">
                  <Image
                    src={product.drawingImage}
                    alt={`${c.dimensionsTitle} ${product.code}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-contain p-4"
                  />
                </figure>
                <div className="soft-scroll min-h-0 overflow-y-auto" data-wheel-lock>
                  <Ruler className="h-6 w-6 text-gold" />
                  <h1 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">
                    {c.dimensionsTitle}
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {c.dimensionsBody}
                  </p>
                  <h2 className="mt-5 border-b border-line pb-2 text-sm font-bold text-ink">
                    {c.interfaceTitle}
                  </h2>
                  {[
                    [c.process, connection.process],
                    [c.instrument, connection.instrument],
                    [c.drain, connection.drain],
                    [c.mounting, product.mounting === "direct" ? c.direct : c.remote],
                    [c.function, product.flowPath[locale]],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="grid grid-cols-[130px_1fr] gap-4 border-b border-line py-3 text-sm"
                    >
                      <strong className="text-ink">{label}</strong>
                      <span className="text-ink-soft">{value}</span>
                    </div>
                  ))}
                  {connection.dimensionalNote ? (
                    <p className="mt-4 border border-gold/45 bg-gold-wash px-4 py-3 text-xs font-semibold text-ink">
                      {connection.dimensionalNote[locale]}
                    </p>
                  ) : null}
                </div>
              </motion.section>
            )}

            {activeTab === "construction" && (
              <motion.section
                key="construction"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="manifold-panel grid h-full min-h-0 gap-6 py-4 lg:grid-cols-[0.82fr_1.18fr]"
              >
                <div className="flex min-h-0 flex-col justify-center">
                  <Layers3 className="h-7 w-7 text-gold" />
                  <h1 className="mt-4 max-w-xl text-[clamp(32px,4vw,58px)] font-bold leading-[0.96] text-ink">
                    {c.constructionTitle}
                  </h1>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
                    {c.constructionBody}
                  </p>
                  <div className="mt-6 grid grid-cols-3 border-y border-line">
                    {[
                      [product.valves.isolate, c.isolate],
                      [product.valves.equalize, c.equalize],
                      [product.valves.drain, c.bleed],
                    ].map(([value, label]) => (
                      <span key={label} className="border-r border-line py-4 text-center last:border-r-0">
                        <strong className="block font-mono text-3xl font-black text-gold-deep">
                          {value}
                        </strong>
                        <small className="mt-1 block text-[9px] font-bold uppercase tracking-[0.1em] text-ink-faint">
                          {label}
                        </small>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex min-h-0 flex-col justify-center border-y border-line">
                  <h2 className="py-3 text-sm font-bold text-ink">{c.selectionTitle}</h2>
                  {[
                    [c.material, c.materialBody, getFittingMaterialLabel(material, locale)],
                    [c.packing, c.packingBody, getManifoldPackingLabel(packing, locale)],
                    [c.tip, c.tipBody, getManifoldTipLabel(tip, locale)],
                    [c.mounting, product.application[locale], product.mounting === "direct" ? c.direct : c.remote],
                  ].map(([label, body, value]) => (
                    <div
                      key={label}
                      className="grid grid-cols-[145px_minmax(0,1fr)_auto] items-center gap-4 border-t border-line py-4"
                    >
                      <strong className="text-sm text-ink">{label}</strong>
                      <span className="text-xs leading-relaxed text-ink-soft">{body}</span>
                      <span className="hidden text-right text-[10px] font-bold text-gold-deep xl:block">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {activeTab === "pressure" && (
              <motion.section
                key="pressure"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="manifold-panel grid h-full min-h-0 gap-8 py-5 lg:grid-cols-[0.8fr_1.2fr]"
              >
                <div className="flex min-h-0 flex-col justify-center">
                  <CircleGauge className="h-7 w-7 text-gold" />
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-ink-faint">
                    {c.pressureTitle}
                  </p>
                  <strong className="mt-2 font-mono text-[clamp(42px,6vw,84px)] font-black leading-none text-ink">
                    6000
                  </strong>
                  <span className="mt-1 text-lg font-bold text-gold-deep">
                    psig · 414 bar
                  </span>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
                    {c.pressureBody}
                  </p>
                </div>
                <div className="flex min-h-0 flex-col justify-center">
                  {(["ptfe", "graphoil"] as const).map((item) => (
                    <div
                      key={item}
                      className="grid grid-cols-[130px_1fr] gap-5 border-t border-line py-5"
                    >
                      <strong className="text-sm text-ink">
                        {getManifoldPackingLabel(item, locale)}
                      </strong>
                      <p className="text-sm leading-relaxed text-ink-soft">
                        {MANIFOLD_PRESSURE.packings[item][locale]}
                      </p>
                    </div>
                  ))}
                  <div className="border-y border-line py-5">
                    <strong className="text-sm text-ink">{c.verify}</strong>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {MANIFOLD_PRESSURE.note[locale]}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-gold-deep">
                      {c.technicalNote}
                    </p>
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SiteShell>
  );
}

function SelectControl({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  return (
    <label className="min-w-0">
      <span className="block truncate text-[8px] font-bold uppercase tracking-[0.1em] text-ink-faint">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 h-9 w-full border border-line bg-surface px-2 text-[11px] font-semibold text-ink outline-none focus:border-gold"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function QuantityControl({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
}) {
  return (
    <div className="mt-1 flex h-9 w-[104px] items-center border border-line bg-surface">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        className="grid h-full w-8 place-items-center text-ink-faint hover:text-ink"
        aria-label="Diminuir"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <input
        value={value}
        onChange={(event) =>
          onChange(Math.min(9999, Math.max(1, Number(event.target.value) || 1)))
        }
        inputMode="numeric"
        aria-label={label}
        className="h-full min-w-0 flex-1 border-x border-line bg-transparent text-center font-mono text-xs font-bold text-ink outline-none focus:bg-gold-wash"
      />
      <button
        type="button"
        onClick={() => onChange(Math.min(9999, value + 1))}
        className="grid h-full w-8 place-items-center text-ink-faint hover:text-ink"
        aria-label="Aumentar"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function RelatedRail({
  products,
  locale,
  title,
  all,
  catalog,
}: {
  products: ManifoldProduct[];
  locale: "pt" | "en" | "es";
  title: string;
  all: string;
  catalog: string;
}) {
  return (
    <section className="manifold-related shrink-0 pb-1">
      <p className="mb-1.5 text-[8px] font-bold uppercase tracking-[0.14em] text-ink-faint">
        {title}
      </p>
      <div
        className="no-scrollbar flex h-[94px] gap-2 overflow-x-auto lg:grid lg:grid-cols-[repeat(5,minmax(0,1fr))_1.16fr]"
        data-wheel-lock
      >
        {products.map((item) => (
          <Link
            key={item.code}
            href={`/manifolds/${item.slug}`}
            className="group relative min-w-[150px] overflow-hidden rounded-md bg-strong lg:min-w-0"
          >
            <Image
              src={item.blackImage}
              alt={item.name[locale]}
              fill
              sizes="180px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-2.5">
              <strong className="font-mono text-xs font-black text-gold-bright">
                {item.code}
              </strong>
              <span className="mt-0.5 block truncate text-[9px] font-bold text-white">
                {item.name[locale]}
              </span>
            </span>
          </Link>
        ))}
        <Link
          href="/manifolds"
          className="group flex min-w-[180px] items-center justify-between gap-3 rounded-md border border-gold/55 bg-gold-wash px-4 text-ink lg:min-w-0"
        >
          <span>
            <strong className="block text-xs font-black">{all}</strong>
            <small className="mt-1 block text-[8px] font-semibold text-ink-faint">
              {catalog}
            </small>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-gold-deep transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
