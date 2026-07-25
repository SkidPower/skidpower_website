"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileSpreadsheet } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";

const copy = {
  pt: {
    eyebrow: "Interfaces flangeadas",
    title: "Flanges, item por item.",
    body: "A linha F300 é configurada por Tubo OD, flange NPS e classe.",
    family: "Flanges",
    count: "1 item",
    code: "F300",
    name: "Flanges",
    action: "Ver peça",
    source: "Planilha técnica",
    note: "ASME B16.5 · configuração documentada",
  },
  en: {
    eyebrow: "Flanged interfaces",
    title: "Flanges, item by item.",
    body: "The F300 line is configured by Tube OD, flange NPS and class.",
    family: "Flanges",
    count: "1 item",
    code: "F300",
    name: "Flanges",
    action: "View part",
    source: "Technical workbook",
    note: "ASME B16.5 · documented configuration",
  },
  es: {
    eyebrow: "Interfaces bridadas",
    title: "Bridas, elemento por elemento.",
    body: "La línea F300 se configura por Tubo OD, brida NPS y clase.",
    family: "Bridas",
    count: "1 elemento",
    code: "F300",
    name: "Bridas",
    action: "Ver pieza",
    source: "Planilla técnica",
    note: "ASME B16.5 · configuración documentada",
  },
} as const;

export default function FlangesHub() {
  const { locale } = useLocale();
  const c = copy[locale];

  return (
    <SiteShell>
      <div className="technical-hub-page flex h-full min-h-0 flex-col px-5 pb-5 pt-5 sm:px-9 sm:pb-7 sm:pt-7 lg:px-12">
        <div className="technical-hub-heading flex shrink-0 items-end justify-between gap-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-deep">{c.eyebrow}</p>
            <h1 className="technical-hub-title mt-2 text-3xl font-bold leading-none text-ink sm:text-4xl lg:text-[42px]">{c.title}</h1>
            <p className="technical-hub-intro mt-2 max-w-2xl text-sm text-ink-soft">{c.body}</p>
          </div>
          <a href="/assets/fittings/products/f300/datasheet.xlsx" className="hidden min-h-10 items-center gap-2 rounded-md border border-line px-4 text-xs font-bold text-ink hover:border-gold sm:inline-flex">
            <FileSpreadsheet className="h-4 w-4" />
            {c.source}
          </a>
        </div>

        <div className="technical-hub-layout mt-6 grid min-h-0 flex-1 gap-5 lg:grid-cols-[248px_minmax(0,1fr)]">
          <aside className="hidden border-r border-line pr-5 lg:flex lg:flex-col">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-faint">{c.family}</p>
            <div className="mt-3 flex items-center justify-between rounded-md bg-strong px-3 py-3 text-white">
              <strong className="text-sm">{c.family}</strong>
              <span className="font-mono text-[10px] text-gold-bright">{c.count}</span>
            </div>
            <p className="mt-auto text-xs leading-relaxed text-ink-faint">{c.note}</p>
          </aside>

          <section className="min-h-0">
            <div className="technical-hub-family-heading flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink sm:text-xl">{c.family}</h2>
              <span className="font-mono text-[10px] text-ink-faint">{c.count}</span>
            </div>
            <div className="technical-hub-cards mt-3 grid min-h-0 grid-cols-2 gap-3 sm:grid-cols-3 lg:h-[min(100%,430px)] lg:grid-cols-5">
              <Link href="/flanges/f300" className="group relative aspect-square min-h-0 overflow-hidden rounded-md border border-line bg-strong hover:border-gold">
                <Image src="/assets/fittings/products/f300/black.png" alt={c.name} fill priority sizes="(max-width: 640px) 48vw, 300px" className="object-cover transition-transform duration-300 group-hover:scale-[1.035]" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <span>
                    <strong className="block font-mono text-base font-black text-gold-bright">{c.code}</strong>
                    <span className="mt-1 block text-xs font-bold text-white">{c.name}</span>
                    <span className="mt-1.5 block text-[9px] font-bold uppercase tracking-[0.1em] text-white/55">{c.action}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-gold-bright" />
                </span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
