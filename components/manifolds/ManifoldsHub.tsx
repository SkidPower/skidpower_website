"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Blend,
  Gauge,
  SlidersHorizontal,
} from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import {
  MANIFOLD_FAMILIES,
  MANIFOLD_PRODUCTS,
  type ManifoldFamilyId,
} from "@/lib/manifolds-catalog";

const copy = {
  pt: {
    eyebrow: "Instrumentação e controle",
    title: "Manifolds para cada arquitetura.",
    body: "Escolha o número de vias e compare montagens remotas ou diretas antes de configurar a solicitação técnica.",
    families: "Famílias",
    items: "modelos",
    action: "Configurar manifold",
    pressure: "Até 6000 psig",
    functions: "Isolar, equalizar e aliviar",
    selection: "Montagem remota ou direta",
  },
  en: {
    eyebrow: "Instrumentation and control",
    title: "Manifolds for every architecture.",
    body: "Choose the number of ways and compare remote or direct mounting before configuring the technical request.",
    families: "Families",
    items: "models",
    action: "Configure manifold",
    pressure: "Up to 6000 psig",
    functions: "Isolate, equalize and bleed",
    selection: "Remote or direct mounting",
  },
  es: {
    eyebrow: "Instrumentación y control",
    title: "Manifolds para cada arquitectura.",
    body: "Elija el número de vías y compare el montaje remoto o directo antes de configurar la solicitud técnica.",
    families: "Familias",
    items: "modelos",
    action: "Configurar manifold",
    pressure: "Hasta 6000 psig",
    functions: "Aislar, ecualizar y purgar",
    selection: "Montaje remoto o directo",
  },
} as const;

export default function ManifoldsHub() {
  const { locale } = useLocale();
  const c = copy[locale];
  const [family, setFamily] = useState<ManifoldFamilyId>("2-way");
  const activeFamily = MANIFOLD_FAMILIES.find((item) => item.id === family)!;
  const products = useMemo(
    () => MANIFOLD_PRODUCTS.filter((product) => product.family === family),
    [family],
  );

  return (
    <SiteShell>
      <div className="technical-hub-page manifolds-hub flex h-full min-h-0 flex-col px-5 pb-5 pt-5 sm:px-9 sm:pb-7 sm:pt-7 lg:px-12">
        <div className="technical-hub-heading flex shrink-0 items-end justify-between gap-6">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-deep sm:text-[11px]">
              {c.eyebrow}
            </p>
            <h1 className="technical-hub-title mt-2 text-3xl font-bold leading-none text-ink sm:text-4xl lg:text-[42px]">
              {c.title}
            </h1>
            <p className="technical-hub-intro mt-2 max-w-3xl text-sm text-ink-soft">
              {c.body}
            </p>
          </div>
          <div className="hidden items-center gap-6 xl:flex">
            {[
              [Gauge, c.pressure],
              [Blend, c.functions],
              [SlidersHorizontal, c.selection],
            ].map(([Icon, label]) => {
              const FeatureIcon = Icon as typeof Gauge;
              return (
                <span
                  key={label as string}
                  className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-faint"
                >
                  <FeatureIcon className="h-4 w-4 text-gold" />
                  {label as string}
                </span>
              );
            })}
          </div>
        </div>

        <div className="technical-hub-layout mt-4 flex min-h-0 flex-1 flex-col gap-4 lg:mt-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)]">
          <aside className="hidden min-h-0 border-r border-line pr-5 lg:flex lg:flex-col">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-ink-faint">
              {c.families}
            </p>
            <div className="space-y-1">
              {MANIFOLD_FAMILIES.map((item, index) => {
                const active = item.id === family;
                const count = MANIFOLD_PRODUCTS.filter(
                  (product) => product.family === item.id,
                ).length;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFamily(item.id)}
                    className={`technical-hub-family-button grid w-full grid-cols-[24px_1fr_auto] items-center gap-2 rounded-md px-2 py-2.5 text-left transition-colors ${
                      active
                        ? "bg-strong text-white"
                        : "text-ink-soft hover:bg-surface hover:text-ink"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-black ${
                        active ? "text-gold-bright" : "text-ink-faint"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-bold">{item.label[locale]}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        active ? "text-white/55" : "text-ink-faint"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="technical-hub-description mt-auto pr-3 text-xs leading-relaxed text-ink-faint">
              {activeFamily.description[locale]}
            </p>
          </aside>

          <section className="flex min-h-0 flex-1 flex-col">
            <div
              className="no-scrollbar flex shrink-0 gap-1.5 overflow-x-auto lg:hidden"
              data-wheel-lock
            >
              {MANIFOLD_FAMILIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFamily(item.id)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold ${
                    item.id === family
                      ? "bg-strong text-white"
                      : "border border-line bg-surface-card text-ink-soft"
                  }`}
                >
                  {item.label[locale]}
                </button>
              ))}
            </div>

            <div className="technical-hub-family-heading mt-3 flex shrink-0 items-end justify-between lg:mt-0">
              <div>
                <h2 className="text-lg font-bold text-ink sm:text-xl">
                  {activeFamily.label[locale]}
                </h2>
                <p className="mt-1 text-xs text-ink-faint lg:hidden">
                  {activeFamily.description[locale]}
                </p>
              </div>
              <span className="font-mono text-[10px] font-semibold text-ink-faint">
                {products.length} {c.items}
              </span>
            </div>

            <div className="technical-hub-cards mt-3 min-h-0 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={family}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="manifolds-card-grid grid h-full min-h-0 grid-cols-2 grid-rows-2 gap-2.5 lg:grid-cols-4 lg:grid-rows-1"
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
                        href={`/manifolds/${product.slug}`}
                        className="group relative block h-full min-h-0 overflow-hidden rounded-md border border-line bg-strong transition-colors hover:border-gold lg:aspect-square lg:h-auto"
                      >
                        <Image
                          src={product.blackImage}
                          alt={product.name[locale]}
                          fill
                          priority={index < 3}
                          sizes="(max-width: 1024px) 48vw, 20vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.045]"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/94 via-black/16 to-transparent" />
                        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5">
                          <span className="min-w-0">
                            <strong className="block font-mono text-base font-black text-gold-bright">
                              {product.code}
                            </strong>
                            <span className="mt-1 block text-xs font-bold leading-tight text-white">
                              {product.name[locale]}
                            </span>
                            <span className="mt-1.5 block text-[8px] font-bold uppercase tracking-[0.1em] text-white/55">
                              {c.action}
                            </span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-gold-bright" />
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
