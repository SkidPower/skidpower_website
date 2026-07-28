"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Clipboard,
  Copy,
  Download,
  FileText,
  LockKeyhole,
  LoaderCircle,
  Mail,
  MapPin,
  MessageSquareText,
  Minus,
  PencilLine,
  Phone,
  Plus,
  Send,
  Trash2,
  UserRound,
} from "lucide-react";
import { LinkedinIcon, WhatsappIcon, YoutubeIcon } from "@/components/icons";
import SiteShell from "@/components/layout/SiteShell";
import { useLocale } from "@/components/providers/LocaleProvider";
import {
  QUOTE_RETURN_KEY,
  useQuote,
} from "@/components/providers/QuoteProvider";
import { getFittingMaterialLabel } from "@/lib/fittings-materials";
import {
  formatQuoteQuantity,
  formatQuoteVariant,
  getQuoteVariantById,
  getQuoteVariantDetails,
  getQuoteVariantHref,
  getQuoteVariantImage,
  getQuoteProductName,
  getQuoteVariantSystem,
} from "@/lib/quote-catalog";
import { EMPTY_QUOTE_DRAFT, type QuoteDraft } from "@/lib/quote-types";

const DRAFT_KEY = "skidpower-quote-draft";
const TO_EMAIL = "vendas@skidpower.com";
const YOUTUBE_URL = "https://www.youtube.com/@skidpower7054";
const LINKEDIN_URL = "https://br.linkedin.com/company/skid-power";
const WHATSAPP_URL =
  "https://wa.me/551145222237?text=Ol%C3%A1%2C%20quero%20solicitar%20um%20or%C3%A7amento%20com%20a%20Skid%20Power.";

const BRAZIL_STATES = [
  ["AC", "Acre"],
  ["AL", "Alagoas"],
  ["AP", "Amapá"],
  ["AM", "Amazonas"],
  ["BA", "Bahia"],
  ["CE", "Ceará"],
  ["DF", "Distrito Federal"],
  ["ES", "Espírito Santo"],
  ["GO", "Goiás"],
  ["MA", "Maranhão"],
  ["MT", "Mato Grosso"],
  ["MS", "Mato Grosso do Sul"],
  ["MG", "Minas Gerais"],
  ["PA", "Pará"],
  ["PB", "Paraíba"],
  ["PR", "Paraná"],
  ["PE", "Pernambuco"],
  ["PI", "Piauí"],
  ["RJ", "Rio de Janeiro"],
  ["RN", "Rio Grande do Norte"],
  ["RS", "Rio Grande do Sul"],
  ["RO", "Rondônia"],
  ["RR", "Roraima"],
  ["SC", "Santa Catarina"],
  ["SP", "São Paulo"],
  ["SE", "Sergipe"],
  ["TO", "Tocantins"],
] as const;

const copy = {
  pt: {
    back: "Continuar selecionando",
    eyebrow: "Solicitação técnica",
    title: "Lista de cotação",
    count: "itens selecionados",
    empty: "Sua lista ainda está vazia.",
    emptyBody: "Selecione uma configuração em qualquer catálogo técnico para iniciar.",
    browse: "Explorar produtos",
    remove: "Remover item",
    list: "Itens",
    compose: "Solicitação",
    from: "De",
    fromHint: "Preenchido nos dados de contato",
    to: "Para",
    toHint: "Destino fixo",
    cc: "Cc",
    ccHint: "Opcional · pode ser outro domínio",
    subject: "Assunto",
    subjectValue: "Solicitação de orçamento",
    name: "Nome",
    company: "Empresa",
    email: "E-mail corporativo",
    emailHint: "nome@empresa.com",
    phone: "Telefone",
    phoneHint: "(11) 4522-2237",
    state: "Estado de entrega",
    statePlaceholder: "Selecione a UF",
    date: "Prazo desejado",
    application: "Aplicação",
    applicationOptions: ["Instrumentação", "Processo", "Manutenção", "Projeto OEM", "Outra aplicação"],
    fluid: "Fluido",
    fluidOptions: ["Ar / gás", "Água", "Óleo", "Vapor", "Químico", "A confirmar"],
    pressure: "Pressão de operação",
    conditions: "Condições relevantes",
    noteOptions: ["Ambiente externo", "Vibração", "Alta temperatura", "Certificado de material", "Entrega parcial aceita"],
    observations: "Observações para a equipe comercial",
    observationsHint: "Inclua requisitos, referências internas, condições de entrega ou qualquer informação importante para a proposta.",
    intro: "Olá, equipe Skid Power. Gostaria de receber uma proposta para os itens selecionados.",
    technical: "Contexto técnico",
    technicalHint: "Aplicação, fluido, pressão e condições especiais",
    delivery: "Entrega",
    send: "Enviar solicitação",
    sending: "Enviando...",
    sent: "Solicitação enviada",
    sendHint: "Envia diretamente para vendas@skidpower.com e inclui você na mesma conversa.",
    sentCopy: "Uma cópia foi enviada para",
    sentThread: "A equipe de Vendas responderá nesta mesma conversa.",
    sendError: "Não foi possível enviar agora. Seu rascunho foi preservado.",
    tryAgain: "Tentar novamente",
    emailFallback: "Abrir no meu e-mail",
    referenceLabel: "Referência",
    copyAction: "Copiar orçamento",
    download: "Baixar PDF",
    downloadHint: "Sem aplicativo de e-mail? Baixe o PDF e envie manualmente para",
    required: "Revise os campos destacados e adicione ao menos um item.",
    emailError: "Informe um e-mail válido com @.",
    ccError: "Informe um Cc válido ou deixe o campo vazio.",
    phoneError: "Informe um telefone fixo ou celular com DDD.",
    copied: "Orçamento copiado para a área de transferência.",
    downloaded: "PDF da solicitação baixado.",
    copyError: "Não foi possível copiar a solicitação neste navegador.",
    unit: "un.",
    material: "material",
    configuration: "Configuração",
    specification: "Especificação",
    quantityLabel: "Quantidade",
    requester: "Solicitante",
    deliveryData: "Entrega e contato",
    requestId: "Referência",
    issuedOn: "Emitido em",
    itemsTitle: "Itens solicitados",
    metric: "métrico",
    imperial: "polegada",
    editable: "Editável",
    limit: "Até 50 itens distintos",
  },
  en: {
    back: "Continue selecting",
    eyebrow: "Technical request",
    title: "Quote list",
    count: "selected items",
    empty: "Your list is still empty.",
    emptyBody: "Select a configuration from any technical catalog to begin.",
    browse: "Explore products",
    remove: "Remove item",
    list: "Items",
    compose: "Request",
    from: "From",
    fromHint: "Completed in contact details",
    to: "To",
    toHint: "Fixed recipient",
    cc: "Cc",
    ccHint: "Optional · another domain is allowed",
    subject: "Subject",
    subjectValue: "Request for quotation",
    name: "Name",
    company: "Company",
    email: "Business email",
    emailHint: "name@company.com",
    phone: "Phone",
    phoneHint: "(11) 4522-2237",
    state: "Delivery state",
    statePlaceholder: "Select a state",
    date: "Desired date",
    application: "Application",
    applicationOptions: ["Instrumentation", "Process", "Maintenance", "OEM project", "Other application"],
    fluid: "Fluid",
    fluidOptions: ["Air / gas", "Water", "Oil", "Steam", "Chemical", "To be confirmed"],
    pressure: "Operating pressure",
    conditions: "Relevant conditions",
    noteOptions: ["Outdoor environment", "Vibration", "High temperature", "Material certificate", "Partial delivery accepted"],
    observations: "Notes for the sales team",
    observationsHint: "Include requirements, internal references, delivery conditions or any information relevant to the proposal.",
    intro: "Hello Skid Power team. I would like to receive a proposal for the selected items.",
    technical: "Technical context",
    technicalHint: "Application, fluid, pressure and special conditions",
    delivery: "Delivery",
    send: "Send request",
    sending: "Sending...",
    sent: "Request sent",
    sendHint: "Sends directly to vendas@skidpower.com and includes you in the same conversation.",
    sentCopy: "A copy was sent to",
    sentThread: "The Sales team will reply in this same conversation.",
    sendError: "The request could not be sent now. Your draft was preserved.",
    tryAgain: "Try again",
    emailFallback: "Open in my email",
    referenceLabel: "Reference",
    copyAction: "Copy quote",
    download: "Download PDF",
    downloadHint: "No email application? Download the PDF and send it manually to",
    required: "Review the highlighted fields and add at least one item.",
    emailError: "Enter a valid email containing @.",
    ccError: "Enter a valid Cc address or leave it blank.",
    phoneError: "Enter a landline or mobile number with area code.",
    copied: "Quote copied to the clipboard.",
    downloaded: "Request PDF downloaded.",
    copyError: "This browser could not copy the request.",
    unit: "pcs",
    material: "material",
    configuration: "Configuration",
    specification: "Specification",
    quantityLabel: "Quantity",
    requester: "Requester",
    deliveryData: "Delivery and contact",
    requestId: "Reference",
    issuedOn: "Issued on",
    itemsTitle: "Requested items",
    metric: "metric",
    imperial: "imperial",
    editable: "Editable",
    limit: "Up to 50 distinct items",
  },
  es: {
    back: "Seguir seleccionando",
    eyebrow: "Solicitud técnica",
    title: "Lista de cotización",
    count: "elementos seleccionados",
    empty: "Su lista todavía está vacía.",
    emptyBody: "Seleccione una configuración en cualquier catálogo técnico para comenzar.",
    browse: "Explorar productos",
    remove: "Eliminar elemento",
    list: "Elementos",
    compose: "Solicitud",
    from: "De",
    fromHint: "Completado en los datos de contacto",
    to: "Para",
    toHint: "Destino fijo",
    cc: "Cc",
    ccHint: "Opcional · puede ser de otro dominio",
    subject: "Asunto",
    subjectValue: "Solicitud de cotización",
    name: "Nombre",
    company: "Empresa",
    email: "Correo corporativo",
    emailHint: "nombre@empresa.com",
    phone: "Teléfono",
    phoneHint: "(11) 4522-2237",
    state: "Estado de entrega",
    statePlaceholder: "Seleccione el estado",
    date: "Plazo deseado",
    application: "Aplicación",
    applicationOptions: ["Instrumentación", "Proceso", "Mantenimiento", "Proyecto OEM", "Otra aplicación"],
    fluid: "Fluido",
    fluidOptions: ["Aire / gas", "Agua", "Aceite", "Vapor", "Químico", "A confirmar"],
    pressure: "Presión de operación",
    conditions: "Condiciones relevantes",
    noteOptions: ["Ambiente exterior", "Vibración", "Alta temperatura", "Certificado de material", "Entrega parcial aceptada"],
    observations: "Observaciones para el equipo comercial",
    observationsHint: "Incluya requisitos, referencias internas, condiciones de entrega o información importante para la propuesta.",
    intro: "Hola, equipo Skid Power. Me gustaría recibir una propuesta para los elementos seleccionados.",
    technical: "Contexto técnico",
    technicalHint: "Aplicación, fluido, presión y condiciones especiales",
    delivery: "Entrega",
    send: "Enviar solicitud",
    sending: "Enviando...",
    sent: "Solicitud enviada",
    sendHint: "Envía directamente a vendas@skidpower.com y le incluye en la misma conversación.",
    sentCopy: "Se envió una copia a",
    sentThread: "El equipo de Ventas responderá en esta misma conversación.",
    sendError: "No fue posible enviar ahora. Su borrador fue preservado.",
    tryAgain: "Intentar de nuevo",
    emailFallback: "Abrir en mi correo",
    referenceLabel: "Referencia",
    copyAction: "Copiar cotización",
    download: "Descargar PDF",
    downloadHint: "¿Sin aplicación de correo? Descargue el PDF y envíelo manualmente a",
    required: "Revise los campos destacados y agregue al menos un elemento.",
    emailError: "Ingrese un correo válido con @.",
    ccError: "Ingrese un Cc válido o deje el campo vacío.",
    phoneError: "Ingrese un teléfono fijo o móvil con código de área.",
    copied: "Cotización copiada al portapapeles.",
    downloaded: "PDF de la solicitud descargado.",
    copyError: "Este navegador no pudo copiar la solicitud.",
    unit: "un.",
    material: "material",
    configuration: "Configuración",
    specification: "Especificación",
    quantityLabel: "Cantidad",
    requester: "Solicitante",
    deliveryData: "Entrega y contacto",
    requestId: "Referencia",
    issuedOn: "Emitido el",
    itemsTitle: "Elementos solicitados",
    metric: "métrico",
    imperial: "pulgada",
    editable: "Editable",
    limit: "Hasta 50 elementos distintos",
  },
} as const;

type Status =
  | "idle"
  | "validation-error"
  | "sending"
  | "sent"
  | "send-error"
  | "copied"
  | "downloaded";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (!digits) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function numericPressure(value: string) {
  const sanitized = value.replace(/[^\d.,]/g, "");
  const separatorIndex = sanitized.search(/[.,]/);
  if (separatorIndex < 0) return sanitized.slice(0, 8);
  const integer = sanitized.slice(0, separatorIndex).replace(/[.,]/g, "");
  const decimal = sanitized.slice(separatorIndex + 1).replace(/[.,]/g, "");
  return `${integer}${sanitized[separatorIndex]}${decimal.slice(0, 3)}`.slice(0, 12);
}

async function rasterizePdfAsset(
  src: string,
  width: number,
  height: number,
  {
    background,
    padding = 0,
    format = "png",
  }: {
    background?: string;
    padding?: number;
    format?: "png" | "jpeg";
  } = {},
) {
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const element = new window.Image();
    const timeout = window.setTimeout(
      () => reject(new Error(`PDF asset timed out: ${src}`)),
      6000,
    );
    element.onload = () => {
      window.clearTimeout(timeout);
      resolve(element);
    };
    element.onerror = (event) => {
      window.clearTimeout(timeout);
      reject(event);
    };
    element.src = src;
  }).catch(() => null);

  if (!image) return null;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;

  if (background) {
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);
  }

  const availableWidth = Math.max(1, width - padding * 2);
  const availableHeight = Math.max(1, height - padding * 2);
  const scale = Math.min(
    availableWidth / image.naturalWidth,
    availableHeight / image.naturalHeight,
  );
  const renderedWidth = image.naturalWidth * scale;
  const renderedHeight = image.naturalHeight * scale;
  context.drawImage(
    image,
    (width - renderedWidth) / 2,
    (height - renderedHeight) / 2,
    renderedWidth,
    renderedHeight,
  );

  return canvas.toDataURL(
    format === "jpeg" ? "image/jpeg" : "image/png",
    format === "jpeg" ? 0.9 : undefined,
  );
}

export default function QuoteComposer() {
  const { locale } = useLocale();
  const c = copy[locale];
  const { items, itemCount, updateQuantity, removeItem } = useQuote();
  const [draft, setDraft] = useState<QuoteDraft>(() => ({
    ...EMPTY_QUOTE_DRAFT,
    startedAt: Date.now(),
  }));
  const [returnHref, setReturnHref] = useState("/#products");
  const [mobilePanel, setMobilePanel] = useState<"items" | "compose">("items");
  const [status, setStatus] = useState<Status>("idle");
  const [sentReference, setSentReference] = useState("");
  const [showErrors, setShowErrors] = useState(false);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(DRAFT_KEY);
      if (stored) {
        setDraft({
          ...EMPTY_QUOTE_DRAFT,
          ...JSON.parse(stored),
          observations: JSON.parse(stored).observations ?? "",
        });
      }
      const storedReturn = window.sessionStorage.getItem(QUOTE_RETURN_KEY);
      if (storedReturn && !storedReturn.startsWith("/quote")) {
        setReturnHref(storedReturn);
      } else if (document.referrer) {
        const referrer = new URL(document.referrer);
        if (referrer.origin === window.location.origin && referrer.pathname !== "/quote") {
          setReturnHref(`${referrer.pathname}${referrer.search}${referrer.hash}`);
        }
      }
    } catch {
      window.sessionStorage.removeItem(DRAFT_KEY);
    }
  }, []);

  useEffect(() => {
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [draft]);

  const resolvedItems = useMemo(
    () =>
      items.flatMap((item) => {
        const resolved = getQuoteVariantById(item.variantId);
        return resolved ? [{ ...item, resolved }] : [];
      }),
    [items],
  );

  const subject = `${c.subjectValue}${draft.company.trim() ? ` · ${draft.company.trim()}` : ""}`;
  const phoneDigits = draft.phone.replace(/\D/g, "");
  const emailValid = emailPattern.test(draft.email);
  const ccValid = !draft.ccEmail || emailPattern.test(draft.ccEmail);
  const phoneValid = phoneDigits.length === 10 || phoneDigits.length === 11;
  const essentialReady = Boolean(
    itemCount > 0 &&
      draft.name.trim() &&
      draft.company.trim() &&
      emailValid &&
      ccValid &&
      phoneValid &&
      draft.cityState &&
      draft.desiredDate,
  );

  const resetDeliveryStatus = () => {
    if (status === "sending") return;
    setStatus("idle");
    setSentReference("");
  };

  const setField = <K extends keyof QuoteDraft>(field: K, value: QuoteDraft[K]) => {
    setDraft((current) => ({ ...current, [field]: value }));
    if (status !== "idle") resetDeliveryStatus();
  };

  const buildText = () => {
    const lines = resolvedItems.map((item, index) => {
      const productName = getQuoteProductName(item.resolved, locale);
      const configuration = formatQuoteVariant(
        item.resolved,
        item.threadStandard,
        locale,
      );
      const quantity = formatQuoteQuantity(item.resolved, item.quantity, locale);
      const details = getQuoteVariantDetails(item.resolved, locale);
      const materialLine =
        item.resolved.kind === "service"
          ? ""
          : `\n   ${c.material}: ${getFittingMaterialLabel(item.material, locale)}`;
      return [
        `${index + 1}. ${item.productCode} · ${productName}`,
        `   ${c.configuration}: ${configuration}`,
        `   ${c.quantityLabel}: ${quantity}${materialLine}`,
        `   ${c.specification}: ${details}`,
      ].join("\n");
    });

    return [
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
      draft.application ? `${c.application}: ${draft.application}` : "",
      draft.fluid ? `${c.fluid}: ${draft.fluid}` : "",
      draft.pressure
        ? `${c.pressure}: ${draft.pressure} ${draft.pressureUnit}`
        : "",
      draft.notes.length ? `${c.conditions}: ${draft.notes.join(", ")}` : "",
      draft.observations.trim()
        ? `${c.observations}: ${draft.observations.trim()}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const ensureReady = () => {
    setShowErrors(true);
    if (!essentialReady) {
      setStatus("validation-error");
      return false;
    }
    return true;
  };

  const sendQuote = async () => {
    if (!ensureReady() || status === "sending") return;
    setStatus("sending");
    setSentReference("");

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          locale,
          items,
          draft,
        }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        reference?: string;
      };
      if (!response.ok || !result.ok || !result.reference) {
        throw new Error("quote_send_failed");
      }
      setSentReference(result.reference);
      setStatus("sent");
    } catch {
      setStatus("send-error");
    }
  };

  const openEmailApplication = async () => {
    if (!ensureReady()) return;
    const fullText = buildText();
    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      // The editable mailto body remains available if clipboard access is denied.
    }

    const body =
      fullText.length <= 4200
        ? fullText
        : `${c.intro}\n\n${resolvedItems.length} ${c.count}.\n\n${fullText.slice(0, 3200)}\n\n${c.downloadHint} ${TO_EMAIL}`;
    const cc = draft.ccEmail ? `&cc=${encodeURIComponent(draft.ccEmail)}` : "";
    window.location.href = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(subject)}${cc}&body=${encodeURIComponent(body)}`;
  };

  const copyQuote = async () => {
    if (!ensureReady()) return;
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${buildText()}`);
      setStatus("copied");
    } catch {
      setStatus("send-error");
    }
  };

  const downloadPdf = async () => {
    if (!ensureReady()) return;
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
    const gold = [218, 171, 45] as const;
    const goldDark = [142, 98, 8] as const;
    const ink = [17, 18, 20] as const;
    const graphite = [38, 40, 43] as const;
    const soft = [99, 102, 108] as const;
    const line = [220, 221, 223] as const;
    const paper = [249, 249, 247] as const;
    const localeTag = locale === "en" ? "en-US" : locale === "es" ? "es-ES" : "pt-BR";
    const now = new Date();
    const reference = `SP-RFQ-${now
      .toISOString()
      .slice(0, 10)
      .replaceAll("-", "")}-${String(now.getHours()).padStart(2, "0")}${String(
      now.getMinutes(),
    ).padStart(2, "0")}`;
    const issuedDate = new Intl.DateTimeFormat(localeTag, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(now);
    const desiredDate = draft.desiredDate
      ? new Intl.DateTimeFormat(localeTag, {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }).format(new Date(`${draft.desiredDate}T12:00:00`))
      : "—";

    const productSources = resolvedItems.map((item) =>
      getQuoteVariantImage(item.resolved),
    );
    const uniqueProductSources = [...new Set(productSources)];
    const [logoData, watermarkData, ...uniqueProductImages] = await Promise.all([
      rasterizePdfAsset("/assets/logo_branco.png", 700, 280),
      rasterizePdfAsset("/marcadagua.png", 500, 320),
      ...uniqueProductSources.map((src) =>
        rasterizePdfAsset(src, 420, 420, {
          background: "#0b0c0d",
          padding: 26,
          format: "jpeg",
        }),
      ),
    ]);
    const imageBySource = new Map(
      uniqueProductSources.map((src, index) => [
        src,
        uniqueProductImages[index],
      ]),
    );
    const imageByLineId = new Map(
      resolvedItems.map((item, index) => [
        item.lineId,
        imageBySource.get(productSources[index]) ?? null,
      ]),
    );

    doc.setProperties({
      title: `${c.subjectValue} · ${draft.company}`,
      subject: reference,
      author: "Skid Power",
      creator: "Skid Power Website",
      keywords: "Skid Power, RFQ, cotação, instrumentação",
    });

    let page = 1;
    let y = 43;

    const drawPageChrome = () => {
      doc.setFillColor(...ink);
      doc.rect(0, 0, 210, 33, "F");
      doc.setFillColor(...gold);
      doc.rect(0, 0, 2.4, 33, "F");
      if (logoData) {
        doc.addImage(logoData, "PNG", 14, 6.3, 39, 16.5);
      } else {
        doc.setTextColor(255, 255, 255);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);
        doc.text("SKID POWER", 14, 17);
      }

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.text(c.subjectValue.toLocaleUpperCase(localeTag), 196, 10, {
        align: "right",
      });
      doc.setTextColor(...gold);
      doc.setFont("courier", "bold");
      doc.setFontSize(7.5);
      doc.text(reference, 196, 16, { align: "right" });
      doc.setTextColor(185, 187, 191);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.5);
      doc.text(`${c.issuedOn}: ${issuedDate}`, 196, 22, { align: "right" });
    };

    const drawPageFooter = () => {
      if (watermarkData) {
        doc.addImage(watermarkData, "PNG", 166, 260, 25, 16);
      }
      doc.setDrawColor(...line);
      doc.setLineWidth(0.2);
      doc.line(14, 281.5, 196, 281.5);
      doc.setTextColor(...soft);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.text("www.skidpower.com", 14, 288);
      doc.text(`${TO_EMAIL}  ·  +55 (11) 4522-2237`, 105, 288, {
        align: "center",
      });
      doc.setFont("courier", "bold");
      doc.setTextColor(...goldDark);
      doc.text(String(page).padStart(2, "0"), 196, 288, { align: "right" });
    };

    const nextPage = () => {
      drawPageFooter();
      doc.addPage("a4", "portrait");
      page = doc.getNumberOfPages();
      doc.setPage(page);
      y = 43;
      drawPageChrome();
    };

    const ensureSpace = (height: number) => {
      if (y + height > 276) nextPage();
    };

    const drawCard = (
      x: number,
      top: number,
      width: number,
      height: number,
      title: string,
      rows: Array<[string, string]>,
    ) => {
      doc.setFillColor(...paper);
      doc.setDrawColor(...line);
      doc.roundedRect(x, top, width, height, 1.5, 1.5, "FD");
      doc.setFillColor(...gold);
      doc.rect(x, top, 1.5, height, "F");
      doc.setTextColor(...goldDark);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.5);
      doc.text(title.toLocaleUpperCase(localeTag), x + 5, top + 6);

      let rowY = top + 12;
      for (const [label, value] of rows) {
        if (!value) continue;
        doc.setTextColor(...soft);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.2);
        doc.text(`${label}:`, x + 5, rowY);
        doc.setTextColor(...ink);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        const valueLines = doc.splitTextToSize(value, width - 30) as string[];
        doc.text(valueLines.slice(0, 1), x + 28, rowY);
        rowY += 5.2;
      }
    };

    const drawItemsHeader = () => {
      doc.setFillColor(...graphite);
      doc.roundedRect(14, y, 182, 9, 1.2, 1.2, "F");
      doc.setFillColor(...gold);
      doc.rect(14, y, 2, 9, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.text(c.itemsTitle.toLocaleUpperCase(localeTag), 20, y + 5.8);
      doc.setTextColor(...gold);
      doc.setFont("courier", "bold");
      doc.text(String(resolvedItems.length).padStart(2, "0"), 191, y + 5.8, {
        align: "right",
      });
      y += 12;
    };

    drawPageChrome();
    doc.setTextColor(...goldDark);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.text(c.eyebrow.toLocaleUpperCase(localeTag), 14, y);
    y += 7;
    doc.setTextColor(...ink);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text(c.subjectValue, 14, y);
    y += 7;
    doc.setTextColor(...gold);
    doc.setFontSize(9);
    doc.text(draft.company.toLocaleUpperCase(localeTag), 14, y);
    doc.setTextColor(...soft);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text(`${c.requestId}: ${reference}`, 196, y, { align: "right" });
    y += 7;
    doc.setTextColor(...soft);
    doc.setFontSize(8);
    const introLines = doc.splitTextToSize(c.intro, 176) as string[];
    doc.text(introLines, 14, y);
    y += introLines.length * 4 + 5;

    drawCard(14, y, 88, 34, c.requester, [
      [c.name, draft.name],
      [c.company, draft.company],
      [c.email, draft.email],
      [c.cc, draft.ccEmail],
    ]);
    drawCard(108, y, 88, 34, c.deliveryData, [
      [c.phone, draft.phone],
      [c.state, draft.cityState],
      [c.date, desiredDate],
      [c.to, TO_EMAIL],
    ]);
    y += 40;

    drawItemsHeader();

    resolvedItems.forEach((item, index) => {
      const productName = getQuoteProductName(item.resolved, locale);
      const productTitle = `${item.productCode} · ${productName}`;
      const titleLines = (
        doc.splitTextToSize(productTitle, 111) as string[]
      ).slice(0, 2);
      const configurationLines = (
        doc.splitTextToSize(
          `${c.configuration}: ${formatQuoteVariant(
            item.resolved,
            item.threadStandard,
            locale,
          )}`,
          111,
        ) as string[]
      ).slice(0, 2);
      const details = getQuoteVariantDetails(item.resolved, locale);
      const material =
        item.resolved.kind === "service"
          ? ""
          : `${getFittingMaterialLabel(item.material, locale)} · `;
      const detailLines = (
        doc.splitTextToSize(`${material}${details}`, 111) as string[]
      ).slice(0, 3);
      const rowHeight = Math.max(
        29,
        8 + titleLines.length * 4.2 + configurationLines.length * 3.8 +
          detailLines.length * 3.6,
      );

      if (y + rowHeight > 276) {
        nextPage();
        drawItemsHeader();
      }

      if (index % 2 === 0) {
        doc.setFillColor(...paper);
        doc.roundedRect(14, y, 182, rowHeight - 1, 1.2, 1.2, "F");
      }

      const productImage = imageByLineId.get(item.lineId);
      if (productImage) {
        doc.addImage(productImage, "JPEG", 17, y + 3, 23, 23);
      } else {
        doc.setFillColor(...ink);
        doc.roundedRect(17, y + 3, 23, 23, 1, 1, "F");
        doc.setTextColor(...gold);
        doc.setFont("courier", "bold");
        doc.setFontSize(7);
        doc.text(item.productCode, 28.5, y + 15.5, { align: "center" });
      }

      let textY = y + 7;
      doc.setTextColor(...ink);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.8);
      doc.text(titleLines, 44, textY);
      textY += titleLines.length * 4.2 + 1;

      doc.setTextColor(...goldDark);
      doc.setFont("courier", "bold");
      doc.setFontSize(7);
      doc.text(configurationLines, 44, textY);
      textY += configurationLines.length * 3.8 + 1;

      doc.setTextColor(...soft);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.8);
      doc.text(detailLines, 44, textY);

      doc.setDrawColor(...line);
      doc.roundedRect(165, y + 4, 27, 20, 1.2, 1.2, "S");
      doc.setTextColor(...soft);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.5);
      doc.text(c.quantityLabel.toLocaleUpperCase(localeTag), 178.5, y + 9, {
        align: "center",
      });
      doc.setTextColor(...ink);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      const quantityLines = (
        doc.splitTextToSize(
          formatQuoteQuantity(item.resolved, item.quantity, locale),
          23,
        ) as string[]
      ).slice(0, 2);
      doc.text(quantityLines, 178.5, y + 15, { align: "center" });

      y += rowHeight;
    });

    const technicalRows: Array<[string, string]> = [
      [c.application, draft.application],
      [c.fluid, draft.fluid],
      [
        c.pressure,
        draft.pressure ? `${draft.pressure} ${draft.pressureUnit}` : "",
      ],
      [c.conditions, draft.notes.join(", ")],
    ].filter((row) => Boolean(row[1])) as Array<[string, string]>;

    if (technicalRows.length) {
      ensureSpace(28);
      y += 4;
      doc.setTextColor(...goldDark);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.text(c.technical.toLocaleUpperCase(localeTag), 14, y);
      y += 4;

      const cellWidth = 88;
      technicalRows.forEach(([label, value], index) => {
        const column = index % 2;
        const row = Math.floor(index / 2);
        const x = column === 0 ? 14 : 108;
        const top = y + row * 14;
        doc.setFillColor(...paper);
        doc.setDrawColor(...line);
        doc.roundedRect(x, top, cellWidth, 11, 1, 1, "FD");
        doc.setTextColor(...soft);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(5.8);
        doc.text(label.toLocaleUpperCase(localeTag), x + 4, top + 4);
        doc.setTextColor(...ink);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7);
        const valueLines = (doc.splitTextToSize(value, 55) as string[]).slice(0, 1);
        doc.text(valueLines, x + 30, top + 7.3);
      });
      y += Math.ceil(technicalRows.length / 2) * 14;
    }

    if (draft.observations.trim()) {
      const observationLines = doc.splitTextToSize(
        draft.observations.trim(),
        169,
      ) as string[];
      const observationHeight = Math.max(18, 11 + observationLines.length * 3.8);
      ensureSpace(observationHeight + 5);
      y += 3;
      doc.setFillColor(...paper);
      doc.setDrawColor(...gold);
      doc.roundedRect(14, y, 182, observationHeight, 1.5, 1.5, "FD");
      doc.setFillColor(...gold);
      doc.rect(14, y, 2, observationHeight, "F");
      doc.setTextColor(...goldDark);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.5);
      doc.text(c.observations.toLocaleUpperCase(localeTag), 20, y + 6);
      doc.setTextColor(...ink);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.text(observationLines, 20, y + 12);
    }

    drawPageFooter();
    const companySlug =
      draft.company
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "Cliente";
    doc.save(`Skid-Power-Solicitacao-${companySlug}.pdf`);
    setStatus("downloaded");
  };

  return (
    <SiteShell>
      <div className="quote-composer flex h-full min-h-0 flex-col px-5 pb-4 pt-3 sm:px-9 sm:pb-5 sm:pt-4 lg:px-12">
        <div className="flex shrink-0 items-end justify-between gap-5">
          <div>
            <Link
              href={returnHref}
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-faint transition-colors hover:text-gold-deep"
            >
              <ArrowLeft className="h-3 w-3" />
              {c.back}
            </Link>
            <div className="mt-2 flex items-end gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-gold-deep">
                  {c.eyebrow}
                </p>
                <h1 className="mt-1 text-2xl font-bold leading-none text-ink sm:text-3xl">
                  {c.title}
                </h1>
              </div>
              <span className="pb-0.5 font-mono text-[10px] text-ink-faint">
                {itemCount}/50 · {c.count}
              </span>
            </div>
          </div>

          <div className="hidden items-end gap-4 md:flex">
            <div className="text-right">
              <span className="block text-[9px] font-semibold text-ink-faint">
                {c.to}
              </span>
              <a
                href={`mailto:${TO_EMAIL}`}
                className="mt-0.5 block text-sm font-bold text-ink transition-colors hover:text-gold-deep"
              >
                {TO_EMAIL}
              </a>
            </div>
            <div className="flex items-center border-l border-line pl-3">
              <SocialLink href={YOUTUBE_URL} label="YouTube">
                <YoutubeIcon className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={LINKEDIN_URL} label="LinkedIn">
                <LinkedinIcon className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={WHATSAPP_URL} label="WhatsApp">
                <WhatsappIcon className="h-4 w-4" />
              </SocialLink>
            </div>
          </div>
        </div>

        <div className="mt-3 grid h-10 shrink-0 grid-cols-2 border border-line lg:hidden">
          <button
            type="button"
            onClick={() => setMobilePanel("items")}
            className={`text-xs font-semibold ${
              mobilePanel === "items" ? "bg-strong text-white" : "text-ink-soft"
            }`}
          >
            {c.list}
          </button>
          <button
            type="button"
            onClick={() => setMobilePanel("compose")}
            className={`text-xs font-semibold ${
              mobilePanel === "compose" ? "bg-strong text-white" : "text-ink-soft"
            }`}
          >
            {c.compose}
          </button>
        </div>

        <div className="mt-3 grid min-h-0 flex-1 gap-3 lg:grid-cols-[minmax(330px,0.78fr)_minmax(0,1.22fr)]">
          <section
            className={`${
              mobilePanel === "items" ? "flex" : "hidden"
            } min-h-0 flex-col overflow-hidden border border-line bg-surface/45 lg:flex`}
          >
            <div className="flex min-h-12 shrink-0 items-center justify-between border-b border-line px-4">
              <span className="flex items-center gap-2 text-xs font-bold text-ink">
                <FileText className="h-4 w-4 text-gold-deep" />
                {c.list}
              </span>
              <span className="text-[9px] font-semibold text-ink-faint">
                {c.limit}
              </span>
            </div>

            {resolvedItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                <Clipboard className="h-7 w-7 text-ink-faint" strokeWidth={1.5} />
                <h2 className="mt-3 text-base font-bold text-ink">{c.empty}</h2>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-ink-soft">
                  {c.emptyBody}
                </p>
                <Link
                  href="/#products"
                  className="mt-4 inline-flex items-center gap-2 rounded-md bg-strong px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-gold hover:text-black"
                >
                  {c.browse}
                </Link>
              </div>
            ) : (
              <div
                className="soft-scroll min-h-0 flex-1 overflow-y-auto p-2"
                data-wheel-lock
              >
                {resolvedItems.map((item) => (
                  <article
                    key={item.lineId}
                    className="mb-2 grid grid-cols-[68px_minmax(0,1fr)_auto] gap-3 border-b border-line bg-surface-card p-2.5 last:mb-0"
                  >
                    <Link
                      href={getQuoteVariantHref(item.resolved)}
                      className="relative h-[68px] overflow-hidden rounded-sm bg-[#08090a]"
                      aria-label={formatQuoteVariant(
                        item.resolved,
                        item.threadStandard,
                        locale,
                      )}
                    >
                      <Image
                        src={getQuoteVariantImage(item.resolved)}
                        alt=""
                        fill
                        sizes="68px"
                        className="object-contain p-1"
                      />
                    </Link>
                    <div className="min-w-0">
                      <Link
                        href={getQuoteVariantHref(item.resolved)}
                        className="block truncate text-xs font-extrabold text-ink hover:text-gold-deep"
                      >
                        <span className="font-mono">{item.productCode}</span>
                        <span> · </span>
                        {getQuoteProductName(item.resolved, locale)}
                      </Link>
                      <p className="mt-1 truncate font-mono text-[10px] font-semibold text-ink-soft">
                        {formatQuoteVariant(
                          item.resolved,
                          item.threadStandard,
                          locale,
                        )}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[9px] leading-relaxed text-ink-faint">
                        {item.resolved.kind === "service"
                          ? getQuoteVariantDetails(item.resolved, locale)
                          : `${getFittingMaterialLabel(
                              item.material,
                              locale,
                            )} · ${c[getQuoteVariantSystem(item.resolved)]} · ${getQuoteVariantDetails(
                              item.resolved,
                              locale,
                            )}`}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="inline-flex h-8 items-center border border-line bg-surface">
                          <button
                            type="button"
                            onClick={() => {
                              updateQuantity(item.lineId, item.quantity - 1);
                              resetDeliveryStatus();
                            }}
                            className="grid h-full w-8 place-items-center text-ink-faint hover:text-ink"
                            aria-label="Diminuir"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <input
                            value={item.quantity}
                            onChange={(event) => {
                              updateQuantity(
                                item.lineId,
                                Number(event.target.value),
                              );
                              resetDeliveryStatus();
                            }}
                            inputMode="numeric"
                            aria-label="Quantidade"
                            className="h-full w-11 border-x border-line bg-transparent text-center font-mono text-xs font-bold text-ink outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              updateQuantity(item.lineId, item.quantity + 1);
                              resetDeliveryStatus();
                            }}
                            className="grid h-full w-8 place-items-center text-ink-faint hover:text-ink"
                            aria-label="Aumentar"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        {(item.resolved.kind === "tubing" ||
                          item.resolved.kind === "service") && (
                          <span className="text-[9px] font-semibold text-ink-faint">
                            {formatQuoteQuantity(
                              item.resolved,
                              item.quantity,
                              locale,
                            ).replace(/^\d+\s/, "")}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removeItem(item.lineId);
                        resetDeliveryStatus();
                      }}
                      className="grid h-8 w-8 place-items-center rounded-md text-ink-faint transition-colors hover:bg-danger-surface hover:text-danger"
                      aria-label={c.remove}
                      title={c.remove}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section
            className={`${
              mobilePanel === "compose" ? "flex" : "hidden"
            } min-h-0 flex-col overflow-hidden border border-line bg-surface-card lg:flex`}
          >
            <div className="shrink-0 bg-surface/55">
              <MailValueRow
                label={c.from}
                value={draft.email || c.emailHint}
                hint={c.fromHint}
                muted={!draft.email}
                icon={<PencilLine className="h-3.5 w-3.5" />}
              />
              <MailValueRow
                label={c.to}
                value={TO_EMAIL}
                hint={c.toHint}
                icon={<LockKeyhole className="h-3.5 w-3.5" />}
                locked
              />
              <MailInputRow
                label={c.cc}
                value={draft.ccEmail}
                placeholder={c.ccHint}
                onChange={(value) => setField("ccEmail", value)}
                invalid={showErrors && !ccValid}
                badge={c.editable}
              />
              <MailValueRow label={c.subject} value={subject} strong />
            </div>

            <div
              className="soft-scroll min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5"
              data-wheel-lock
            >
              <input
                value={draft.website}
                onChange={(event) => setField("website", event.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="absolute -left-[9999px] h-px w-px"
                aria-hidden
              />

              <div className="mb-4 flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-wash text-gold-deep">
                  <Mail className="h-4 w-4" />
                </span>
                <p className="max-w-2xl pt-1 text-sm leading-relaxed text-ink">
                  {c.intro}
                </p>
              </div>

              <label className="mb-4 block">
                <span className="mb-1.5 flex items-center gap-2 text-[10px] font-bold text-ink">
                  <MessageSquareText className="h-3.5 w-3.5 text-gold-deep" />
                  {c.observations}
                  <span className="ml-auto font-mono text-[9px] font-normal text-ink-faint">
                    {draft.observations.length}/800
                  </span>
                </span>
                <textarea
                  value={draft.observations}
                  onChange={(event) =>
                    setField("observations", event.target.value.slice(0, 800))
                  }
                  placeholder={c.observationsHint}
                  rows={3}
                  className="min-h-[78px] w-full resize-none rounded-md border border-line bg-surface px-3 py-2.5 text-sm leading-relaxed text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-gold"
                />
              </label>

              <div className="grid grid-cols-2 gap-x-3 gap-y-3">
                <ComposeField
                  label={c.name}
                  value={draft.name}
                  onChange={(value) => setField("name", value)}
                  required
                  invalid={showErrors && !draft.name.trim()}
                  icon={<UserRound className="h-3.5 w-3.5" />}
                />
                <ComposeField
                  label={c.company}
                  value={draft.company}
                  onChange={(value) => setField("company", value)}
                  required
                  invalid={showErrors && !draft.company.trim()}
                  icon={<Building2 className="h-3.5 w-3.5" />}
                />
                <ComposeField
                  label={c.email}
                  value={draft.email}
                  onChange={(value) => setField("email", value)}
                  type="email"
                  placeholder={c.emailHint}
                  required
                  invalid={showErrors && !emailValid}
                  error={showErrors && !emailValid ? c.emailError : undefined}
                  icon={<Mail className="h-3.5 w-3.5" />}
                />
                <ComposeField
                  label={c.phone}
                  value={draft.phone}
                  onChange={(value) => setField("phone", formatPhone(value))}
                  type="tel"
                  inputMode="numeric"
                  placeholder={c.phoneHint}
                  required
                  invalid={showErrors && !phoneValid}
                  error={showErrors && !phoneValid ? c.phoneError : undefined}
                  icon={<Phone className="h-3.5 w-3.5" />}
                />
                <SelectField
                  label={c.state}
                  value={draft.cityState}
                  onChange={(value) => setField("cityState", value)}
                  required
                  invalid={showErrors && !draft.cityState}
                  icon={<MapPin className="h-3.5 w-3.5" />}
                >
                  <option value="">{c.statePlaceholder}</option>
                  {BRAZIL_STATES.map(([uf, state]) => (
                    <option key={uf} value={uf}>
                      {uf} · {state}
                    </option>
                  ))}
                </SelectField>
                <ComposeField
                  label={c.date}
                  value={draft.desiredDate}
                  onChange={(value) => setField("desiredDate", value)}
                  type="date"
                  required
                  invalid={showErrors && !draft.desiredDate}
                  icon={<CalendarDays className="h-3.5 w-3.5" />}
                />
              </div>

              <details className="group mt-4 border-y border-line">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-2">
                  <span>
                    <strong className="block text-xs text-ink">{c.technical}</strong>
                    <span className="mt-0.5 block text-[10px] text-ink-faint">
                      {c.technicalHint}
                    </span>
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-open:rotate-180" />
                </summary>
                <div className="grid grid-cols-2 gap-3 pb-4 sm:grid-cols-3">
                  <SelectField
                    label={c.application}
                    value={draft.application}
                    onChange={(value) => setField("application", value)}
                  >
                    <option value="">—</option>
                    {c.applicationOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </SelectField>
                  <SelectField
                    label={c.fluid}
                    value={draft.fluid}
                    onChange={(value) => setField("fluid", value)}
                  >
                    <option value="">—</option>
                    {c.fluidOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </SelectField>
                  <label className="col-span-2 sm:col-span-1">
                    <span className="mb-1 block text-[9px] font-semibold text-ink-faint">
                      {c.pressure}
                    </span>
                    <span className="grid h-10 grid-cols-[1fr_58px] overflow-hidden rounded-md border border-line bg-surface focus-within:border-gold">
                      <input
                        value={draft.pressure}
                        onChange={(event) =>
                          setField("pressure", numericPressure(event.target.value))
                        }
                        inputMode="decimal"
                        className="min-w-0 bg-transparent px-3 text-sm text-ink outline-none"
                      />
                      <select
                        value={draft.pressureUnit}
                        onChange={(event) =>
                          setField(
                            "pressureUnit",
                            event.target.value as "bar" | "psi",
                          )
                        }
                        className="quote-select border-l border-line bg-surface-card px-2 text-xs font-semibold text-ink outline-none"
                      >
                        <option>bar</option>
                        <option>psi</option>
                      </select>
                    </span>
                  </label>
                  <div className="col-span-full">
                    <p className="text-[9px] font-semibold text-ink-faint">
                      {c.conditions}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {c.noteOptions.map((note) => {
                        const checked = draft.notes.includes(note);
                        return (
                          <label
                            key={note}
                            className={`flex cursor-pointer items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-[10px] font-semibold transition-colors ${
                              checked
                                ? "border-gold bg-gold-wash text-ink"
                                : "border-line text-ink-soft hover:border-ink-faint"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setField(
                                  "notes",
                                  checked
                                    ? draft.notes.filter((item) => item !== note)
                                    : [...draft.notes, note],
                                )
                              }
                              className="sr-only"
                            />
                            <span
                              className={`grid h-3.5 w-3.5 place-items-center border ${
                                checked
                                  ? "border-gold bg-gold text-black"
                                  : "border-line bg-surface-card"
                              }`}
                            >
                              {checked && <Check className="h-2.5 w-2.5" />}
                            </span>
                            {note}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </details>
            </div>

            <div className="shrink-0 border-t border-line bg-surface-card px-4 py-3 sm:px-5">
              {status === "sent" && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-3 flex items-start gap-3 rounded-md border border-success/35 bg-success/10 px-3 py-2.5"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-success text-white">
                    <Check className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-ink">{c.sent}</p>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-ink-soft">
                      {c.sentCopy} <strong>{draft.email}</strong>
                      {draft.ccEmail ? (
                        <>
                          {" "}
                          e <strong>{draft.ccEmail}</strong>
                        </>
                      ) : null}
                      . {c.sentThread}
                    </p>
                    {sentReference && (
                      <p className="mt-1 font-mono text-[9px] font-semibold text-success">
                        {c.referenceLabel} · {sentReference}
                      </p>
                    )}
                  </div>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-[220px] flex-1">
                  <p
                    className={`text-[10px] ${
                      status === "validation-error" || status === "send-error"
                        ? "text-danger"
                        : status === "copied" || status === "downloaded"
                          ? "text-success"
                          : "text-ink-faint"
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {status === "validation-error"
                      ? !ccValid
                        ? c.ccError
                        : c.required
                      : status === "send-error"
                        ? c.sendError
                        : status === "sending"
                          ? c.sending
                      : status === "copied"
                        ? c.copied
                        : status === "downloaded"
                          ? c.downloaded
                          : status === "sent"
                            ? c.sentThread
                          : c.sendHint}
                  </p>
                  <p className="mt-1 text-[9px] text-ink-faint">
                    {c.downloadHint}{" "}
                    <a
                      href={`mailto:${TO_EMAIL}`}
                      className="font-bold text-ink hover:text-gold-deep"
                    >
                      {TO_EMAIL}
                    </a>
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2">
                  {status === "send-error" && (
                    <button
                      type="button"
                      onClick={openEmailApplication}
                      className="inline-flex h-10 items-center gap-2 rounded-md border border-line px-3 text-xs font-semibold text-ink transition-colors hover:border-gold"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {c.emailFallback}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={copyQuote}
                    disabled={status === "sending"}
                    className="inline-flex h-10 items-center gap-2 rounded-md border border-line px-3 text-xs font-semibold text-ink transition-colors hover:border-gold"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{c.copyAction}</span>
                  </button>
                  <button
                    type="button"
                    onClick={downloadPdf}
                    disabled={status === "sending"}
                    className="inline-flex h-10 items-center gap-2 rounded-md border border-line px-3 text-xs font-semibold text-ink transition-colors hover:border-gold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {c.download}
                  </button>
                  <button
                    type="button"
                    onClick={sendQuote}
                    disabled={status === "sending" || status === "sent"}
                    className="inline-flex h-10 items-center gap-2 rounded-md bg-strong px-4 text-xs font-bold text-white transition-colors hover:bg-gold hover:text-black disabled:cursor-default disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                    ) : status === "sent" ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Send className="h-3.5 w-3.5" />
                    )}
                    {status === "sending"
                      ? c.sending
                      : status === "sent"
                        ? c.sent
                        : status === "send-error"
                          ? c.tryAgain
                          : c.send}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="grid h-8 w-8 place-items-center rounded-md text-ink transition-colors hover:bg-surface hover:text-gold-deep"
    >
      {children}
    </a>
  );
}

function MailValueRow({
  label,
  value,
  hint,
  muted = false,
  strong = false,
  locked = false,
  icon,
}: {
  label: string;
  value: string;
  hint?: string;
  muted?: boolean;
  strong?: boolean;
  locked?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <div
      className={`grid min-h-10 grid-cols-[62px_minmax(0,1fr)_auto] items-center gap-2 border-b border-line/75 px-4 text-xs sm:grid-cols-[78px_minmax(0,1fr)_auto] sm:px-5 ${
        locked ? "bg-surface/75" : ""
      }`}
    >
      <span className="text-ink-faint">{label}</span>
      <span
        className={`truncate ${muted ? "text-ink-faint" : "text-ink"} ${
          strong || locked ? "font-semibold" : ""
        }`}
      >
        {value}
      </span>
      {(icon || hint) && (
        <span className="hidden items-center gap-1.5 text-[9px] font-semibold text-ink-faint sm:flex">
          {icon}
          {hint}
        </span>
      )}
    </div>
  );
}

function MailInputRow({
  label,
  value,
  placeholder,
  onChange,
  invalid,
  badge,
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  invalid: boolean;
  badge: string;
}) {
  return (
    <label
      className={`grid min-h-10 grid-cols-[62px_minmax(0,1fr)_auto] items-center gap-2 border-b px-4 text-xs sm:grid-cols-[78px_minmax(0,1fr)_auto] sm:px-5 ${
        invalid ? "border-danger bg-danger-surface" : "border-line/75"
      }`}
    >
      <span className="text-ink-faint">{label}</span>
      <input
        type="email"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={invalid}
        className="h-9 min-w-0 bg-transparent text-xs text-ink outline-none placeholder:text-ink-faint"
      />
      <span className="hidden items-center gap-1 text-[9px] font-semibold text-gold-deep sm:flex">
        <PencilLine className="h-3 w-3" />
        {badge}
      </span>
    </label>
  );
}

function ComposeField({
  label,
  value,
  onChange,
  type = "text",
  inputMode,
  placeholder,
  required = false,
  invalid = false,
  error,
  icon,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  inputMode?: "text" | "numeric" | "decimal" | "tel" | "email";
  placeholder?: string;
  required?: boolean;
  invalid?: boolean;
  error?: string;
  icon?: React.ReactNode;
}) {
  return (
    <label className="min-w-0">
      <span className="mb-1 flex items-center gap-1.5 text-[9px] font-semibold text-ink-faint">
        {icon}
        {label}
        {required ? " *" : ""}
      </span>
      <input
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={invalid}
        className={`h-10 w-full rounded-md border bg-surface px-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint ${
          invalid
            ? "border-danger bg-danger-surface"
            : "border-line focus:border-gold"
        }`}
      />
      {error && <span className="mt-1 block text-[9px] text-danger">{error}</span>}
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  required = false,
  invalid = false,
  icon,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  invalid?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="min-w-0">
      <span className="mb-1 flex items-center gap-1.5 text-[9px] font-semibold text-ink-faint">
        {icon}
        {label}
        {required ? " *" : ""}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={invalid}
        className={`quote-select h-10 w-full rounded-md border bg-surface px-3 text-xs text-ink outline-none transition-colors ${
          invalid
            ? "border-danger bg-danger-surface"
            : "border-line focus:border-gold"
        }`}
      >
        {children}
      </select>
    </label>
  );
}
