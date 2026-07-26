"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, FileDown, Gauge, ShieldCheck, SlidersHorizontal } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import {
  VALVE_FAMILIES,
  VALVE_PRODUCTS,
  type ValveFamilyId,
} from "@/lib/valves-catalog";
import {
  VALVE_FAMILY_CATALOGS,
  technicalCatalogPdf,
} from "@/lib/catalog-publications";

const copy = {
  pt: {
    eyebrow: "Controle de fluidos",
    title: "Válvulas para cada função.",
    body: "Selecione a família, compare as construções e configure a conexão adequada para sua linha.",
    families: "Famílias",
    items: "modelos",
    action: "Configurar válvula",
    pressure: "Pressão documentada",
    selection: "Seleção por conexão",
    engineering: "Aplicação industrial",
    pdf: "Ver catálogo PDF",
    previous: "Anterior",
    next: "Próxima",
  },
  en: {
    eyebrow: "Fluid control",
    title: "Valves for every function.",
    body: "Select a family, compare constructions and configure the right connection for your line.",
    families: "Families",
    items: "models",
    action: "Configure valve",
    pressure: "Documented pressure",
    selection: "Connection selection",
    engineering: "Industrial application",
    pdf: "View PDF catalog",
    previous: "Previous",
    next: "Next",
  },
  es: {
    eyebrow: "Control de fluidos",
    title: "Válvulas para cada función.",
    body: "Seleccione la familia, compare construcciones y configure la conexión adecuada para su línea.",
    families: "Familias",
    items: "modelos",
    action: "Configurar válvula",
    pressure: "Presión documentada",
    selection: "Selección por conexión",
    engineering: "Aplicación industrial",
    pdf: "Ver catálogo PDF",
    previous: "Anterior",
    next: "Siguiente",
  },
} as const;

export default function ValvesHub() {
  const { locale } = useLocale();
  const c = copy[locale];
  const [family, setFamily] = useState<ValveFamilyId>("check");
  const [mobilePage, setMobilePage] = useState(0);
  const activeFamily = VALVE_FAMILIES.find((item) => item.id === family)!;
  const catalogHref = technicalCatalogPdf(VALVE_FAMILY_CATALOGS[family], locale);
  const products = useMemo(
    () => VALVE_PRODUCTS.filter((product) => product.family === family),
    [family],
  );
  const pageCount = Math.max(1, Math.ceil(products.length / 4));
  const mobileProducts = products.slice(mobilePage * 4, mobilePage * 4 + 4);
  const selectFamily = (nextFamily: ValveFamilyId) => {
    setFamily(nextFamily);
    setMobilePage(0);
  };

  return (
    <SiteShell>
      <div className="technical-hub-page flex h-full min-h-0 flex-col px-5 pb-5 pt-5 sm:px-9 sm:pb-7 sm:pt-7 lg:px-12">
        <div className="technical-hub-heading flex shrink-0 items-end justify-between gap-6">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-deep sm:text-[11px]">
              {c.eyebrow}
            </p>
            <h1 className="technical-hub-title mt-2 text-3xl font-bold leading-none text-ink sm:text-4xl lg:text-[42px]">
              {c.title}
            </h1>
            <p className="technical-hub-intro mt-2 max-w-2xl text-sm text-ink-soft">{c.body}</p>
          </div>
          <div className="hidden items-center gap-6 lg:flex">
            {[
              [ShieldCheck, c.pressure],
              [SlidersHorizontal, c.selection],
              [Gauge, c.engineering],
            ].map(([Icon, label]) => {
              const FeatureIcon = Icon as typeof ShieldCheck;
              return (
                <span key={label as string} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-faint">
                  <FeatureIcon className="h-4 w-4 text-gold" />
                  {label as string}
                </span>
              );
            })}
          </div>
        </div>

        <div className="technical-hub-layout mt-4 flex min-h-0 flex-1 flex-col gap-4 lg:mt-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)]">
          <aside className="hidden min-h-0 border-r border-line pr-5 lg:flex lg:flex-col">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-ink-faint">{c.families}</p>
            <div className="space-y-1">
              {VALVE_FAMILIES.map((item, index) => {
                const active = item.id === family;
                const count = VALVE_PRODUCTS.filter((product) => product.family === item.id).length;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectFamily(item.id)}
                    className={`technical-hub-family-button grid w-full grid-cols-[24px_1fr_auto] items-center gap-2 rounded-md px-2 py-2.5 text-left transition-colors ${
                      active ? "bg-strong text-white" : "text-ink-soft hover:bg-surface hover:text-ink"
                    }`}
                  >
                    <span className={`text-[10px] font-black ${active ? "text-gold-bright" : "text-ink-faint"}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-bold">{item.label[locale]}</span>
                    <span className={`font-mono text-[10px] ${active ? "text-white/55" : "text-ink-faint"}`}>{count}</span>
                  </button>
                );
              })}
            </div>
            <p className="technical-hub-description mt-auto pr-3 text-xs leading-relaxed text-ink-faint">
              {activeFamily.description[locale]}
            </p>
          </aside>

          <section className="flex min-h-0 flex-1 flex-col">
            <div className="no-scrollbar flex shrink-0 gap-1.5 overflow-x-auto lg:hidden" data-wheel-lock>
              {VALVE_FAMILIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectFamily(item.id)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold ${
                    item.id === family ? "bg-strong text-white" : "border border-line bg-surface-card text-ink-soft"
                  }`}
                >
                  {item.label[locale]}
                </button>
              ))}
            </div>

            <div className="technical-hub-family-heading mt-3 flex shrink-0 items-end justify-between gap-4 lg:mt-0">
              <div>
                <h2 className="text-lg font-bold text-ink sm:text-xl">{activeFamily.label[locale]}</h2>
                <p className="mt-1 text-xs text-ink-faint lg:hidden">{activeFamily.description[locale]}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-[10px] font-semibold text-ink-faint">
                  {products.length} {c.items}
                </span>
                <a
                  href={catalogHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-9 items-center gap-2 rounded-md border border-line px-3 text-[10px] font-bold text-ink transition-colors hover:border-gold hover:text-gold-deep"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{c.pdf}</span>
                </a>
              </div>
            </div>

            <div className="technical-hub-cards mt-3 min-h-0 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={family}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="valves-card-grid hidden h-full min-h-0 grid-cols-5 gap-2.5 lg:grid"
                >
                  {products.map((product, index) => (
                    <motion.div
                      key={product.code}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.035 }}
                      className="min-h-0"
                    >
                      <Link
                        href={`/valves/${product.slug}`}
                        className="group relative block h-full overflow-hidden rounded-md border border-line bg-strong transition-colors hover:border-gold lg:aspect-square lg:h-auto"
                      >
                        <Image
                          src={product.blackImage}
                          alt={product.name[locale]}
                          fill
                          priority={index < 3}
                          sizes="(max-width: 640px) 48vw, 20vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.045]"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/94 via-black/18 to-transparent" />
                        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5">
                          <span className="min-w-0">
                            <strong className="block font-mono text-base font-black text-gold-bright">{product.code}</strong>
                            <span className="mt-1 block text-xs font-bold leading-tight text-white">{product.name[locale]}</span>
                            <span className="mt-1.5 block text-[8px] font-bold uppercase tracking-[0.1em] text-white/55">{c.action}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-gold-bright" />
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${family}-${mobilePage}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="grid h-full grid-cols-2 grid-rows-2 gap-2 lg:hidden"
                >
                  {mobileProducts.map((product, index) => (
                    <motion.div
                      key={product.code}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.035 }}
                      className="min-h-0"
                    >
                      <Link
                        href={`/valves/${product.slug}`}
                        className="group relative block h-full min-h-0 overflow-hidden rounded-md border border-line bg-strong transition-colors hover:border-gold"
                      >
                        <Image
                          src={product.blackImage}
                          alt={product.name[locale]}
                          fill
                          priority={index < 2}
                          sizes="48vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.045]"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/94 via-black/18 to-transparent" />
                        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
                          <span className="min-w-0">
                            <strong className="block font-mono text-sm font-black text-gold-bright">{product.code}</strong>
                            <span className="mt-1 block text-[11px] font-bold leading-tight text-white">{product.name[locale]}</span>
                            <span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.08em] text-white/55">{c.action}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-gold-bright" />
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-3 flex h-9 shrink-0 items-center justify-end gap-2 lg:hidden">
              <button
                type="button"
                disabled={mobilePage === 0}
                onClick={() => setMobilePage((page) => Math.max(0, page - 1))}
                aria-label={c.previous}
                className="grid h-9 w-9 place-items-center rounded-md border border-line text-ink disabled:opacity-30"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-mono text-[11px] text-ink-faint">
                {mobilePage + 1} / {pageCount}
              </span>
              <button
                type="button"
                disabled={mobilePage >= pageCount - 1}
                onClick={() => setMobilePage((page) => Math.min(pageCount - 1, page + 1))}
                aria-label={c.next}
                className="grid h-9 w-9 place-items-center rounded-md border border-line text-ink disabled:opacity-30"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
