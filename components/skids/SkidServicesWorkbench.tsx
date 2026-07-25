"use client";

import Image from "next/image";
import { ArrowRight, Check, FileText } from "lucide-react";
import { useState } from "react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import { TUBE_CUTTING_SERVICE } from "@/lib/services-catalog";

const copy = {
  pt: {
    context: "Serviços / Engenharia aplicada",
    family: "Projetos sob consulta",
    title: "Serviços",
    brand: "Skid Power",
    eyebrow: "Coengenharia e integração",
    lead: "Projetos construídos",
    accent: "em conjunto.",
    body: "A área de Serviços Skid Power está aberta a desafios de engenharia, conjuntos especiais e novas arquiteturas industriais. Nossa equipe discute o escopo com o cliente e desenvolve a solução a partir das interfaces reais do projeto.",
    serviceLabel: "Serviço 01",
    serviceTitle: "Corte de tubo",
    serviceBody: "Item de serviço para preparar tubos conforme as medidas e quantidades definidas na solicitação.",
    facts: [
      ["Processo", "Corte tipo rolamento"],
      ["Faixa publicada", "5 a 50 mm"],
      ["Definição", "Sob desenho"],
    ],
    add: "Adicionar serviço à cotação",
    added: "Serviço adicionado",
    contact: "Conversar sobre um projeto",
  },
  en: {
    context: "Services / Applied engineering",
    family: "Projects on request",
    title: "Services",
    brand: "Skid Power",
    eyebrow: "Co-engineering and integration",
    lead: "Projects built",
    accent: "together.",
    body: "Skid Power Services is open to engineering challenges, special assemblies and new industrial architectures. Our team discusses the scope with the customer and develops the solution around the project's actual interfaces.",
    serviceLabel: "Service 01",
    serviceTitle: "Tube cutting",
    serviceBody: "Service item for preparing tubes according to the dimensions and quantities defined in the request.",
    facts: [
      ["Process", "Roller-type cutting"],
      ["Published range", "5 to 50 mm"],
      ["Definition", "Made to drawing"],
    ],
    add: "Add service to quote",
    added: "Service added",
    contact: "Discuss a project",
  },
  es: {
    context: "Servicios / Ingeniería aplicada",
    family: "Proyectos bajo consulta",
    title: "Servicios",
    brand: "Skid Power",
    eyebrow: "Coingeniería e integración",
    lead: "Proyectos construidos",
    accent: "en conjunto.",
    body: "El área de Servicios Skid Power está abierta a desafíos de ingeniería, conjuntos especiales y nuevas arquitecturas industriales. Nuestro equipo discute el alcance con el cliente y desarrolla la solución a partir de las interfaces reales del proyecto.",
    serviceLabel: "Servicio 01",
    serviceTitle: "Corte de tubo",
    serviceBody: "Ítem de servicio para preparar tubos según las medidas y cantidades definidas en la solicitud.",
    facts: [
      ["Proceso", "Corte tipo rodamiento"],
      ["Rango publicado", "5 a 50 mm"],
      ["Definición", "Según plano"],
    ],
    add: "Agregar servicio a cotización",
    added: "Servicio agregado",
    contact: "Conversar sobre un proyecto",
  },
} as const;

export default function SkidServicesWorkbench() {
  const { locale } = useLocale();
  const { addItem } = useQuote();
  const c = copy[locale];
  const [added, setAdded] = useState(false);

  const addTubeCutting = () => {
    addItem({
      productCode: TUBE_CUTTING_SERVICE.productCode,
      variantId: TUBE_CUTTING_SERVICE.variantId,
      material: "special",
      quantity: 1,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <SiteShell>
      <div className="skid-services-workbench flex h-full min-h-0 flex-col px-5 pb-4 pt-3 sm:px-9 sm:pb-6 sm:pt-4 lg:px-12">
        <header className="flex shrink-0 items-end justify-between border-b border-line pb-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink-faint">{c.context}</p>
            <div className="mt-1.5 flex items-baseline gap-3">
              <h1 className="text-3xl font-bold leading-none text-ink sm:text-[40px]">
                {c.title} <span className="text-gold-gradient">{c.brand}</span>
              </h1>
              <span className="hidden border-l border-gold pl-3 text-xs font-semibold text-gold-deep sm:inline">{c.family}</span>
            </div>
          </div>
        </header>

        <section className="skid-services-layout grid min-h-0 flex-1 gap-6 py-5 lg:grid-cols-[minmax(350px,0.82fr)_minmax(560px,1.18fr)]">
          <div className="flex min-h-0 flex-col justify-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-deep">{c.eyebrow}</p>
            <h2 className="skid-services-title mt-3 max-w-xl text-[clamp(42px,4.8vw,72px)] font-bold leading-[0.92] text-ink">
              {c.lead} <span className="text-gold-gradient">{c.accent}</span>
            </h2>
            <p className="skid-services-body mt-5 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-[15px]">{c.body}</p>
            <a
              href="mailto:vendas@skidpower.com?subject=Projeto%20de%20corte%20e%20dobra%20de%20tubing"
              className="skid-services-action mt-6 inline-flex min-h-11 w-fit items-center gap-3 rounded-md bg-strong px-5 text-sm font-bold text-white transition-colors hover:bg-gold hover:text-black"
            >
              {c.contact}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="skid-service-stage grid min-h-0 overflow-hidden border border-line bg-surface-card lg:grid-rows-[minmax(220px,1fr)_auto]">
            <div className="relative min-h-[190px] overflow-hidden bg-white">
              <Image
                src="/assets/skid-services/corte_tubo_banner.png"
                alt={c.serviceTitle}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
              <span className="absolute left-4 top-4 rounded-sm bg-strong px-3 py-2 text-[9px] font-black uppercase tracking-[0.13em] text-gold-bright">
                {c.serviceLabel}
              </span>
            </div>

            <div className="bg-[#08090b] px-5 py-4 text-white sm:px-6">
              <div className="grid gap-4 lg:grid-cols-[minmax(180px,0.75fr)_minmax(240px,1fr)_minmax(160px,auto)] lg:items-end">
                <div>
                  <h3 className="text-lg font-extrabold">{c.serviceTitle}</h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-white/58">{c.serviceBody}</p>
                </div>
                <div className="grid grid-cols-3 border-l border-white/15">
                  {c.facts.map(([label, value]) => (
                    <div key={label} className="min-w-0 border-r border-white/15 px-3 last:border-r-0">
                      <span className="block text-[8px] font-bold uppercase tracking-[0.1em] text-white/38">{label}</span>
                      <strong className="mt-1 block text-[11px] text-white">{value}</strong>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addTubeCutting}
                  className="inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-gold px-4 text-[11px] font-black text-black transition-colors hover:bg-white"
                >
                  {added ? <Check className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                  {added ? c.added : c.add}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
