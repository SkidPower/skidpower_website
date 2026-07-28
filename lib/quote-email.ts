import type { Locale } from "@/lib/i18n";
import type { FittingMaterial } from "@/lib/fittings-materials";
import { getFittingMaterialLabel } from "@/lib/fittings-materials";
import {
  formatQuoteQuantity,
  formatQuoteVariant,
  getQuoteProductName,
  getQuoteVariantDetails,
  getQuoteVariantImage,
  getQuoteVariantSystem,
  type ResolvedQuoteVariant,
} from "@/lib/quote-catalog";
import type { QuoteDraft } from "@/lib/quote-types";

export interface QuoteEmailItem {
  productCode: string;
  resolved: ResolvedQuoteVariant;
  threadStandard?: "NPT" | "BSP" | "BSPT";
  material: FittingMaterial;
  quantity: number;
}

interface QuoteEmailInput {
  locale: Locale;
  reference: string;
  items: QuoteEmailItem[];
  draft: QuoteDraft;
  siteUrl: string;
}

const emailCopy = {
  pt: {
    subject: "Solicitação de orçamento",
    eyebrow: "SOLICITAÇÃO TÉCNICA",
    title: "Solicitação de orçamento",
    intro:
      "Uma nova solicitação foi preparada no catálogo técnico da Skid Power. O solicitante recebeu esta mesma mensagem em cópia.",
    items: "Itens solicitados",
    item: "item",
    pluralItems: "itens",
    configuration: "Configuração",
    specification: "Especificação",
    material: "Material",
    system: "Sistema",
    thread: "Rosca",
    quantity: "Quantidade",
    requester: "Solicitante",
    company: "Empresa",
    email: "E-mail",
    phone: "Telefone",
    delivery: "Estado de entrega",
    desiredDate: "Prazo desejado",
    technical: "Contexto técnico",
    application: "Aplicação",
    fluid: "Fluido",
    pressure: "Pressão de operação",
    conditions: "Condições relevantes",
    observations: "Observações",
    notInformed: "Não informado",
    none: "Nenhuma",
    service: "Serviço sob consulta",
    project: "Projeto",
    replyHint:
      "Responda a esta mensagem para continuar a conversa com o solicitante na mesma thread.",
    website: "www.skidpower.com",
  },
  en: {
    subject: "Request for quotation",
    eyebrow: "TECHNICAL REQUEST",
    title: "Request for quotation",
    intro:
      "A new request was prepared in the Skid Power technical catalog. The requester received this same message as a copy.",
    items: "Requested items",
    item: "item",
    pluralItems: "items",
    configuration: "Configuration",
    specification: "Specification",
    material: "Material",
    system: "System",
    thread: "Thread",
    quantity: "Quantity",
    requester: "Requester",
    company: "Company",
    email: "Email",
    phone: "Phone",
    delivery: "Delivery state",
    desiredDate: "Desired date",
    technical: "Technical context",
    application: "Application",
    fluid: "Fluid",
    pressure: "Operating pressure",
    conditions: "Relevant conditions",
    observations: "Notes",
    notInformed: "Not informed",
    none: "None",
    service: "Service by request",
    project: "Project",
    replyHint:
      "Reply to this message to continue the conversation with the requester in the same thread.",
    website: "www.skidpower.com",
  },
  es: {
    subject: "Solicitud de cotización",
    eyebrow: "SOLICITUD TÉCNICA",
    title: "Solicitud de cotización",
    intro:
      "Se preparó una nueva solicitud en el catálogo técnico de Skid Power. El solicitante recibió este mismo mensaje en copia.",
    items: "Elementos solicitados",
    item: "elemento",
    pluralItems: "elementos",
    configuration: "Configuración",
    specification: "Especificación",
    material: "Material",
    system: "Sistema",
    thread: "Rosca",
    quantity: "Cantidad",
    requester: "Solicitante",
    company: "Empresa",
    email: "Correo",
    phone: "Teléfono",
    delivery: "Estado de entrega",
    desiredDate: "Plazo deseado",
    technical: "Contexto técnico",
    application: "Aplicación",
    fluid: "Fluido",
    pressure: "Presión de operación",
    conditions: "Condiciones relevantes",
    observations: "Observaciones",
    notInformed: "No informado",
    none: "Ninguna",
    service: "Servicio bajo consulta",
    project: "Proyecto",
    replyHint:
      "Responda a este mensaje para continuar la conversación con el solicitante en el mismo hilo.",
    website: "www.skidpower.com",
  },
} as const;

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>'"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      })[character]!,
  );

const valueOrFallback = (value: string, fallback: string) =>
  value.trim() || fallback;

function assetUrl(siteUrl: string, path: string) {
  try {
    return new URL(path, siteUrl).toString();
  } catch {
    return `https://www.skidpower.com${path}`;
  }
}

function detailRow(label: string, value: string) {
  return `
    <tr>
      <td style="padding:7px 0;color:#777a80;font-size:11px;letter-spacing:.04em;text-transform:uppercase;vertical-align:top;width:42%">${escapeHtml(label)}</td>
      <td style="padding:7px 0;color:#17181a;font-size:13px;font-weight:700;vertical-align:top">${escapeHtml(value)}</td>
    </tr>`;
}

export function buildQuoteEmail({
  locale,
  reference,
  items,
  draft,
  siteUrl,
}: QuoteEmailInput) {
  const c = emailCopy[locale];
  const subject = `[${reference}] ${c.subject} · ${draft.company}`;
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const countLabel = `${itemCount} ${itemCount === 1 ? c.item : c.pluralItems}`;

  const itemText = items.map((item, index) => {
    const productName = getQuoteProductName(item.resolved, locale);
    const configuration = formatQuoteVariant(
      item.resolved,
      item.threadStandard,
      locale,
    );
    const details = getQuoteVariantDetails(item.resolved, locale);
    const quantity = formatQuoteQuantity(item.resolved, item.quantity, locale);
    const material =
      item.resolved.kind === "service"
        ? c.service
        : getFittingMaterialLabel(item.material, locale);
    const system =
      item.resolved.kind === "service"
        ? c.project
        : getQuoteVariantSystem(item.resolved);

    return [
      `${index + 1}. ${item.productCode} · ${productName}`,
      `   ${c.configuration}: ${configuration}`,
      `   ${c.specification}: ${details}`,
      `   ${c.material}: ${material}`,
      `   ${c.system}: ${system}`,
      `   ${c.thread}: ${item.threadStandard ?? "—"}`,
      `   ${c.quantity}: ${quantity}`,
    ].join("\n");
  });

  const text = [
    `SKID POWER · ${reference}`,
    c.title,
    "",
    c.intro,
    "",
    `${c.items} · ${countLabel}`,
    ...itemText,
    "",
    c.requester,
    `${draft.name} · ${draft.company}`,
    `${draft.email} · ${draft.phone}`,
    `${c.delivery}: ${draft.cityState}`,
    `${c.desiredDate}: ${draft.desiredDate}`,
    "",
    c.technical,
    `${c.application}: ${valueOrFallback(draft.application, c.notInformed)}`,
    `${c.fluid}: ${valueOrFallback(draft.fluid, c.notInformed)}`,
    `${c.pressure}: ${
      draft.pressure
        ? `${draft.pressure} ${draft.pressureUnit}`
        : c.notInformed
    }`,
    `${c.conditions}: ${draft.notes.length ? draft.notes.join(", ") : c.none}`,
    `${c.observations}: ${valueOrFallback(draft.observations, c.none)}`,
    "",
    c.replyHint,
    "vendas@skidpower.com · +55 (11) 4522-2237 · www.skidpower.com",
  ].join("\n");

  const itemRows = items
    .map((item) => {
      const productName = getQuoteProductName(item.resolved, locale);
      const configuration = formatQuoteVariant(
        item.resolved,
        item.threadStandard,
        locale,
      );
      const details = getQuoteVariantDetails(item.resolved, locale);
      const quantity = formatQuoteQuantity(item.resolved, item.quantity, locale);
      const material =
        item.resolved.kind === "service"
          ? c.service
          : getFittingMaterialLabel(item.material, locale);
      const image = assetUrl(siteUrl, getQuoteVariantImage(item.resolved));

      return `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #e5e5e2;vertical-align:middle;width:78px">
            <div style="width:62px;height:62px;background:#0c0d0e;border-radius:5px;text-align:center;overflow:hidden">
              <img src="${escapeHtml(image)}" alt="${escapeHtml(item.productCode)}" width="62" height="62" style="display:block;width:62px;height:62px;object-fit:contain;border:0" />
            </div>
          </td>
          <td style="padding:14px 12px;border-bottom:1px solid #e5e5e2;vertical-align:middle">
            <div style="font-size:14px;line-height:1.3;color:#151618;font-weight:800">${escapeHtml(item.productCode)} · ${escapeHtml(productName)}</div>
            <div style="margin-top:4px;font-size:12px;line-height:1.45;color:#4d5055">${escapeHtml(configuration)}</div>
            <div style="margin-top:3px;font-size:11px;line-height:1.4;color:#7b7e83">${escapeHtml(details)} · ${escapeHtml(material)}${item.threadStandard ? ` · ${escapeHtml(item.threadStandard)}` : ""}</div>
          </td>
          <td style="padding:14px 0;border-bottom:1px solid #e5e5e2;text-align:right;vertical-align:middle;white-space:nowrap">
            <span style="display:inline-block;padding:7px 10px;border:1px solid #d8aa2c;border-radius:4px;color:#151618;font-size:12px;font-weight:800">${escapeHtml(quantity)}</span>
          </td>
        </tr>`;
    })
    .join("");

  const observations = valueOrFallback(draft.observations, c.none);
  const logoUrl = assetUrl(siteUrl, "/assets/logo_branco.png");

  const html = `<!doctype html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background:#efefec;color:#17181a;font-family:Inter,Arial,Helvetica,sans-serif">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;background:#efefec">
      <tr>
        <td align="center" style="padding:28px 12px">
          <table role="presentation" width="680" cellspacing="0" cellpadding="0" style="width:100%;max-width:680px;border-collapse:collapse;background:#ffffff;border:1px solid #dedfdf;border-radius:6px;overflow:hidden">
            <tr>
              <td style="height:5px;background:#d8aa2c;font-size:0;line-height:0">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:24px 30px;background:#101113">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">
                  <tr>
                    <td style="vertical-align:middle">
                      <img src="${escapeHtml(logoUrl)}" alt="Skid Power" width="132" style="display:block;width:132px;height:auto;border:0" />
                    </td>
                    <td align="right" style="vertical-align:middle;color:#d8aa2c;font-size:11px;font-weight:800;letter-spacing:.08em">${escapeHtml(reference)}</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:30px 30px 22px">
                <div style="font-size:10px;line-height:1.4;color:#a27613;font-weight:800;letter-spacing:.14em">${c.eyebrow}</div>
                <h1 style="margin:7px 0 8px;font-size:27px;line-height:1.15;color:#17181a;letter-spacing:0">${c.title}</h1>
                <p style="margin:0;max-width:560px;font-size:13px;line-height:1.6;color:#5f6267">${c.intro}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:0 30px 24px">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">
                  <tr>
                    <td style="padding:12px 14px;background:#f5f5f2;border-left:3px solid #d8aa2c;font-size:12px;color:#5f6267">
                      <strong style="color:#17181a">${escapeHtml(c.items)}</strong>
                    </td>
                    <td align="right" style="padding:12px 14px;background:#f5f5f2;font-size:12px;color:#17181a;font-weight:800">${escapeHtml(countLabel)}</td>
                  </tr>
                </table>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">
                  ${itemRows}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:0 30px 24px">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">
                  <tr>
                    <td style="width:48%;padding:18px;background:#f7f7f5;border:1px solid #e2e2df;vertical-align:top">
                      <div style="margin-bottom:8px;color:#a27613;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase">${escapeHtml(c.requester)}</div>
                      <div style="font-size:16px;font-weight:800;color:#17181a">${escapeHtml(draft.name)}</div>
                      <div style="margin-top:2px;font-size:12px;color:#5f6267">${escapeHtml(draft.company)}</div>
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:10px;width:100%;border-collapse:collapse">
                        ${detailRow(c.email, draft.email)}
                        ${detailRow(c.phone, draft.phone)}
                        ${detailRow(c.delivery, draft.cityState)}
                        ${detailRow(c.desiredDate, draft.desiredDate)}
                      </table>
                    </td>
                    <td style="width:4%;font-size:0">&nbsp;</td>
                    <td style="width:48%;padding:18px;background:#f7f7f5;border:1px solid #e2e2df;vertical-align:top">
                      <div style="margin-bottom:8px;color:#a27613;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase">${escapeHtml(c.technical)}</div>
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">
                        ${detailRow(c.application, valueOrFallback(draft.application, c.notInformed))}
                        ${detailRow(c.fluid, valueOrFallback(draft.fluid, c.notInformed))}
                        ${detailRow(c.pressure, draft.pressure ? `${draft.pressure} ${draft.pressureUnit}` : c.notInformed)}
                        ${detailRow(c.conditions, draft.notes.length ? draft.notes.join(", ") : c.none)}
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:0 30px 28px">
                <div style="padding:18px 20px;background:#fff9e9;border:1px solid #ead8a4;border-radius:4px">
                  <div style="font-size:10px;color:#a27613;font-weight:800;letter-spacing:.12em;text-transform:uppercase">${escapeHtml(c.observations)}</div>
                  <div style="margin-top:7px;font-size:13px;line-height:1.55;color:#34363a;white-space:pre-wrap">${escapeHtml(observations)}</div>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:21px 30px;background:#101113">
                <p style="margin:0 0 9px;color:#d7d7d4;font-size:11px;line-height:1.5">${escapeHtml(c.replyHint)}</p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">
                  <tr>
                    <td style="color:#ffffff;font-size:11px;font-weight:700">vendas@skidpower.com · +55 (11) 4522-2237</td>
                    <td align="right" style="font-size:11px">
                      <a href="https://www.skidpower.com" style="color:#d8aa2c;text-decoration:none;font-weight:800">${escapeHtml(c.website)}</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}
