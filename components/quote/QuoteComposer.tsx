"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clipboard,
  FileText,
  Mail,
  Minus,
  Plus,
  Send,
  Trash2,
} from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useQuote } from "@/components/providers/QuoteProvider";
import { getFittingMaterialLabel } from "@/lib/fittings-materials";
import {
  formatQuoteQuantity,
  formatQuoteVariant,
  getQuoteVariantById,
  getQuoteVariantDetails,
  getQuoteVariantSystem,
} from "@/lib/quote-catalog";
import { EMPTY_QUOTE_DRAFT, type QuoteDraft } from "@/lib/quote-types";

const DRAFT_KEY = "skidpower-quote-draft";
const TO_EMAIL = "vendas@skidpower.com";

const copy = {
  pt: {
    back: "Continuar selecionando",
    eyebrow: "Solicitação técnica",
    title: "Lista de cotação",
    count: "linhas selecionadas",
    empty: "Sua lista ainda está vazia.",
    emptyBody: "Selecione uma configuração no catálogo de conexões para iniciar.",
    browse: "Abrir conexões",
    remove: "Remover item",
    list: "Itens",
    compose: "Mensagem",
    from: "De",
    to: "Para",
    cc: "Cc",
    ccHint: "Cópia interna · mesmo domínio",
    ccError: "O Cc deve ser um e-mail válido do mesmo domínio do solicitante.",
    subject: "Assunto",
    subjectValue: "Solicitação de orçamento",
    name: "Nome",
    company: "Empresa",
    email: "E-mail corporativo",
    phone: "Telefone",
    city: "Cidade / UF de entrega",
    date: "Prazo desejado",
    application: "Aplicação",
    applicationOptions: ["Instrumentação", "Processo", "Manutenção", "Projeto OEM", "Outra aplicação"],
    fluid: "Fluido",
    fluidOptions: ["Ar / gás", "Água", "Óleo", "Vapor", "Químico", "A confirmar"],
    pressure: "Pressão de operação",
    notes: "Condições relevantes",
    noteOptions: ["Ambiente externo", "Vibração", "Alta temperatura", "Certificado de material", "Entrega parcial aceita"],
    intro: "Olá, equipe Skid Power. Gostaria de receber uma proposta para os itens selecionados.",
    technical: "Contexto técnico",
    delivery: "Entrega",
    send: "Enviar solicitação",
    sending: "Enviando...",
    sent: "Solicitação enviada",
    sentBody: "A lista foi mantida para sua conferência.",
    new: "Iniciar nova cotação",
    fallback: "Abrir no meu e-mail",
    fallbackHint: "O conteúdo completo será copiado antes de abrir seu aplicativo de e-mail.",
    required: "Preencha os campos essenciais e adicione ao menos um item.",
    error: "Não foi possível enviar agora. Seu rascunho foi preservado.",
    copied: "Mensagem copiada",
    unit: "un.",
    tube: "tubo",
    thread: "rosca",
    material: "material",
    flangeNPS: "Flange NPS",
    flangeClass: "classe",
    metric: "métrico",
    imperial: "polegada",
  },
  en: {
    back: "Continue selecting",
    eyebrow: "Technical request",
    title: "Quote list",
    count: "selected lines",
    empty: "Your list is still empty.",
    emptyBody: "Select a fitting configuration in the catalog to begin.",
    browse: "Browse fittings",
    remove: "Remove item",
    list: "Items",
    compose: "Message",
    from: "From",
    to: "To",
    cc: "Cc",
    ccHint: "Internal copy · same domain",
    ccError: "Cc must be a valid email on the requester's domain.",
    subject: "Subject",
    subjectValue: "Request for quotation",
    name: "Name",
    company: "Company",
    email: "Business email",
    phone: "Phone",
    city: "Delivery city / state",
    date: "Desired date",
    application: "Application",
    applicationOptions: ["Instrumentation", "Process", "Maintenance", "OEM project", "Other application"],
    fluid: "Fluid",
    fluidOptions: ["Air / gas", "Water", "Oil", "Steam", "Chemical", "To be confirmed"],
    pressure: "Operating pressure",
    notes: "Relevant conditions",
    noteOptions: ["Outdoor environment", "Vibration", "High temperature", "Material certificate", "Partial delivery accepted"],
    intro: "Hello Skid Power team. I would like to receive a proposal for the selected items.",
    technical: "Technical context",
    delivery: "Delivery",
    send: "Send request",
    sending: "Sending...",
    sent: "Request sent",
    sentBody: "The list was kept for your review.",
    new: "Start new quote",
    fallback: "Open in my email",
    fallbackHint: "The full content will be copied before your email application opens.",
    required: "Complete the essential fields and add at least one item.",
    error: "We could not send it now. Your draft has been preserved.",
    copied: "Message copied",
    unit: "pcs",
    tube: "tube",
    thread: "thread",
    material: "material",
    flangeNPS: "Flange NPS",
    flangeClass: "class",
    metric: "metric",
    imperial: "imperial",
  },
  es: {
    back: "Seguir seleccionando",
    eyebrow: "Solicitud técnica",
    title: "Lista de cotización",
    count: "líneas seleccionadas",
    empty: "Su lista todavía está vacía.",
    emptyBody: "Seleccione una configuración en el catálogo de conexiones para comenzar.",
    browse: "Abrir conexiones",
    remove: "Eliminar elemento",
    list: "Elementos",
    compose: "Mensaje",
    from: "De",
    to: "Para",
    cc: "Cc",
    ccHint: "Copia interna · mismo dominio",
    ccError: "Cc debe ser un correo válido del mismo dominio del solicitante.",
    subject: "Asunto",
    subjectValue: "Solicitud de cotización",
    name: "Nombre",
    company: "Empresa",
    email: "Correo corporativo",
    phone: "Teléfono",
    city: "Ciudad / estado de entrega",
    date: "Plazo deseado",
    application: "Aplicación",
    applicationOptions: ["Instrumentación", "Proceso", "Mantenimiento", "Proyecto OEM", "Otra aplicación"],
    fluid: "Fluido",
    fluidOptions: ["Aire / gas", "Agua", "Aceite", "Vapor", "Químico", "A confirmar"],
    pressure: "Presión de operación",
    notes: "Condiciones relevantes",
    noteOptions: ["Ambiente exterior", "Vibración", "Alta temperatura", "Certificado de material", "Entrega parcial aceptada"],
    intro: "Hola, equipo Skid Power. Me gustaría recibir una propuesta para los elementos seleccionados.",
    technical: "Contexto técnico",
    delivery: "Entrega",
    send: "Enviar solicitud",
    sending: "Enviando...",
    sent: "Solicitud enviada",
    sentBody: "La lista se mantuvo para su revisión.",
    new: "Iniciar nueva cotización",
    fallback: "Abrir en mi correo",
    fallbackHint: "El contenido completo será copiado antes de abrir su aplicación de correo.",
    required: "Complete los campos esenciales y agregue al menos un elemento.",
    error: "No fue posible enviar ahora. Su borrador fue preservado.",
    copied: "Mensaje copiado",
    unit: "un.",
    tube: "tubo",
    thread: "rosca",
    material: "material",
    flangeNPS: "Brida NPS",
    flangeClass: "clase",
    metric: "métrico",
    imperial: "pulgada",
  },
} as const;

type Status = "idle" | "sending" | "sent" | "error" | "copied";

export default function QuoteComposer() {
  const { locale } = useLocale();
  const c = copy[locale];
  const { items, itemCount, updateQuantity, removeItem, clearItems } = useQuote();
  const [draft, setDraft] = useState<QuoteDraft>(() => ({ ...EMPTY_QUOTE_DRAFT, startedAt: Date.now() }));
  const [mobilePanel, setMobilePanel] = useState<"items" | "compose">("items");
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(DRAFT_KEY);
      if (stored) setDraft({ ...EMPTY_QUOTE_DRAFT, ...JSON.parse(stored) });
    } catch {
      window.sessionStorage.removeItem(DRAFT_KEY);
    }
  }, []);

  useEffect(() => {
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [draft]);

  const subject = `${c.subjectValue}${draft.company ? ` · ${draft.company}` : ""} · ${itemCount} ${c.count}`;

  const resolvedItems = useMemo(
    () => items.flatMap((item) => {
      const resolved = getQuoteVariantById(item.variantId);
      return resolved ? [{ ...item, resolved }] : [];
    }),
    [items],
  );

  const setField = <K extends keyof QuoteDraft>(field: K, value: QuoteDraft[K]) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const buildText = () => {
    const lines = resolvedItems.map((item, index) => {
      const name = formatQuoteVariant(item.resolved, item.threadStandard, locale);
      const quantity = formatQuoteQuantity(item.resolved, item.quantity, locale);
      const details = getQuoteVariantDetails(item.resolved, locale);
      if (item.resolved.kind === "service") {
        return `${index + 1}. ${name} | ${quantity} | ${details}`;
      }
      return `${index + 1}. ${name} | ${getFittingMaterialLabel(item.material, locale)} | ${quantity} | ${c[getQuoteVariantSystem(item.resolved)]} | ${details}`;
    });
    return [
      subject,
      "",
      c.intro,
      "",
      ...lines,
      "",
      `${c.name}: ${draft.name}`,
      `${c.company}: ${draft.company}`,
      `${c.email}: ${draft.email}`,
      draft.ccEmail ? `${c.cc}: ${draft.ccEmail}` : "",
      `${c.phone}: ${draft.phone}`,
      `${c.delivery}: ${draft.cityState}${draft.desiredDate ? ` · ${draft.desiredDate}` : ""}`,
      `${c.technical}: ${draft.application || "-"} · ${draft.fluid || "-"} · ${draft.pressure || "-"} ${draft.pressure ? draft.pressureUnit : ""}`,
      draft.notes.length ? `${c.notes}: ${draft.notes.join(", ")}` : "",
    ].filter(Boolean).join("\n");
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const requesterDomain = draft.email.split("@")[1]?.toLowerCase() ?? "";
  const ccDomain = draft.ccEmail.split("@")[1]?.toLowerCase() ?? "";
  const ccValid = !draft.ccEmail || (
    emailPattern.test(draft.ccEmail) &&
    Boolean(requesterDomain) &&
    requesterDomain === ccDomain
  );
  const essentialReady =
    itemCount > 0 &&
    draft.name.trim() &&
    draft.company.trim() &&
    emailPattern.test(draft.email) &&
    ccValid &&
    draft.phone.trim() &&
    draft.cityState.trim() &&
    draft.desiredDate;

  const sendQuote = async () => {
    if (!essentialReady) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, items, draft }),
      });
      const result = (await response.json()) as { ok?: boolean; reference?: string };
      if (!response.ok || !result.ok) throw new Error("send-failed");
      setReference(result.reference ?? "");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const openMailFallback = async () => {
    const text = buildText();
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    const body = text.length > 1500
      ? `${c.intro}\n\n${itemCount} ${c.count}. ${c.fallbackHint}`
      : text;
    const cc = draft.ccEmail ? `&cc=${encodeURIComponent(draft.ccEmail)}` : "";
    window.location.href = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subject)}${cc}&body=${encodeURIComponent(body)}`;
  };

  return (
    <SiteShell>
      <div className="flex h-full min-h-0 flex-col px-5 pb-4 pt-4 sm:px-9 sm:pb-5 sm:pt-5 lg:px-12">
        <div className="flex shrink-0 items-end justify-between gap-4">
          <div>
            <Link href="/fittings/s68" className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-faint hover:text-gold-deep">
              <ArrowLeft className="h-3 w-3" /> {c.back}
            </Link>
            <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.15em] text-gold-deep">{c.eyebrow}</p>
            <h1 className="mt-1 text-2xl font-bold leading-none text-ink sm:text-3xl">{c.title}</h1>
          </div>
          <span className="font-mono text-[10px] text-ink-faint">{itemCount} {c.count}</span>
        </div>

        <div className="mt-3 grid h-10 shrink-0 grid-cols-2 border border-line lg:hidden">
          <button type="button" onClick={() => setMobilePanel("items")} className={`text-xs font-semibold ${mobilePanel === "items" ? "bg-strong text-white" : "text-ink-soft"}`}>{c.list}</button>
          <button type="button" onClick={() => setMobilePanel("compose")} className={`text-xs font-semibold ${mobilePanel === "compose" ? "bg-strong text-white" : "text-ink-soft"}`}>{c.compose}</button>
        </div>

        <div className="mt-3 grid min-h-0 flex-1 gap-3 lg:grid-cols-[minmax(300px,0.72fr)_minmax(0,1.28fr)]">
          <section className={`${mobilePanel === "items" ? "flex" : "hidden"} min-h-0 flex-col border border-line bg-surface/45 lg:flex`}>
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-line px-4">
              <span className="flex items-center gap-2 text-xs font-bold text-ink"><FileText className="h-4 w-4 text-gold-deep" />{c.list}</span>
              <span className="font-mono text-[10px] text-ink-faint">{itemCount}/50</span>
            </div>
            {resolvedItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                <Clipboard className="h-7 w-7 text-ink-faint" strokeWidth={1.5} />
                <h2 className="mt-3 text-base font-bold text-ink">{c.empty}</h2>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-ink-soft">{c.emptyBody}</p>
                <Link href="/#products" className="mt-4 inline-flex items-center gap-2 rounded-md bg-strong px-4 py-2.5 text-xs font-bold text-white hover:bg-gold">{c.browse}<ArrowRight className="h-3.5 w-3.5" /></Link>
              </div>
            ) : (
              <div className="soft-scroll min-h-0 flex-1 overflow-y-auto p-2" data-wheel-lock>
                {resolvedItems.map((item) => (
                  <article key={item.lineId} className="mb-2 grid grid-cols-[1fr_auto] gap-3 border border-line bg-surface-card p-3">
                    <div className="min-w-0">
                      <strong className="block truncate font-mono text-xs text-ink">{formatQuoteVariant(item.resolved, item.threadStandard, locale)}</strong>
                      <p className="mt-1 text-[10px] leading-relaxed text-ink-faint">
                        {item.resolved.kind === "service"
                          ? getQuoteVariantDetails(item.resolved, locale)
                          : `${c.material} ${getFittingMaterialLabel(item.material, locale)} · ${c[getQuoteVariantSystem(item.resolved)]} · ${getQuoteVariantDetails(item.resolved, locale)}`}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="inline-flex h-8 items-center border border-line">
                          <button type="button" onClick={() => updateQuantity(item.lineId, item.quantity - 1)} className="grid h-full w-8 place-items-center text-ink-faint hover:text-ink" aria-label="Diminuir"><Minus className="h-3 w-3" /></button>
                          <input value={item.quantity} onChange={(event) => updateQuantity(item.lineId, Number(event.target.value))} inputMode="numeric" aria-label="Quantidade" className="h-full w-12 border-x border-line text-center font-mono text-xs font-bold outline-none" />
                          <button type="button" onClick={() => updateQuantity(item.lineId, item.quantity + 1)} className="grid h-full w-8 place-items-center text-ink-faint hover:text-ink" aria-label="Aumentar"><Plus className="h-3 w-3" /></button>
                        </div>
                        {(item.resolved.kind === "tubing" || item.resolved.kind === "service") && (
                          <span className="text-[10px] font-semibold text-ink-faint">
                            {formatQuoteQuantity(item.resolved, item.quantity, locale).replace(/^\d+\s/, "")}
                          </span>
                        )}
                      </div>
                    </div>
                    <button type="button" onClick={() => removeItem(item.lineId)} className="grid h-8 w-8 place-items-center rounded-md text-ink-faint hover:bg-danger-surface hover:text-danger" aria-label={c.remove} title={c.remove}><Trash2 className="h-4 w-4" /></button>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className={`${mobilePanel === "compose" ? "flex" : "hidden"} min-h-0 flex-col overflow-hidden border border-line bg-surface-card lg:flex`}>
            <div className="shrink-0 border-b border-line bg-surface/35">
              <MailRow label={c.from} value={draft.email || c.email} muted={!draft.email} />
              <MailRow label={c.to} value={TO_EMAIL} />
              <MailInputRow
                label={c.cc}
                value={draft.ccEmail}
                placeholder={c.ccHint}
                onChange={(value) => setField("ccEmail", value)}
              />
              <MailRow label={c.subject} value={subject} strong />
            </div>

            <div className="soft-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5" data-wheel-lock>
              <p className="text-sm leading-relaxed text-ink">{c.intro}</p>
              <input value={draft.website} onChange={(event) => setField("website", event.target.value)} tabIndex={-1} autoComplete="off" className="absolute -left-[9999px] h-px w-px" aria-hidden />

              <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3">
                <ComposeField label={c.name} value={draft.name} onChange={(value) => setField("name", value)} required />
                <ComposeField label={c.company} value={draft.company} onChange={(value) => setField("company", value)} required />
                <ComposeField label={c.email} value={draft.email} onChange={(value) => setField("email", value)} type="email" required />
                <ComposeField label={c.phone} value={draft.phone} onChange={(value) => setField("phone", value)} type="tel" required />
                <ComposeField label={c.city} value={draft.cityState} onChange={(value) => setField("cityState", value)} required />
                <ComposeField label={c.date} value={draft.desiredDate} onChange={(value) => setField("desiredDate", value)} type="date" required />
              </div>

              <div className="my-4 h-px bg-line" />
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink-faint">{c.technical}</p>
              <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <SelectField label={c.application} value={draft.application} options={c.applicationOptions} onChange={(value) => setField("application", value)} />
                <SelectField label={c.fluid} value={draft.fluid} options={c.fluidOptions} onChange={(value) => setField("fluid", value)} />
                <label className="col-span-2 sm:col-span-1">
                  <span className="mb-1 block text-[9px] font-semibold text-ink-faint">{c.pressure}</span>
                  <span className="grid h-9 grid-cols-[1fr_58px] border-b border-line focus-within:border-gold">
                    <input value={draft.pressure} onChange={(event) => setField("pressure", event.target.value)} inputMode="decimal" className="min-w-0 bg-transparent text-sm outline-none" />
                    <select value={draft.pressureUnit} onChange={(event) => setField("pressureUnit", event.target.value as "bar" | "psi")} className="bg-transparent text-xs font-semibold outline-none"><option>bar</option><option>psi</option></select>
                  </span>
                </label>
              </div>

              <div className="mt-4">
                <p className="text-[9px] font-semibold text-ink-faint">{c.notes}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {c.noteOptions.map((note) => {
                    const checked = draft.notes.includes(note);
                    return (
                      <label key={note} className={`flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 text-[10px] font-semibold ${checked ? "border-gold bg-gold/8 text-ink" : "border-line text-ink-soft"}`}>
                        <input type="checkbox" checked={checked} onChange={() => setField("notes", checked ? draft.notes.filter((item) => item !== note) : [...draft.notes, note])} className="sr-only" />
                        <span className={`grid h-3.5 w-3.5 place-items-center border ${checked ? "border-gold bg-gold text-white" : "border-line bg-surface-card"}`}>{checked && <Check className="h-2.5 w-2.5" />}</span>
                        {note}
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="shrink-0 border-t border-line bg-surface-card p-3 sm:px-5">
              {status === "sent" ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div><strong className="text-xs text-success">{c.sent}</strong><p className="text-[10px] text-ink-faint">{reference} · {c.sentBody}</p></div>
                  <button type="button" onClick={() => { if (window.confirm(c.new)) { clearItems(); setDraft({ ...EMPTY_QUOTE_DRAFT, startedAt: Date.now() }); setStatus("idle"); } }} className="rounded-md border border-line px-3 py-2 text-xs font-semibold text-ink hover:border-gold">{c.new}</button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className={`text-[10px] ${status === "error" ? "text-danger" : "text-ink-faint"}`}>
                    {status === "error" ? (!ccValid ? c.ccError : essentialReady ? c.error : c.required) : status === "copied" ? c.copied : c.fallbackHint}
                  </p>
                  <div className="flex items-center gap-2">
                    {(status === "error" || status === "copied") && (
                      <button type="button" onClick={openMailFallback} className="inline-flex h-10 items-center gap-2 rounded-md border border-line px-3 text-xs font-semibold text-ink hover:border-gold"><Mail className="h-3.5 w-3.5" />{c.fallback}</button>
                    )}
                    <button type="button" disabled={status === "sending"} onClick={sendQuote} className="inline-flex h-10 items-center gap-2 rounded-md bg-strong px-4 text-xs font-bold text-white hover:bg-gold disabled:opacity-55"><Send className="h-3.5 w-3.5" />{status === "sending" ? c.sending : c.send}</button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}

function MailRow({ label, value, muted = false, strong = false }: { label: string; value: string; muted?: boolean; strong?: boolean }) {
  return (
    <div className="grid min-h-9 grid-cols-[62px_1fr] items-center border-b border-line/75 px-4 text-xs last:border-b-0 sm:grid-cols-[78px_1fr] sm:px-5">
      <span className="text-ink-faint">{label}</span>
      <span className={`${muted ? "text-ink-faint" : "text-ink"} ${strong ? "font-semibold" : ""}`}>{value}</span>
    </div>
  );
}

function MailInputRow({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid min-h-9 grid-cols-[62px_1fr] items-center border-b border-line/75 px-4 text-xs sm:grid-cols-[78px_1fr] sm:px-5">
      <span className="text-ink-faint">{label}</span>
      <input
        type="email"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-8 min-w-0 bg-transparent text-xs text-ink outline-none placeholder:text-ink-faint"
      />
    </label>
  );
}

function ComposeField({ label, value, onChange, type = "text", required = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; required?: boolean }) {
  return (
    <label className="min-w-0">
      <span className="mb-1 block text-[9px] font-semibold text-ink-faint">{label}{required ? " *" : ""}</span>
      <input type={type} value={value} onChange={(event) => onChange(event.target.value)} className="h-9 w-full border-b border-line bg-transparent text-sm text-ink outline-none focus:border-gold" />
    </label>
  );
}

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (value: string) => void }) {
  return (
    <label>
      <span className="mb-1 block text-[9px] font-semibold text-ink-faint">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="h-9 w-full border-b border-line bg-transparent text-xs text-ink outline-none focus:border-gold">
        <option value="">—</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}
