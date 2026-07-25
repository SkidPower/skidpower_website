"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, FileDown } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { fittingsCatalogPdf } from "@/lib/i18n";
import {
  FITTING_FAMILIES,
  FITTING_PRODUCTS,
  getFamily,
  getProductByCode,
  type FittingFamilyId,
} from "@/lib/fittings-catalog";

const copy = {
  pt: {
    eyebrow: "Conexões de instrumentação",
    title: "Dupla anilha, peça por peça.",
    body: "Selecione a geometria e encontre o código técnico certo para sua aplicação.",
    families: "Famílias",
    items: "itens",
    available: "Ver peça",
    soon: "Detalhamento em breve",
    temporary: "Imagem provisória",
    pdf: "Catálogo completo em PDF",
    page: "Página",
    previous: "Anterior",
    next: "Próxima",
  },
  en: {
    eyebrow: "Instrumentation fittings",
    title: "Double ferrule, part by part.",
    body: "Select the geometry and find the correct technical code for your application.",
    families: "Families",
    items: "items",
    available: "View part",
    soon: "Details coming soon",
    temporary: "Temporary image",
    pdf: "Full PDF catalog",
    page: "Page",
    previous: "Previous",
    next: "Next",
  },
  es: {
    eyebrow: "Conexiones de instrumentación",
    title: "Doble férula, pieza por pieza.",
    body: "Seleccione la geometría y encuentre el código técnico correcto para su aplicación.",
    families: "Familias",
    items: "elementos",
    available: "Ver pieza",
    soon: "Detalles próximamente",
    temporary: "Imagen provisional",
    pdf: "Catálogo completo en PDF",
    page: "Página",
    previous: "Anterior",
    next: "Siguiente",
  },
} as const;

const familyIndex = (family: FittingFamilyId) =>
  FITTING_FAMILIES.findIndex((item) => item.id === family);

export default function FittingsHub() {
  const { locale } = useLocale();
  const c = copy[locale];
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedProduct = searchParams.get("product");
  const linkedProduct = requestedProduct ? getProductByCode(requestedProduct) : undefined;
  const initialFamily = linkedProduct?.family ?? getFamily(searchParams.get("family")).id;
  const [activeFamily, setActiveFamily] = useState<FittingFamilyId>(initialFamily);
  const [mobilePage, setMobilePage] = useState(0);
  const wheelLock = useRef(false);
  const touchStart = useRef<number | null>(null);

  const products = useMemo(
    () => FITTING_PRODUCTS.filter((item) => item.family === activeFamily),
    [activeFamily],
  );
  const pageCount = Math.max(1, Math.ceil(products.length / 4));
  const mobileProducts = products.slice(mobilePage * 4, mobilePage * 4 + 4);
  const activeFamilyData = getFamily(activeFamily);
  const desktopRows = Math.max(1, Math.ceil(products.length / 5));

  const selectFamily = useCallback(
    (family: FittingFamilyId, product?: string) => {
      setActiveFamily(family);
      setMobilePage(0);
      const params = new URLSearchParams();
      params.set("family", family);
      if (product) params.set("product", product.toLowerCase());
      router.replace(`/fittings?${params.toString()}`, { scroll: false });
    },
    [router],
  );

  const moveFamily = useCallback(
    (direction: 1 | -1) => {
      const index = familyIndex(activeFamily);
      const next = Math.min(Math.max(index + direction, 0), FITTING_FAMILIES.length - 1);
      if (next !== index) selectFamily(FITTING_FAMILIES[next].id);
    },
    [activeFamily, selectFamily],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("input, select, button, a, [data-wheel-lock]")) return;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") moveFamily(1);
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") moveFamily(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [moveFamily]);

  const onWheel = (event: React.WheelEvent) => {
    if ((event.target as HTMLElement).closest("[data-wheel-lock]")) return;
    if (wheelLock.current || Math.abs(event.deltaY) < 18) return;
    wheelLock.current = true;
    moveFamily(event.deltaY > 0 ? 1 : -1);
    window.setTimeout(() => (wheelLock.current = false), 450);
  };

  return (
    <SiteShell>
      <div
        className="technical-hub-page flex h-full min-h-0 flex-col px-5 pb-5 pt-5 sm:px-9 sm:pb-7 sm:pt-7 lg:px-12"
        onWheel={onWheel}
        onTouchStart={(event) => {
          if ((event.target as HTMLElement).closest("[data-wheel-lock], input, select, button, a")) {
            touchStart.current = null;
            return;
          }
          touchStart.current = event.touches[0]?.clientY ?? null;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const delta = touchStart.current - (event.changedTouches[0]?.clientY ?? touchStart.current);
          if (Math.abs(delta) > 54) moveFamily(delta > 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        <div className="technical-hub-heading flex shrink-0 items-end justify-between gap-6">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-deep sm:text-[11px]">
              {c.eyebrow}
            </p>
            <h1 className="technical-hub-title mt-2 text-3xl font-bold leading-none text-ink sm:text-4xl lg:text-[42px]">
              {c.title}
            </h1>
            <p className="technical-hub-intro mt-2 hidden max-w-2xl text-sm text-ink-soft sm:block">{c.body}</p>
          </div>
          <a
            href={fittingsCatalogPdf(locale)}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 items-center gap-2 rounded-md border border-line px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-gold hover:text-gold-deep sm:flex"
          >
            <FileDown className="h-4 w-4" />
            {c.pdf}
          </a>
        </div>

        <div className="technical-hub-layout mt-4 flex min-h-0 flex-1 flex-col gap-4 lg:mt-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)]">
          <aside className="hidden min-h-0 border-r border-line pr-5 lg:flex lg:flex-col">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-ink-faint">
              {c.families}
            </p>
            <div className="space-y-0.5">
              {FITTING_FAMILIES.map((family, index) => {
                const active = family.id === activeFamily;
                const count = FITTING_PRODUCTS.filter((item) => item.family === family.id).length;
                return (
                  <button
                    key={family.id}
                    type="button"
                    onClick={() => selectFamily(family.id)}
                    className={`technical-hub-family-button group grid w-full grid-cols-[24px_1fr_auto] items-center gap-2 rounded-md px-2 py-2.5 text-left transition-colors ${
                      active ? "bg-strong text-white" : "text-ink-soft hover:bg-surface hover:text-ink"
                    }`}
                  >
                    <span className={`text-[10px] font-bold ${active ? "text-gold-bright" : "text-ink-faint"}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-semibold">{family.label[locale]}</span>
                    <span className={`text-[10px] ${active ? "text-white/55" : "text-ink-faint"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="technical-hub-description mt-auto pr-3 text-xs leading-relaxed text-ink-faint">
              {activeFamilyData.description[locale]}
            </p>
          </aside>

          <div className="flex min-h-0 flex-1 flex-col">
            <div className="soft-scroll flex shrink-0 gap-1.5 overflow-x-auto pb-1 lg:hidden" data-wheel-lock>
              {FITTING_FAMILIES.map((family) => (
                <button
                  key={family.id}
                  type="button"
                  onClick={() => selectFamily(family.id)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold ${
                    family.id === activeFamily
                      ? "bg-strong text-white"
                      : "border border-line bg-surface-card text-ink-soft"
                  }`}
                >
                  {family.label[locale]}
                </button>
              ))}
            </div>

            <div className="technical-hub-family-heading mt-3 flex shrink-0 items-center justify-between lg:mt-0">
              <div>
                <h2 className="text-lg font-bold text-ink sm:text-xl">{activeFamilyData.label[locale]}</h2>
                <p className="mt-0.5 text-xs text-ink-faint lg:hidden">
                  {products.length} {c.items}
                </p>
              </div>
              <span className="hidden font-mono text-[11px] font-semibold text-ink-faint lg:block">
                {String(familyIndex(activeFamily) + 1).padStart(2, "0")} / 06 · {products.length} {c.items}
              </span>
            </div>

            <div className="technical-hub-cards relative mt-3 min-h-0 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFamily}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="technical-hub-card-grid hidden h-full grid-cols-5 content-start items-start gap-2.5 lg:grid"
                  style={{
                    gridTemplateRows: `repeat(${desktopRows}, minmax(0, 1fr))`,
                  }}
                >
                  {products.map((item, index) => (
                    <ProductCard
                      key={item.code}
                      item={item}
                      locale={locale}
                      copy={c}
                      index={index}
                      fitHeight={desktopRows > 1}
                      onSelect={() => selectFamily(item.family, item.code)}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeFamily}-${mobilePage}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="grid h-full grid-cols-2 grid-rows-2 gap-2 lg:hidden"
                >
                  {mobileProducts.map((item, index) => (
                    <ProductCard
                      key={item.code}
                      item={item}
                      locale={locale}
                      copy={c}
                      index={index}
                      onSelect={() => selectFamily(item.family, item.code)}
                    />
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
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

function ProductCard({
  item,
  locale,
  copy: c,
  index,
  fitHeight = false,
  onSelect,
}: {
  item: (typeof FITTING_PRODUCTS)[number];
  locale: "pt" | "en" | "es";
  copy: (typeof copy)["pt"] | (typeof copy)["en"] | (typeof copy)["es"];
  index: number;
  fitHeight?: boolean;
  onSelect: () => void;
}) {
  const content = (
    <motion.span
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.025 }}
      className="group absolute inset-0 block overflow-hidden rounded-md border border-line bg-strong text-left transition-colors hover:border-ink/25"
    >
      <Image
        src={item.image}
        alt={item.name[locale]}
        fill
        sizes="(max-width: 1024px) 45vw, 19vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.045]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/15 to-black/0" />
      {item.imageProvisional && (
        <span className="absolute right-2 top-2 rounded-sm bg-surface-card/90 px-1.5 py-1 text-[7px] font-bold uppercase tracking-[0.08em] text-ink-faint backdrop-blur sm:text-[8px]">
          {c.temporary}
        </span>
      )}
      <span className="technical-hub-card-content absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-3.5">
        <span className="min-w-0">
          <span className="flex flex-wrap items-baseline gap-x-1.5 text-sm font-extrabold leading-tight sm:text-[15px]">
            <span className="font-mono text-gold-bright">{item.code}</span>
            <span className="text-white">{item.name[locale]}</span>
          </span>
          <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.09em] text-white/62 sm:text-[9px]">
            {item.status === "available" ? c.available : c.soon}
          </span>
        </span>
        <ArrowRight className={`h-4 w-4 shrink-0 ${item.status === "available" ? "text-gold-bright" : "text-white/55"}`} />
      </span>
    </motion.span>
  );

  if (item.status === "available") {
    return (
      <Link
        href={`/fittings/${item.slug}`}
        className={`technical-hub-card relative block min-h-0 w-full ${
          fitHeight ? "h-full" : "aspect-square"
        }`}
        data-product-card
        onClick={onSelect}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={`technical-hub-card relative block min-h-0 w-full ${
        fitHeight ? "h-full" : "aspect-square"
      }`}
      data-product-card
      onClick={onSelect}
      aria-label={`${item.code} - ${c.soon}`}
    >
      {content}
    </button>
  );
}
