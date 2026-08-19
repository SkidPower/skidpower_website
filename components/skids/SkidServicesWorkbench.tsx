"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clipboard,
  DraftingCompass,
  FileText,
  Send,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import { TUBE_BENDING_SERVICE, TUBE_CUTTING_SERVICE } from "@/lib/services-catalog";

const BANNER_SRC = "/assets/skid-services/corte_tubo_banner.c393f4cf.png";
const BENDING_SRC = "/assets/skid-services/tube-bending/tube-bending-hero.b8f82444.png";
const DRAFT_KEY = "skidpower-project-brief";
const TO_EMAIL = "vendas@skidpower.com";

type View = "overview" | "briefing";
type Status = "idle" | "sending" | "sent" | "error" | "copied";

interface ProjectBrief {
  name: string;
  company: string;
  email: string;
  phone: string;
  projectType: string;
  stage: string;
  application: string;
  challenge: string;
  deliverables: string[];
  timeline: string;
  website: string;
  startedAt: number;
}

const emptyBrief = (): ProjectBrief => ({
  name: "",
  company: "",
  email: "",
  phone: "",
  projectType: "",
  stage: "",
  application: "",
  challenge: "",
  deliverables: [],
  timeline: "",
  website: "",
  startedAt: Date.now(),
});

const copy = {
  pt: {
    context: "Serviços / Engenharia aplicada",
    title: "Serviços",
    brand: "Skid Power",
    family: "Coengenharia industrial",
    eyebrow: "Da necessidade ao escopo técnico",
    lead: "Desenvolva seu projeto",
    accent: "com a nossa engenharia.",
    body: "Traga o desafio, a aplicação e as interfaces conhecidas. A Skid Power organiza o briefing, discute alternativas e transforma a necessidade em um escopo técnico para desenvolvimento conjunto.",
    start: "Estruturar meu projeto",
    process: [
      ["Briefing", "Aplicação, desafio e prazo"],
      ["Engenharia", "Arquitetura e interfaces"],
      ["Proposta", "Escopo técnico definido"],
    ],
    catalog: "Serviços disponíveis",
    catalogBody: "Itens documentados que podem entrar diretamente na Lista de cotação.",
    tube: "Corte de tubo",
    tubeBody: "Preparação por corte tipo rolamento, em faixa publicada de 5 a 50 mm.",
    tubeMeta: "Serviço técnico",
    viewTube: "Ver serviço",
    addTube: "Adicionar à cotação",
    bend: "Dobra de tubo",
    bendBody: "Método documentado para preparar, calcular, executar, inspecionar e liberar dobras conforme cada projeto.",
    viewBend: "Ver dobra e documentos",
    addBend: "Adicionar à cotação",
    added: "Adicionado",
    custom: "Desenvolva seu projeto com a gente",
    customBody: "Para conjuntos especiais, integração, adequações e demandas que ainda precisam ganhar forma técnica.",
    buildBrief: "Iniciar briefing",
    back: "Voltar aos serviços",
    briefEyebrow: "Briefing de projeto",
    briefTitle: "Conte o essencial.",
    briefBody: "Os campos organizam uma mensagem técnica para a engenharia Skid Power. Você revisa o contexto e envia direto pelo site.",
    briefPromise: "O e-mail chega estruturado",
    briefPromiseBody: "Contato, estágio, aplicação, desafio, entregáveis e prazo seguem em um único documento.",
    fields: {
      name: "Nome",
      company: "Empresa",
      email: "E-mail corporativo",
      phone: "Telefone",
      projectType: "Tipo de projeto",
      stage: "Estágio atual",
      application: "Aplicação / equipamento",
      challenge: "O que precisa ser desenvolvido?",
      deliverables: "Entregáveis desejados",
      timeline: "Horizonte do projeto",
    },
    projectTypes: ["Novo conjunto", "Adequação / retrofit", "Integração de componentes", "Engenharia de aplicação", "Outro desafio"],
    stages: ["Conceito inicial", "Engenharia básica", "Engenharia detalhada", "Manutenção / melhoria", "Demanda urgente"],
    deliverables: ["Estudo técnico", "Seleção de componentes", "Painel montado", "Skid / conjunto", "Documentação", "Fabricação"],
    timelines: ["A definir", "Até 30 dias", "30 a 60 dias", "60 a 90 dias", "Acima de 90 dias"],
    applicationPlaceholder: "Ex.: painel de selagem para bomba centrífuga",
    challengePlaceholder: "Descreva a condição atual, as interfaces já conhecidas e o resultado esperado.",
    send: "Enviar briefing",
    sending: "Enviando...",
    sent: "Briefing enviado",
    sentBody: "A engenharia recebeu o contexto. O rascunho foi mantido para sua conferência.",
    fallback: "Abrir no meu e-mail",
    copied: "Briefing copiado",
    required: "Preencha contato, empresa, e-mail, telefone e o desafio do projeto.",
    error: "Não foi possível enviar agora. O briefing continua salvo neste navegador.",
  },
  en: {
    context: "Services / Applied engineering",
    title: "Skid Power",
    brand: "Services",
    family: "Industrial co-engineering",
    eyebrow: "From need to technical scope",
    lead: "Develop your project",
    accent: "with our engineering team.",
    body: "Bring the challenge, application and known interfaces. Skid Power structures the brief, discusses alternatives and turns the need into a technical scope for joint development.",
    start: "Structure my project",
    process: [
      ["Brief", "Application, challenge and timing"],
      ["Engineering", "Architecture and interfaces"],
      ["Proposal", "Defined technical scope"],
    ],
    catalog: "Available services",
    catalogBody: "Documented items that can be added directly to the Quote list.",
    tube: "Tube cutting",
    tubeBody: "Roller-type cutting preparation within the published 5 to 50 mm range.",
    tubeMeta: "Technical service",
    viewTube: "View service",
    addTube: "Add to quote",
    bend: "Tube bending",
    bendBody: "A documented method to prepare, calculate, execute, inspect and release bends for each project.",
    viewBend: "View bending and documents",
    addBend: "Add to quote",
    added: "Added",
    custom: "Develop your project with us",
    customBody: "For special assemblies, integration, adaptations and needs that still require technical definition.",
    buildBrief: "Start briefing",
    back: "Back to services",
    briefEyebrow: "Project briefing",
    briefTitle: "Tell us what matters.",
    briefBody: "The fields organize a technical message for Skid Power engineering. Review the context and send it directly from the site.",
    briefPromise: "A structured email reaches engineering",
    briefPromiseBody: "Contact, stage, application, challenge, deliverables and timing stay in one clear document.",
    fields: {
      name: "Name",
      company: "Company",
      email: "Business email",
      phone: "Phone",
      projectType: "Project type",
      stage: "Current stage",
      application: "Application / equipment",
      challenge: "What needs to be developed?",
      deliverables: "Desired deliverables",
      timeline: "Project horizon",
    },
    projectTypes: ["New assembly", "Adaptation / retrofit", "Component integration", "Application engineering", "Another challenge"],
    stages: ["Initial concept", "Basic engineering", "Detailed engineering", "Maintenance / improvement", "Urgent demand"],
    deliverables: ["Technical study", "Component selection", "Assembled panel", "Skid / assembly", "Documentation", "Manufacturing"],
    timelines: ["To be defined", "Up to 30 days", "30 to 60 days", "60 to 90 days", "Over 90 days"],
    applicationPlaceholder: "E.g. seal support panel for a centrifugal pump",
    challengePlaceholder: "Describe the current condition, known interfaces and expected result.",
    send: "Send briefing",
    sending: "Sending...",
    sent: "Briefing sent",
    sentBody: "Engineering received the context. The draft was kept for your review.",
    fallback: "Open in my email",
    copied: "Briefing copied",
    required: "Complete contact, company, email, phone and the project challenge.",
    error: "We could not send it now. The briefing remains saved in this browser.",
  },
  es: {
    context: "Servicios / Ingeniería aplicada",
    title: "Servicios",
    brand: "Skid Power",
    family: "Coingeniería industrial",
    eyebrow: "De la necesidad al alcance técnico",
    lead: "Desarrolle su proyecto",
    accent: "con nuestra ingeniería.",
    body: "Traiga el desafío, la aplicación y las interfaces conocidas. Skid Power organiza el briefing, analiza alternativas y transforma la necesidad en un alcance técnico para desarrollo conjunto.",
    start: "Estructurar mi proyecto",
    process: [
      ["Briefing", "Aplicación, desafío y plazo"],
      ["Ingeniería", "Arquitectura e interfaces"],
      ["Propuesta", "Alcance técnico definido"],
    ],
    catalog: "Servicios disponibles",
    catalogBody: "Ítems documentados que pueden entrar directamente en la Lista de cotización.",
    tube: "Corte de tubo",
    tubeBody: "Preparación por corte tipo rodamiento, en rango publicado de 5 a 50 mm.",
    tubeMeta: "Servicio técnico",
    viewTube: "Ver servicio",
    addTube: "Agregar a cotización",
    bend: "Doblado de tubo",
    bendBody: "Método documentado para preparar, calcular, ejecutar, inspeccionar y liberar doblados según cada proyecto.",
    viewBend: "Ver doblado y documentos",
    addBend: "Agregar a cotización",
    added: "Agregado",
    custom: "Desarrolle su proyecto con nosotros",
    customBody: "Para conjuntos especiales, integración, adaptaciones y demandas que todavía requieren definición técnica.",
    buildBrief: "Iniciar briefing",
    back: "Volver a servicios",
    briefEyebrow: "Briefing de proyecto",
    briefTitle: "Cuente lo esencial.",
    briefBody: "Los campos organizan un mensaje técnico para la ingeniería Skid Power. Revise el contexto y envíelo directamente desde el sitio.",
    briefPromise: "El correo llega estructurado",
    briefPromiseBody: "Contacto, etapa, aplicación, desafío, entregables y plazo siguen en un solo documento.",
    fields: {
      name: "Nombre",
      company: "Empresa",
      email: "Correo corporativo",
      phone: "Teléfono",
      projectType: "Tipo de proyecto",
      stage: "Etapa actual",
      application: "Aplicación / equipo",
      challenge: "¿Qué necesita desarrollar?",
      deliverables: "Entregables deseados",
      timeline: "Horizonte del proyecto",
    },
    projectTypes: ["Nuevo conjunto", "Adecuación / retrofit", "Integración de componentes", "Ingeniería de aplicación", "Otro desafío"],
    stages: ["Concepto inicial", "Ingeniería básica", "Ingeniería detallada", "Mantenimiento / mejora", "Demanda urgente"],
    deliverables: ["Estudio técnico", "Selección de componentes", "Panel montado", "Skid / conjunto", "Documentación", "Fabricación"],
    timelines: ["A definir", "Hasta 30 días", "30 a 60 días", "60 a 90 días", "Más de 90 días"],
    applicationPlaceholder: "Ej.: panel de sellado para bomba centrífuga",
    challengePlaceholder: "Describa la condición actual, las interfaces conocidas y el resultado esperado.",
    send: "Enviar briefing",
    sending: "Enviando...",
    sent: "Briefing enviado",
    sentBody: "Ingeniería recibió el contexto. El borrador se mantuvo para su revisión.",
    fallback: "Abrir en mi correo",
    copied: "Briefing copiado",
    required: "Complete contacto, empresa, correo, teléfono y el desafío del proyecto.",
    error: "No fue posible enviar ahora. El briefing continúa guardado en este navegador.",
  },
} as const;

export default function SkidServicesWorkbench() {
  const searchParams = useSearchParams();
  const { locale } = useLocale();
  const { addItem } = useQuote();
  const c = copy[locale];
  const [view, setView] = useState<View>(
    searchParams.get("view") === "briefing" ? "briefing" : "overview",
  );
  const [addedService, setAddedService] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");
  const [brief, setBrief] = useState<ProjectBrief>(emptyBrief);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(DRAFT_KEY);
      if (stored) setBrief({ ...emptyBrief(), ...JSON.parse(stored) });
    } catch {
      window.sessionStorage.removeItem(DRAFT_KEY);
    }
  }, []);

  useEffect(() => {
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(brief));
  }, [brief]);

  const message = useMemo(() => buildBriefMessage(brief, c, locale), [brief, c, locale]);

  const addTubeCutting = () => {
    addItem({
      productCode: TUBE_CUTTING_SERVICE.productCode,
      variantId: TUBE_CUTTING_SERVICE.variantId,
      material: "special",
      quantity: 1,
    });
    setAddedService(TUBE_CUTTING_SERVICE.variantId);
    window.setTimeout(() => setAddedService(null), 1800);
  };

  const addTubeBending = () => {
    addItem({
      productCode: TUBE_BENDING_SERVICE.productCode,
      variantId: TUBE_BENDING_SERVICE.variantId,
      material: "special",
      quantity: 1,
    });
    setAddedService(TUBE_BENDING_SERVICE.variantId);
    window.setTimeout(() => setAddedService(null), 1800);
  };

  const update = (field: keyof ProjectBrief, value: string | string[]) => {
    setBrief((current) => ({ ...current, [field]: value }));
    setStatus("idle");
  };

  const toggleDeliverable = (value: string) => {
    update(
      "deliverables",
      brief.deliverables.includes(value)
        ? brief.deliverables.filter((item) => item !== value)
        : [...brief.deliverables, value].slice(0, 6),
    );
  };

  const isValid =
    brief.name.trim().length >= 2 &&
    brief.company.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email) &&
    brief.phone.trim().length >= 7 &&
    brief.challenge.trim().length >= 12;

  const openFallback = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    const subject = encodeURIComponent(`Projeto industrial · ${brief.company || "Skid Power"}`);
    const shortBody = encodeURIComponent(
      `${message.slice(0, 1200)}\n\n${locale === "en" ? "The full briefing was copied to the clipboard." : locale === "es" ? "El briefing completo fue copiado al portapapeles." : "O briefing completo foi copiado para a área de transferência."}`,
    );
    window.location.href = `mailto:${TO_EMAIL}?subject=${subject}&body=${shortBody}`;
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!isValid) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/project-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, brief }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error);
      setReference(result.reference);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <SiteShell>
      <div className="skid-services-workbench flex h-full min-h-0 flex-col px-5 pb-4 pt-3 sm:px-9 sm:pb-6 sm:pt-4 lg:px-12">
        <header className="skid-services-header flex shrink-0 items-end justify-between border-b border-line pb-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink-faint">{c.context}</p>
            <div className="mt-1.5 flex items-baseline gap-3">
              <h1 className="text-3xl font-bold leading-none text-ink sm:text-[40px]">
                {c.title} <span className="text-gold-gradient">{c.brand}</span>
              </h1>
              <span className="hidden border-l border-gold pl-3 text-xs font-semibold text-gold-deep sm:inline">{c.family}</span>
            </div>
          </div>
          {view === "briefing" && (
            <button
              type="button"
              onClick={() => setView("overview")}
              className="inline-flex min-h-9 items-center gap-2 text-xs font-bold text-ink-soft transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" />
              {c.back}
            </button>
          )}
        </header>

        {view === "overview" ? (
          <section className="skid-services-layout grid min-h-0 flex-1 gap-7 py-5 lg:grid-cols-[minmax(360px,0.88fr)_minmax(540px,1.12fr)]">
            <div className="skid-services-intro flex min-h-0 flex-col justify-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.eyebrow}</p>
              <h2 className="skid-services-title mt-3 max-w-[660px] text-[clamp(42px,4.6vw,70px)] font-bold leading-[0.94] text-ink">
                {c.lead} <span className="text-gold-gradient">{c.accent}</span>
              </h2>
              <p className="skid-services-body mt-5 max-w-[620px] text-sm leading-relaxed text-ink-soft sm:text-[15px]">{c.body}</p>
              <button
                type="button"
                onClick={() => setView("briefing")}
                className="skid-services-action mt-6 inline-flex min-h-11 w-fit items-center gap-3 rounded-md bg-strong px-5 text-sm font-bold text-white transition-colors hover:bg-gold hover:text-black"
              >
                {c.start}
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="skid-project-process mt-7 grid max-w-[620px] grid-cols-3 border-y border-line">
                {c.process.map(([label, value], index) => (
                  <div key={label} className="min-w-0 border-r border-line py-3 pr-3 last:border-r-0 last:pl-3 [&:not(:first-child)]:pl-3">
                    <span className="font-mono text-[9px] font-bold text-gold-deep">0{index + 1}</span>
                    <strong className="mt-1 block text-xs text-ink">{label}</strong>
                    <span className="mt-0.5 block text-[10px] leading-snug text-ink-faint">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="skid-service-catalog flex min-h-0 flex-col border-y border-line">
              <div className="flex shrink-0 items-end justify-between gap-5 py-3">
                <div>
                  <h2 className="text-lg font-extrabold text-ink">{c.catalog}</h2>
                  <p className="mt-1 text-[11px] text-ink-faint">{c.catalogBody}</p>
                </div>
                <span className="font-mono text-xs font-bold text-gold-deep">03</span>
              </div>

              <article className="skid-service-entry grid min-h-0 flex-1 border-t border-line lg:grid-cols-[minmax(220px,0.9fr)_minmax(260px,1.1fr)]">
                <Link href="/skid-services/tube-cutting" className="relative min-h-[150px] overflow-hidden bg-[#090a0c]">
                  <Image
                    src={BANNER_SRC}
                    alt={c.tube}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 32vw"
                    className="object-cover object-center transition-transform duration-500 hover:scale-[1.025]"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-black/78 px-2.5 py-1.5 text-[8px] font-black uppercase tracking-[0.12em] text-gold-bright">
                    5–50 mm
                  </span>
                </Link>
                <div className="flex min-h-0 flex-col justify-center px-5 py-4">
                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-gold-deep">{c.tubeMeta}</span>
                  <h3 className="mt-1 text-2xl font-extrabold text-ink">{c.tube}</h3>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-soft">{c.tubeBody}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link href="/skid-services/tube-cutting" className="inline-flex min-h-9 items-center gap-2 rounded-md border border-line px-3 text-[11px] font-bold text-ink hover:border-gold">
                      {c.viewTube}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <button type="button" onClick={addTubeCutting} className="inline-flex min-h-9 items-center gap-2 rounded-md bg-strong px-3 text-[11px] font-bold text-white hover:bg-gold hover:text-black">
                      {addedService === TUBE_CUTTING_SERVICE.variantId ? <Check className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />}
                      {addedService === TUBE_CUTTING_SERVICE.variantId ? c.added : c.addTube}
                    </button>
                  </div>
                </div>
              </article>

              <article className="skid-service-entry grid min-h-0 flex-1 border-t border-line lg:grid-cols-[minmax(220px,0.9fr)_minmax(260px,1.1fr)]">
                <Link href="/skid-services/tube-bending" className="relative min-h-[150px] overflow-hidden bg-[#090a0c]">
                  <Image
                    src={BENDING_SRC}
                    alt={c.bend}
                    fill
                    sizes="(max-width: 1024px) 100vw, 32vw"
                    className="object-cover object-center transition-transform duration-500 hover:scale-[1.025]"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-black/78 px-2.5 py-1.5 text-[8px] font-black uppercase tracking-[0.12em] text-gold-bright">
                    CLR · OD · WALL
                  </span>
                </Link>
                <div className="flex min-h-0 flex-col justify-center px-5 py-4">
                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-gold-deep">{c.tubeMeta}</span>
                  <h3 className="mt-1 text-2xl font-extrabold text-ink">{c.bend}</h3>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-soft">{c.bendBody}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link href="/skid-services/tube-bending" className="inline-flex min-h-9 items-center gap-2 rounded-md border border-line px-3 text-[11px] font-bold text-ink hover:border-gold">
                      {c.viewBend}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <button type="button" onClick={addTubeBending} className="inline-flex min-h-9 items-center gap-2 rounded-md bg-strong px-3 text-[11px] font-bold text-white hover:bg-gold hover:text-black">
                      {addedService === TUBE_BENDING_SERVICE.variantId ? <Check className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />}
                      {addedService === TUBE_BENDING_SERVICE.variantId ? c.added : c.addBend}
                    </button>
                  </div>
                </div>
              </article>

              <article className="skid-service-entry skid-service-entry-project grid min-h-0 flex-1 border-t border-line bg-strong text-white lg:grid-cols-[96px_minmax(0,1fr)_auto] lg:items-center">
                <div className="hidden h-full place-items-center border-r border-white/12 lg:grid">
                  <DraftingCompass className="h-8 w-8 text-gold-bright" strokeWidth={1.5} />
                </div>
                <div className="px-5 py-4">
                  <h3 className="text-lg font-extrabold">{c.custom}</h3>
                  <p className="mt-1.5 max-w-xl text-[11px] leading-relaxed text-white/62">{c.customBody}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setView("briefing")}
                  className="mx-5 mb-4 inline-flex min-h-9 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-gold px-4 text-[11px] font-black text-black hover:bg-white lg:mb-0 lg:ml-0"
                >
                  {c.buildBrief}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </article>
            </div>
          </section>
        ) : (
          <section className="skid-briefing-layout grid min-h-0 flex-1 gap-7 py-4 lg:grid-cols-[minmax(300px,0.72fr)_minmax(620px,1.28fr)]">
            <div className="skid-briefing-intro flex min-h-0 flex-col justify-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.briefEyebrow}</p>
              <h2 className="mt-3 max-w-lg text-[clamp(40px,4.5vw,66px)] font-bold leading-[0.94] text-ink">{c.briefTitle}</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-soft">{c.briefBody}</p>
              <div className="mt-6 border-y border-line py-4">
                <strong className="flex items-center gap-2 text-sm text-ink">
                  <FileText className="h-4 w-4 text-gold" />
                  {c.briefPromise}
                </strong>
                <p className="mt-2 text-xs leading-relaxed text-ink-faint">{c.briefPromiseBody}</p>
              </div>
              <p className="mt-4 font-mono text-[10px] text-ink-faint">PARA · {TO_EMAIL}</p>
            </div>

            <form onSubmit={submit} className="skid-brief-form min-h-0 overflow-y-auto border border-line bg-surface-card p-4">
              <div className="grid grid-cols-2 gap-2">
                <BriefInput label={c.fields.name} value={brief.name} onChange={(value) => update("name", value)} required />
                <BriefInput label={c.fields.company} value={brief.company} onChange={(value) => update("company", value)} required />
                <BriefInput label={c.fields.email} value={brief.email} type="email" onChange={(value) => update("email", value)} required />
                <BriefInput label={c.fields.phone} value={brief.phone} type="tel" onChange={(value) => update("phone", value)} required />
                <BriefSelect label={c.fields.projectType} value={brief.projectType} options={c.projectTypes} onChange={(value) => update("projectType", value)} />
                <BriefSelect label={c.fields.stage} value={brief.stage} options={c.stages} onChange={(value) => update("stage", value)} />
                <div className="col-span-2">
                  <BriefInput label={c.fields.application} value={brief.application} placeholder={c.applicationPlaceholder} onChange={(value) => update("application", value)} />
                </div>
                <label className="col-span-2 block">
                  <span className="text-[9px] font-bold uppercase tracking-[0.11em] text-ink-faint">{c.fields.challenge}</span>
                  <textarea
                    value={brief.challenge}
                    onChange={(event) => update("challenge", event.target.value.slice(0, 700))}
                    placeholder={c.challengePlaceholder}
                    rows={2}
                    required
                    className="mt-1 w-full resize-none border border-line bg-surface px-3 py-2 text-xs leading-relaxed text-ink outline-none placeholder:text-ink-faint focus:border-gold"
                  />
                </label>
                <fieldset className="col-span-2">
                  <legend className="text-[9px] font-bold uppercase tracking-[0.11em] text-ink-faint">{c.fields.deliverables}</legend>
                  <div className="mt-1 grid grid-cols-2 gap-1 sm:grid-cols-6">
                    {c.deliverables.map((item) => {
                      const selected = brief.deliverables.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleDeliverable(item)}
                          className={`min-h-9 border px-1.5 text-[9px] font-semibold leading-tight transition-colors ${
                            selected ? "border-gold bg-gold-wash text-ink" : "border-line text-ink-soft hover:border-gold"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <BriefSelect label={c.fields.timeline} value={brief.timeline} options={c.timelines} onChange={(value) => update("timeline", value)} />
                <label className="pointer-events-none absolute -left-[9999px]" aria-hidden>
                  Website
                  <input value={brief.website} tabIndex={-1} onChange={(event) => update("website", event.target.value)} />
                </label>
                <div className="flex items-end justify-end gap-2">
                  {status === "error" && (
                    <button type="button" onClick={openFallback} className="inline-flex min-h-9 items-center gap-2 rounded-md border border-line px-3 text-[10px] font-bold text-ink hover:border-gold">
                      <Clipboard className="h-3.5 w-3.5" />
                      {c.fallback}
                    </button>
                  )}
                  <button type="submit" disabled={status === "sending"} className="inline-flex min-h-9 items-center gap-2 rounded-md bg-strong px-4 text-xs font-bold text-white hover:bg-gold hover:text-black disabled:opacity-55">
                    <Send className="h-4 w-4" />
                    {status === "sending" ? c.sending : c.send}
                  </button>
                </div>
              </div>

              <div aria-live="polite" className="mt-2 min-h-3 text-[10px] font-semibold">
                {status === "sent" && <span className="text-gold-deep">{c.sent} · {reference}. {c.sentBody}</span>}
                {status === "copied" && <span className="text-gold-deep">{c.copied}</span>}
                {status === "error" && <span className="text-red-600">{isValid ? c.error : c.required}</span>}
              </div>
            </form>
          </section>
        )}
      </div>
    </SiteShell>
  );
}

function BriefInput({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block min-w-0">
      <span className="text-[9px] font-bold uppercase tracking-[0.11em] text-ink-faint">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-1 h-9 w-full border border-line bg-surface px-3 text-xs font-semibold text-ink outline-none placeholder:font-normal placeholder:text-ink-faint focus:border-gold"
      />
    </label>
  );
}

function BriefSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block min-w-0">
      <span className="text-[9px] font-bold uppercase tracking-[0.11em] text-ink-faint">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 h-9 w-full border border-line bg-surface px-3 text-xs font-semibold text-ink outline-none focus:border-gold"
      >
        <option value="">—</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function buildBriefMessage(
  brief: ProjectBrief,
  c: (typeof copy)[keyof typeof copy],
  locale: keyof typeof copy,
) {
  const none = locale === "en" ? "Not provided" : locale === "es" ? "No informado" : "Não informado";
  return [
    locale === "en" ? "PROJECT BRIEF · SKID POWER" : locale === "es" ? "BRIEFING DE PROYECTO · SKID POWER" : "BRIEFING DE PROJETO · SKID POWER",
    "",
    `${c.fields.name}: ${brief.name || none}`,
    `${c.fields.company}: ${brief.company || none}`,
    `${c.fields.email}: ${brief.email || none}`,
    `${c.fields.phone}: ${brief.phone || none}`,
    "",
    `${c.fields.projectType}: ${brief.projectType || none}`,
    `${c.fields.stage}: ${brief.stage || none}`,
    `${c.fields.application}: ${brief.application || none}`,
    `${c.fields.timeline}: ${brief.timeline || none}`,
    `${c.fields.deliverables}: ${brief.deliverables.length ? brief.deliverables.join(", ") : none}`,
    "",
    `${c.fields.challenge}:`,
    brief.challenge || none,
  ].join("\n");
}
