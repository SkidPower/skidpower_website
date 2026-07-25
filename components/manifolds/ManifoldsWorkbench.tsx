"use client";

import Image from "next/image";
import { ArrowRight, FileText, Wrench } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";

const copy = {
  pt: {
    context: "Produtos / Controle de fluidos",
    title: "Manifolds",
    family: "Catálogo técnico",
    eyebrow: "Nova linha",
    lead: "Manifolds para",
    accent: "instrumentação.",
    body: "A biblioteca técnica será organizada por configuração, número de vias, válvulas, interfaces e condições de aplicação.",
    status: "Catálogo em preparação",
    statusBody: "As fichas individuais e dimensões serão publicadas conforme a documentação da linha for validada.",
    contact: "Falar com engenharia",
    quote: "Solicitar especificação",
  },
  en: {
    context: "Products / Fluid control",
    title: "Manifolds",
    family: "Technical catalog",
    eyebrow: "New line",
    lead: "Manifolds for",
    accent: "instrumentation.",
    body: "The technical library will be organized by configuration, number of ways, valves, interfaces and application conditions.",
    status: "Catalog in preparation",
    statusBody: "Individual sheets and dimensions will be published as the line documentation is validated.",
    contact: "Talk to engineering",
    quote: "Request specification",
  },
  es: {
    context: "Productos / Control de fluidos",
    title: "Manifolds",
    family: "Catálogo técnico",
    eyebrow: "Nueva línea",
    lead: "Manifolds para",
    accent: "instrumentación.",
    body: "La biblioteca técnica se organizará por configuración, número de vías, válvulas, interfaces y condiciones de aplicación.",
    status: "Catálogo en preparación",
    statusBody: "Las fichas individuales y dimensiones se publicarán a medida que se valide la documentación de la línea.",
    contact: "Hablar con ingeniería",
    quote: "Solicitar especificación",
  },
} as const;

export default function ManifoldsWorkbench() {
  const { locale } = useLocale();
  const c = copy[locale];

  return (
    <SiteShell>
      <div className="generic-line-workbench flex h-full min-h-0 flex-col px-5 pb-4 pt-3 sm:px-9 sm:pb-6 sm:pt-4 lg:px-12">
        <header className="flex shrink-0 items-end justify-between border-b border-line pb-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink-faint">{c.context}</p>
            <div className="mt-1.5 flex items-baseline gap-3">
              <h1 className="text-3xl font-bold leading-none text-ink sm:text-[40px]">{c.title}</h1>
              <span className="hidden border-l border-gold pl-3 text-xs font-semibold text-gold-deep sm:inline">{c.family}</span>
            </div>
          </div>
        </header>

        <section className="generic-line-layout grid min-h-0 flex-1 gap-6 py-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex min-h-0 flex-col justify-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-deep">{c.eyebrow}</p>
            <h2 className="generic-line-title mt-3 max-w-xl text-[clamp(42px,5vw,76px)] font-bold leading-[0.92] text-ink">
              {c.lead} <span className="text-gold-gradient">{c.accent}</span>
            </h2>
            <p className="generic-line-body mt-5 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-[15px]">{c.body}</p>
            <div className="generic-line-actions mt-6 flex flex-wrap gap-2">
              <a href="mailto:vendas@skidpower.com?subject=Manifolds%20de%20instrumentacao" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-strong px-5 text-sm font-bold text-white hover:bg-gold hover:text-black">
                {c.contact}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="mailto:vendas@skidpower.com?subject=Especificacao%20de%20manifold" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-5 text-sm font-bold text-ink hover:border-gold">
                <FileText className="h-4 w-4" />
                {c.quote}
              </a>
            </div>
          </div>

          <div className="generic-line-stage relative min-h-0 overflow-hidden bg-strong">
            <Image src="/assets/marcadagua.png" alt="" aria-hidden fill sizes="55vw" className="object-contain p-[14%] opacity-[0.16]" />
            <div className="relative flex h-full flex-col justify-between p-7 text-white sm:p-9">
              <Wrench className="h-8 w-8 text-gold-bright" />
              <div>
                <p className="font-mono text-[clamp(54px,8vw,126px)] font-black leading-none text-white/[0.055]">MANIFOLDS</p>
                <div className="mt-5 border-t border-white/15 pt-5">
                  <strong className="text-xl">{c.status}</strong>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/55">{c.statusBody}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
