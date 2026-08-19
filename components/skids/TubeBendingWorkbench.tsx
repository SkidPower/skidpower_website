"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  Check,
  Download,
  FileText,
  GraduationCap,
  ListChecks,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import { TUBE_BENDING_SERVICE } from "@/lib/services-catalog";

const HERO = "/assets/skid-services/tube-bending/tube-bending-hero.b8f82444.png";
const GEOMETRY = "/assets/skid-services/tube-bending/tube-bending-geometry.42d5ba51.png";

const DOCUMENTS = [
  {
    kind: "manual",
    language: "PT",
    href: "/assets/catalogs/Skid Power Dobra de Tubos.pdf",
  },
  {
    kind: "manual",
    language: "EN",
    href: "/assets/catalogs/Skid Power Tube Bending.pdf",
  },
  {
    kind: "training",
    language: "PT",
    href: "/assets/catalogs/Skid Power Treinamento Dobra de Tubos.pdf",
  },
  {
    kind: "training",
    language: "EN",
    href: "/assets/catalogs/Skid Power Tube Bending Training.pdf",
  },
] as const;

type View = "overview" | "method" | "documents";

const copy = {
  pt: {
    back: "Serviços Skid Power",
    context: "Serviços / Fabricação de tubing",
    code: "SERV-DOBRA",
    tabs: { overview: "Visão geral", method: "Método", documents: "Documentos" },
    eyebrow: "Geometria controlada · evidência registrada",
    title: "Dobra de tubos",
    lead: "Serviço técnico desenvolvido a partir do desenho, material, raio, planos e critérios de aceitação de cada projeto. A engenharia valida capacidade, ferramental, sequência e inspeção antes da proposta.",
    badges: ["Independente de fabricante", "Qualificação por combinação", "Liberação medida"],
    scope: "O que define o serviço",
    scopeItems: [
      ["Tubo", "material, norma, OD, parede e condição"],
      ["Geometria", "ângulos, CLR, pernas, offsets e planos"],
      ["Processo", "equipamento, ferramental, sequência e compensação"],
      ["Aceitação", "tolerâncias, ovalização, superfície e registros"],
    ],
    quote: "Solicitar este serviço",
    quantity: "Quantidade de serviços",
    add: "Adicionar à cotação",
    added: "Adicionado",
    open: "Abrir lista",
    briefing: "Projeto ainda sem definição completa?",
    briefingAction: "Enviar briefing à engenharia",
    disclaimer: "Nenhuma capacidade ou tolerância é presumida. A proposta técnica é emitida somente após validação dos dados reais.",
    methodTitle: "Da referência à liberação",
    methodLead: "Cinco portões mantêm segurança, geometria e rastreabilidade na mesma sequência.",
    methodSteps: [
      ["Planejar", "desenho, material e critérios"],
      ["Preparar", "corte, rebarba, datum e marcação"],
      ["Dobrar", "sequência e compensação qualificadas"],
      ["Inspecionar", "ângulo, pernas, plano e superfície"],
      ["Liberar", "status, autoridade e registro"],
    ],
    formulas: "Cálculos de preparação",
    formulaItems: ["SB = R × tan(θ/2)", "BA = π × R × θ / 180", "Offset: L = O / sin(θ)"],
    formulaNote: "A geometria prepara o trabalho; dedução e retorno elástico são controles do conjunto real.",
    releaseGate: "Portão de liberação",
    releaseBody: "Identidade, ângulo, pernas, plano, superfície, extremidades e critérios de parede/ovalização quando exigidos.",
    documentsTitle: "Biblioteca de dobra de tubos",
    documentsLead: "Manual técnico e treinamento em português e inglês. Conteúdo autoral SkidPower, sem marcas, ilustrações ou instruções proprietárias de terceiros.",
    manual: "Manual técnico",
    training: "Treinamento",
    manualBody: "Método completo para preparação, geometria, execução, inspeção, defeitos, briefing e avaliação.",
    trainingBody: "Apresentação de 18 slides para condução em sala, integração operacional e reciclagem.",
    download: "Baixar PDF",
    language: "Idioma",
    docNote: "Use estes materiais junto do desenho, procedimento SST, manual do equipamento e plano de inspeção aplicáveis.",
  },
  en: {
    back: "Skid Power Services",
    context: "Services / Tubing fabrication",
    code: "SERV-BEND",
    tabs: { overview: "Overview", method: "Method", documents: "Documents" },
    eyebrow: "Controlled geometry · recorded evidence",
    title: "Tube bending",
    lead: "A technical service developed from each project's drawing, material, radius, planes and acceptance criteria. Engineering validates capacity, tooling, sequence and inspection before the proposal.",
    badges: ["Manufacturer-independent", "Combination qualification", "Measured release"],
    scope: "What defines the service",
    scopeItems: [["Tube", "material, standard, OD, wall and condition"], ["Geometry", "angles, CLR, legs, offsets and planes"], ["Process", "equipment, tooling, sequence and compensation"], ["Acceptance", "tolerances, ovality, surface and records"]],
    quote: "Request this service",
    quantity: "Service quantity",
    add: "Add to quote",
    added: "Added",
    open: "Open list",
    briefing: "Is the project scope still incomplete?",
    briefingAction: "Send a brief to engineering",
    disclaimer: "No capacity or tolerance is assumed. The technical proposal is issued only after the real inputs are validated.",
    methodTitle: "From reference to release",
    methodLead: "Five gates keep safety, geometry and traceability in one sequence.",
    methodSteps: [["Plan", "drawing, material and criteria"], ["Prepare", "cut, deburr, datum and marking"], ["Bend", "qualified sequence and compensation"], ["Inspect", "angle, legs, plane and surface"], ["Release", "status, authority and record"]],
    formulas: "Preparation calculations",
    formulaItems: ["SB = R × tan(θ/2)", "BA = π × R × θ / 180", "Offset: L = O / sin(θ)"],
    formulaNote: "Geometry prepares the work; machine deduction and springback are controls for the real combination.",
    releaseGate: "Release gate",
    releaseBody: "Identity, angle, legs, plane, surface, ends and wall/ovality criteria when required.",
    documentsTitle: "Tube-bending library",
    documentsLead: "Technical manual and training in Portuguese and English. Original SkidPower content with no third-party brands, artwork or proprietary instructions.",
    manual: "Technical manual",
    training: "Training deck",
    manualBody: "Complete method for preparation, geometry, execution, inspection, defects, service brief and assessment.",
    trainingBody: "An 18-slide presentation for instructor-led sessions, operational onboarding and refreshers.",
    download: "Download PDF",
    language: "Language",
    docNote: "Use these materials with the applicable drawing, EHS procedure, equipment manual and inspection plan.",
  },
  es: {
    back: "Servicios Skid Power",
    context: "Servicios / Fabricación de tubing",
    code: "SERV-DOBRA",
    tabs: { overview: "Visión general", method: "Método", documents: "Documentos" },
    eyebrow: "Geometría controlada · evidencia registrada",
    title: "Doblado de tubos",
    lead: "Servicio técnico desarrollado a partir del plano, material, radio, planos de doblado y criterios de aceptación de cada proyecto. Ingeniería valida capacidad, herramental, secuencia e inspección antes de la propuesta.",
    badges: ["Independiente del fabricante", "Calificación por combinación", "Liberación medida"],
    scope: "Qué define el servicio",
    scopeItems: [["Tubo", "material, norma, OD, espesor y condición"], ["Geometría", "ángulos, CLR, tramos, offsets y planos"], ["Proceso", "equipo, herramental, secuencia y compensación"], ["Aceptación", "tolerancias, ovalidad, superficie y registros"]],
    quote: "Solicitar este servicio",
    quantity: "Cantidad de servicios",
    add: "Agregar a cotización",
    added: "Agregado",
    open: "Abrir lista",
    briefing: "¿El proyecto aún no tiene alcance completo?",
    briefingAction: "Enviar briefing a ingeniería",
    disclaimer: "No se presume capacidad ni tolerancia. La propuesta técnica se emite solo después de validar los datos reales.",
    methodTitle: "De la referencia a la liberación",
    methodLead: "Cinco etapas mantienen seguridad, geometría y trazabilidad en una sola secuencia.",
    methodSteps: [["Planificar", "plano, material y criterios"], ["Preparar", "corte, rebaba, datum y marcado"], ["Doblar", "secuencia y compensación calificadas"], ["Inspeccionar", "ángulo, tramos, plano y superficie"], ["Liberar", "estado, autoridad y registro"]],
    formulas: "Cálculos de preparación",
    formulaItems: ["SB = R × tan(θ/2)", "BA = π × R × θ / 180", "Offset: L = O / sin(θ)"],
    formulaNote: "La geometría prepara el trabajo; deducción y retorno elástico son controles del conjunto real.",
    releaseGate: "Etapa de liberación",
    releaseBody: "Identidad, ángulo, tramos, plano, superficie, extremos y criterios de pared/ovalidad cuando se exijan.",
    documentsTitle: "Biblioteca de doblado de tubos",
    documentsLead: "Manual técnico y entrenamiento en portugués e inglés. Contenido original SkidPower, sin marcas, ilustraciones ni instrucciones propietarias de terceros.",
    manual: "Manual técnico",
    training: "Entrenamiento",
    manualBody: "Método completo para preparación, geometría, ejecución, inspección, defectos, briefing y evaluación.",
    trainingBody: "Presentación de 18 diapositivas para sesiones con instructor, integración operativa y reciclaje.",
    download: "Descargar PDF",
    language: "Idioma",
    docNote: "Use estos materiales con el plano, procedimiento SST, manual del equipo y plan de inspección aplicables.",
  },
} as const;

export default function TubeBendingWorkbench() {
  const { locale } = useLocale();
  const { addItem } = useQuote();
  const c = copy[locale];
  const [view, setView] = useState<View>("overview");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addService = () => {
    addItem({
      productCode: TUBE_BENDING_SERVICE.productCode,
      variantId: TUBE_BENDING_SERVICE.variantId,
      material: "special",
      quantity,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <SiteShell>
      <div className="tube-bending-workbench flex h-full min-h-0 flex-col px-5 pb-4 pt-3 sm:px-9 sm:pb-6 sm:pt-4 lg:px-12">
        <header className="flex shrink-0 items-end justify-between gap-5 border-b border-line pb-3">
          <div>
            <Link href="/skid-services" className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.13em] text-ink-faint hover:text-gold">
              <ArrowLeft className="h-3.5 w-3.5" />
              {c.back}
            </Link>
            <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.context}</p>
          </div>
          <span className="font-mono text-[10px] font-bold text-ink-faint">{c.code}</span>
        </header>

        <nav className="flex shrink-0 gap-1 border-b border-line py-2" aria-label={c.title}>
          {(["overview", "method", "documents"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setView(item)}
              aria-current={view === item ? "page" : undefined}
              className={`min-h-9 rounded-md px-4 text-[10px] font-bold transition-colors ${
                view === item ? "bg-strong text-white" : "text-ink-faint hover:bg-gold-wash hover:text-ink"
              }`}
            >
              {c.tabs[item]}
            </button>
          ))}
        </nav>

        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
          {view === "overview" && (
            <section className="grid min-h-full gap-7 py-5 lg:grid-cols-[minmax(430px,0.95fr)_minmax(520px,1.05fr)]">
              <div className="flex min-h-0 flex-col justify-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.eyebrow}</p>
                <h1 className="mt-2 text-[clamp(48px,5.4vw,82px)] font-bold leading-[0.9] text-ink">{c.title}</h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">{c.lead}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {c.badges.map((badge) => (
                    <span key={badge} className="rounded-full border border-line bg-surface-card px-3 py-1.5 text-[9px] font-bold text-ink-soft">
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="mt-5 border-y border-line py-4">
                  <h2 className="text-[10px] font-bold uppercase tracking-[0.13em] text-ink-faint">{c.scope}</h2>
                  <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-3">
                    {c.scopeItems.map(([title, body], index) => (
                      <div key={title} className="grid grid-cols-[26px_1fr] gap-2">
                        <span className="font-mono text-[9px] font-black text-gold-deep">0{index + 1}</span>
                        <p className="text-[10px] leading-relaxed text-ink-faint"><strong className="block text-xs text-ink">{title}</strong>{body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex min-h-0 flex-col">
                <figure className="relative min-h-[300px] flex-1 overflow-hidden bg-[#08090b]">
                  <Image src={HERO} alt={c.title} fill priority sizes="(max-width: 1024px) 100vw, 52vw" className="object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/45 to-transparent p-5 pt-16 text-white">
                    <strong className="text-lg">{c.code}</strong>
                    <p className="mt-1 max-w-lg text-[10px] leading-relaxed text-white/65">{c.disclaimer}</p>
                  </figcaption>
                </figure>

                <div className="grid shrink-0 gap-3 border border-t-0 border-line bg-surface-card p-4 sm:grid-cols-[1fr_auto]">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink-faint">{c.quote}</span>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <Quantity value={quantity} onChange={setQuantity} />
                      <button type="button" onClick={addService} className="inline-flex min-h-10 items-center gap-2 rounded-md bg-strong px-4 text-xs font-bold text-white hover:bg-gold hover:text-black">
                        {added ? <Check className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                        {added ? c.added : c.add}
                      </button>
                      <Link href="/quote" className="inline-flex min-h-10 items-center rounded-md border border-line px-3 text-xs font-bold text-ink hover:border-gold">{c.open}</Link>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center border-t border-line pt-3 text-right sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                    <span className="text-[9px] text-ink-faint">{c.briefing}</span>
                    <Link href="/skid-services?view=briefing" className="mt-1 text-[10px] font-bold text-gold-deep hover:text-ink">{c.briefingAction}</Link>
                  </div>
                </div>
              </div>
            </section>
          )}

          {view === "method" && (
            <section className="grid min-h-full gap-7 py-5 lg:grid-cols-[minmax(520px,1.08fr)_minmax(390px,0.92fr)]">
              <div className="flex min-h-0 flex-col justify-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.code}</p>
                <h1 className="mt-2 text-[clamp(40px,4.6vw,68px)] font-bold leading-[0.94] text-ink">{c.methodTitle}</h1>
                <p className="mt-3 text-sm text-ink-soft">{c.methodLead}</p>
                <div className="mt-5 space-y-2">
                  {c.methodSteps.map(([title, body], index) => (
                    <div key={title} className={`grid grid-cols-[52px_120px_1fr] items-center border px-3 py-2.5 ${index === 4 ? "border-gold bg-strong text-white" : "border-line bg-surface-card"}`}>
                      <span className="font-mono text-[10px] font-black text-gold">0{index + 1}</span>
                      <strong className="text-xs">{title}</strong>
                      <span className={`text-[10px] ${index === 4 ? "text-white/65" : "text-ink-faint"}`}>{body}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid min-h-0 content-center gap-4">
                <figure className="relative aspect-[16/9] overflow-hidden border border-line bg-white">
                  <Image src={GEOMETRY} alt={c.formulas} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-contain" />
                </figure>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="border border-line bg-surface-card p-4">
                    <Calculator className="h-5 w-5 text-gold-deep" />
                    <h2 className="mt-2 text-sm font-extrabold text-ink">{c.formulas}</h2>
                    <ul className="mt-2 space-y-1 font-mono text-[10px] font-bold text-ink-soft">
                      {c.formulaItems.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <p className="mt-3 text-[9px] leading-relaxed text-ink-faint">{c.formulaNote}</p>
                  </div>
                  <div className="border border-gold bg-gold-wash p-4">
                    <ShieldCheck className="h-5 w-5 text-gold-deep" />
                    <h2 className="mt-2 text-sm font-extrabold text-ink">{c.releaseGate}</h2>
                    <p className="mt-2 text-[10px] leading-relaxed text-ink-soft">{c.releaseBody}</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {view === "documents" && (
            <section className="flex min-h-full flex-col justify-center py-5">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.code}</p>
                  <h1 className="mt-2 text-[clamp(38px,4.4vw,64px)] font-bold leading-[0.94] text-ink">{c.documentsTitle}</h1>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">{c.documentsLead}</p>
                </div>
                <BookOpen className="h-11 w-11 text-gold" strokeWidth={1.4} />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {DOCUMENTS.map((document) => {
                  const isTraining = document.kind === "training";
                  return (
                    <article key={document.href} className="flex min-h-[220px] flex-col border border-line bg-surface-card p-4 transition-colors hover:border-gold">
                      <div className="flex items-start justify-between gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-md bg-strong text-gold">
                          {isTraining ? <GraduationCap className="h-5 w-5" /> : <BookOpen className="h-5 w-5" />}
                        </span>
                        <span className="rounded-full border border-line px-2 py-1 font-mono text-[9px] font-black text-gold-deep">{document.language}</span>
                      </div>
                      <h2 className="mt-4 text-lg font-extrabold text-ink">{isTraining ? c.training : c.manual}</h2>
                      <p className="mt-2 flex-1 text-[10px] leading-relaxed text-ink-faint">{isTraining ? c.trainingBody : c.manualBody}</p>
                      <a href={document.href} download className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-strong px-3 text-[11px] font-bold text-white hover:bg-gold hover:text-black">
                        <Download className="h-4 w-4" />
                        {c.download} · {document.language}
                      </a>
                    </article>
                  );
                })}
              </div>

              <div className="mt-4 flex items-start gap-3 border border-gold/45 bg-gold-wash p-3 text-[10px] leading-relaxed text-ink-soft">
                <ListChecks className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                <p>{c.docNote}</p>
              </div>
            </section>
          )}
        </div>
      </div>
    </SiteShell>
  );
}

function Quantity({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="flex h-10 w-[112px] items-center border border-line bg-surface" aria-label="Quantity">
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} className="grid h-full w-9 place-items-center text-ink-faint hover:text-ink" aria-label="Decrease">
        <Minus className="h-3.5 w-3.5" />
      </button>
      <input
        value={value}
        onChange={(event) => onChange(Math.min(9999, Math.max(1, Number(event.target.value) || 1)))}
        inputMode="numeric"
        aria-label="Quantity"
        className="h-full min-w-0 flex-1 border-x border-line bg-transparent text-center font-mono text-xs font-bold text-ink outline-none"
      />
      <button type="button" onClick={() => onChange(Math.min(9999, value + 1))} className="grid h-full w-9 place-items-center text-ink-faint hover:text-ink" aria-label="Increase">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
