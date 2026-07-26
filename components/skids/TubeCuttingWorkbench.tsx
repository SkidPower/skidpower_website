"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, FileText, Minus, Plus, Ruler, Weight } from "lucide-react";
import { useState } from "react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import { TUBE_CUTTING_SERVICE } from "@/lib/services-catalog";

const BANNER_SRC = "/assets/skid-services/corte_tubo_banner.c393f4cf.png";

const copy = {
  pt: {
    back: "Serviços Skid Power",
    context: "Serviços / Preparação de tubing",
    code: "SERV-CORTE",
    title: "Corte de tubo",
    family: "Corte tipo rolamento",
    body: "Serviço técnico para preparar tubos dentro da faixa publicada do equipamento. Diâmetro, material, comprimentos e quantidades são definidos na solicitação e validados pela engenharia.",
    range: "Faixa publicada",
    size: "Dimensões do equipamento",
    weight: "Peso do equipamento",
    rangeValue: "5 a 50 mm",
    sizeValue: "187 × 68 mm",
    weightValue: "474 g",
    quote: "Solicitar este serviço",
    quantity: "Quantidade de serviços",
    add: "Adicionar à cotação",
    added: "Adicionado",
    open: "Abrir lista",
    briefing: "Precisa definir o escopo?",
    briefingAction: "Enviar briefing à engenharia",
    detailTitle: "Construção do cortador",
    detailBody: "Cinco recursos publicados no catálogo atual.",
    features: [
      ["Lâmina de rolamento", "Corte por rotação"],
      ["Corpo em liga de alumínio", "Construção leve e resistente"],
      ["Placa com roletes", "Guia contra deslocamento"],
      ["Ferramenta traseira", "Rebarbador e lâmina reserva"],
      ["Punho antiderrapante", "Ajuste rotativo confortável"],
    ],
    note: "Os parâmetros do equipamento são nominais. A condição do tubo, tolerâncias e acabamento de corte são confirmados na proposta técnica.",
  },
  en: {
    back: "Skid Power Services",
    context: "Services / Tubing preparation",
    code: "SERV-CUT",
    title: "Tube cutting",
    family: "Roller-type cutting",
    body: "Technical service for preparing tubes within the equipment's published range. Diameter, material, lengths and quantities are defined in the request and validated by engineering.",
    range: "Published range",
    size: "Equipment dimensions",
    weight: "Equipment weight",
    rangeValue: "5 to 50 mm",
    sizeValue: "187 × 68 mm",
    weightValue: "474 g",
    quote: "Request this service",
    quantity: "Service quantity",
    add: "Add to quote",
    added: "Added",
    open: "Open list",
    briefing: "Need to define the scope?",
    briefingAction: "Send a brief to engineering",
    detailTitle: "Cutter construction",
    detailBody: "Five features published in the current catalog.",
    features: [
      ["Roller blade", "Rotary cutting action"],
      ["Aluminum-alloy body", "Light and durable construction"],
      ["Roller guide plate", "Guidance against displacement"],
      ["Rear tool", "Deburrer and spare blade"],
      ["Non-slip handle", "Comfortable rotary adjustment"],
    ],
    note: "Equipment parameters are nominal. Tube condition, tolerances and cut finish are confirmed in the technical proposal.",
  },
  es: {
    back: "Servicios Skid Power",
    context: "Servicios / Preparación de tubing",
    code: "SERV-CORTE",
    title: "Corte de tubo",
    family: "Corte tipo rodamiento",
    body: "Servicio técnico para preparar tubos dentro del rango publicado del equipo. Diámetro, material, longitudes y cantidades se definen en la solicitud y son validados por ingeniería.",
    range: "Rango publicado",
    size: "Dimensiones del equipo",
    weight: "Peso del equipo",
    rangeValue: "5 a 50 mm",
    sizeValue: "187 × 68 mm",
    weightValue: "474 g",
    quote: "Solicitar este servicio",
    quantity: "Cantidad de servicios",
    add: "Agregar a cotización",
    added: "Agregado",
    open: "Abrir lista",
    briefing: "¿Necesita definir el alcance?",
    briefingAction: "Enviar briefing a ingeniería",
    detailTitle: "Construcción del cortador",
    detailBody: "Cinco recursos publicados en el catálogo actual.",
    features: [
      ["Cuchilla de rodamiento", "Corte por rotación"],
      ["Cuerpo de aluminio", "Construcción ligera y resistente"],
      ["Placa con rodillos", "Guía contra desplazamiento"],
      ["Herramienta trasera", "Desbarbador y cuchilla de repuesto"],
      ["Mango antideslizante", "Ajuste rotativo confortable"],
    ],
    note: "Los parámetros del equipo son nominales. La condición del tubo, tolerancias y acabado del corte se confirman en la propuesta técnica.",
  },
} as const;

export default function TubeCuttingWorkbench() {
  const { locale } = useLocale();
  const { addItem } = useQuote();
  const c = copy[locale];
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addService = () => {
    addItem({
      productCode: TUBE_CUTTING_SERVICE.productCode,
      variantId: TUBE_CUTTING_SERVICE.variantId,
      material: "special",
      quantity,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <SiteShell>
      <div className="tube-cutting-workbench flex h-full min-h-0 flex-col px-5 pb-4 pt-3 sm:px-9 sm:pb-6 sm:pt-4 lg:px-12">
        <header className="tube-cutting-header flex shrink-0 items-end justify-between gap-6 border-b border-line pb-3">
          <div>
            <Link href="/skid-services" className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.13em] text-ink-faint hover:text-gold">
              <ArrowLeft className="h-3.5 w-3.5" />
              {c.back}
            </Link>
            <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.context}</p>
          </div>
          <span className="font-mono text-[10px] font-bold text-ink-faint">{c.code}</span>
        </header>

        <div className="tube-cutting-content min-h-0 flex-1 overflow-y-auto lg:overflow-hidden">
          <section className="tube-cutting-hero grid min-h-0 gap-6 py-4 lg:h-[calc(100%-132px)] lg:grid-cols-[minmax(380px,0.84fr)_minmax(560px,1.16fr)]">
            <div className="flex min-h-0 flex-col justify-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.family}</p>
              <h1 className="mt-2 text-[clamp(46px,5.2vw,78px)] font-bold leading-[0.92] text-ink">{c.title}</h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">{c.body}</p>

              <dl className="mt-5 grid grid-cols-3 border-y border-line">
                <Spec label={c.range} value={c.rangeValue} icon={<Ruler className="h-4 w-4" />} />
                <Spec label={c.size} value={c.sizeValue} />
                <Spec label={c.weight} value={c.weightValue} icon={<Weight className="h-4 w-4" />} />
              </dl>

              <div className="tube-cutting-quote mt-5 border border-line bg-surface-card p-4">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint">{c.quote}</span>
                    <strong className="mt-1 block text-base text-ink">{c.code}</strong>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint">{c.quantity}</span>
                    <Quantity value={quantity} onChange={setQuantity} />
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
                  <button type="button" onClick={addService} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-strong px-4 text-xs font-bold text-white hover:bg-gold hover:text-black">
                    {added ? <Check className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                    {added ? c.added : c.add}
                  </button>
                  <Link href="/quote" className="inline-flex min-h-10 items-center justify-center rounded-md border border-line px-3 text-xs font-bold text-ink hover:border-gold">
                    {c.open}
                  </Link>
                </div>
                <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-3">
                  <span className="text-[10px] text-ink-faint">{c.briefing}</span>
                  <Link href="/skid-services?view=briefing" className="inline-flex items-center gap-2 text-[10px] font-bold text-gold-deep hover:text-ink">
                    {c.briefingAction}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <figure className="tube-cutting-image relative min-h-[300px] overflow-hidden bg-[#070809]">
              <Image
                src={BANNER_SRC}
                alt={c.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/88 via-black/25 to-transparent p-5 text-white">
                <strong className="block text-lg">{c.detailTitle}</strong>
                <span className="mt-1 block text-[11px] text-white/62">{c.detailBody}</span>
              </figcaption>
            </figure>
          </section>

          <section className="tube-cutting-features border-t border-line pt-3 lg:h-[132px]">
            <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-5">
              {c.features.map(([title, body], index) => (
                <div key={title} className="min-w-0 bg-surface-card px-3 py-3">
                  <span className="font-mono text-[9px] font-bold text-gold-deep">0{index + 1}</span>
                  <strong className="mt-1 block text-xs text-ink">{title}</strong>
                  <span className="mt-0.5 block text-[9px] leading-snug text-ink-faint">{body}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[9px] leading-relaxed text-ink-faint">{c.note}</p>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}

function Spec({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="min-w-0 border-r border-line px-3 py-3 first:pl-0 last:border-r-0 last:pr-0">
      <span className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.1em] text-ink-faint">
        {icon}
        {label}
      </span>
      <strong className="mt-1.5 block text-sm text-ink">{value}</strong>
    </div>
  );
}

function Quantity({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="mt-1 flex h-9 w-[106px] items-center border border-line bg-surface">
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} className="grid h-full w-8 place-items-center text-ink-faint hover:text-ink" aria-label="Diminuir">
        <Minus className="h-3.5 w-3.5" />
      </button>
      <input
        value={value}
        onChange={(event) => onChange(Math.min(9999, Math.max(1, Number(event.target.value) || 1)))}
        inputMode="numeric"
        aria-label="Quantidade"
        className="h-full min-w-0 flex-1 border-x border-line bg-transparent text-center font-mono text-xs font-bold text-ink outline-none"
      />
      <button type="button" onClick={() => onChange(Math.min(9999, value + 1))} className="grid h-full w-8 place-items-center text-ink-faint hover:text-ink" aria-label="Aumentar">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
