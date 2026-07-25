import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { getFittingMaterialLabel, QUOTE_MATERIALS } from "@/lib/fittings-materials";
import {
  formatQuoteQuantity,
  formatQuoteVariant,
  getQuoteVariantById,
  getQuoteVariantDetails,
  getQuoteVariantProductCode,
  getQuoteVariantSystem,
  quoteVariantRequiresThread,
  quoteVariantSupportsMaterial,
} from "@/lib/quote-catalog";

export const runtime = "nodejs";

const itemSchema = z.object({
  lineId: z.string().max(120),
  productCode: z.string().trim().min(2).max(12),
  variantId: z.string().max(40),
  threadStandard: z.enum(["NPT", "BSP", "BSPT"]).optional(),
  material: z.enum(QUOTE_MATERIALS),
  quantity: z.number().int().min(1).max(9999),
});

const draftSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(140),
  email: z.email().max(180),
  ccEmail: z.union([z.literal(""), z.email().max(180)]),
  phone: z.string().trim().min(7).max(40),
  cityState: z.string().trim().min(2).max(120),
  desiredDate: z.string().min(4).max(30),
  application: z.string().max(100),
  fluid: z.string().max(100),
  pressure: z.string().max(30),
  pressureUnit: z.enum(["bar", "psi"]),
  notes: z.array(z.string().max(80)).max(8),
  website: z.string().max(0),
  startedAt: z.number().int().positive(),
});

const payloadSchema = z.object({
  locale: z.enum(["pt", "en", "es"]),
  items: z.array(itemSchema).min(1).max(50),
  draft: draftSchema,
});

const escapeHtml = (value: string) =>
  value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character]!);

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 25_000) {
    return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
  }

  const { items, draft } = parsed.data;
  if (Date.now() - draft.startedAt < 1500) {
    return NextResponse.json({ ok: false, error: "too_fast" }, { status: 429 });
  }

  if (draft.ccEmail) {
    const requesterDomain = draft.email.split("@")[1]?.toLowerCase();
    const ccDomain = draft.ccEmail.split("@")[1]?.toLowerCase();
    if (!requesterDomain || requesterDomain !== ccDomain) {
      return NextResponse.json({ ok: false, error: "invalid_cc_domain" }, { status: 400 });
    }
  }

  const canonicalItems = items.map((item) => ({
    ...item,
    resolved: getQuoteVariantById(item.variantId),
  }));
  if (canonicalItems.some(
    (item) =>
      !item.resolved ||
      getQuoteVariantProductCode(item.resolved) !== item.productCode.toUpperCase(),
  )) {
    return NextResponse.json({ ok: false, error: "unknown_variant" }, { status: 400 });
  }
  if (canonicalItems.some(
    (item) =>
      item.resolved &&
      quoteVariantRequiresThread(item.resolved) !== Boolean(item.threadStandard),
  )) {
    return NextResponse.json({ ok: false, error: "invalid_thread_standard" }, { status: 400 });
  }
  if (canonicalItems.some(
    (item) => item.resolved && !quoteVariantSupportsMaterial(item.resolved, item.material),
  )) {
    return NextResponse.json({ ok: false, error: "invalid_material" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  const to = process.env.QUOTE_TO_EMAIL ?? "vendas@skidpower.com";
  if (!apiKey || !from) {
    return NextResponse.json({ ok: false, error: "email_not_configured" }, { status: 503 });
  }

  const reference = `SP-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${randomUUID().slice(0, 6).toUpperCase()}`;
  const subject = `[${reference}] Solicitação de orçamento · ${draft.company} · ${items.length} linhas`;
  const itemText = canonicalItems.map((item, index) => {
    const resolved = item.resolved!;
    const name = formatQuoteVariant(resolved, item.threadStandard, "pt");
    const details = getQuoteVariantDetails(resolved, "pt");
    const quantity = formatQuoteQuantity(resolved, item.quantity, "pt");
    if (resolved.kind === "service") {
      return `${index + 1}. ${name} | ${details} | qtd. ${quantity}`;
    }
    return `${index + 1}. ${name} | ${details} | material: ${getFittingMaterialLabel(item.material, "pt")} | qtd. ${quantity} | ${getQuoteVariantSystem(resolved)}`;
  });
  const text = [
    `RFQ ${reference}`,
    "",
    ...itemText,
    "",
    `Nome: ${draft.name}`,
    `Empresa: ${draft.company}`,
    `E-mail: ${draft.email}`,
    `Telefone: ${draft.phone}`,
    `Entrega: ${draft.cityState}`,
    `Prazo desejado: ${draft.desiredDate}`,
    `Aplicação: ${draft.application || "Não informada"}`,
    `Fluido: ${draft.fluid || "Não informado"}`,
    `Pressão: ${draft.pressure ? `${draft.pressure} ${draft.pressureUnit}` : "Não informada"}`,
    `Condições: ${draft.notes.length ? draft.notes.join(", ") : "Nenhuma selecionada"}`,
  ].join("\n");

  const rows = canonicalItems.map((item) => {
    const resolved = item.resolved!;
    const name = formatQuoteVariant(resolved, item.threadStandard, "pt");
    const material = resolved.kind === "service"
      ? "Serviço sob consulta"
      : getFittingMaterialLabel(item.material, "pt");
    const system = resolved.kind === "service"
      ? "Projeto"
      : getQuoteVariantSystem(resolved);
    return `<tr><td>${escapeHtml(name)}</td><td>${escapeHtml(material)}</td><td>${escapeHtml(system)}</td><td>${escapeHtml(getQuoteVariantDetails(resolved, "pt"))}</td><td>${escapeHtml(item.threadStandard ?? "—")}</td><td>${escapeHtml(formatQuoteQuantity(resolved, item.quantity, "pt"))}</td></tr>`;
  }).join("");
  const html = `
    <div style="font-family:Arial,sans-serif;color:#1b1b1d;line-height:1.5;max-width:760px">
      <p style="font-size:12px;color:#9c7a1f;font-weight:700;letter-spacing:.08em">SKID POWER · ${reference}</p>
      <h1 style="font-size:24px;margin:8px 0 20px">Solicitação de orçamento</h1>
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <thead><tr style="background:#1b1b1d;color:#fff"><th style="padding:9px;text-align:left">Código</th><th>Material</th><th>Sistema</th><th>Configuração</th><th>Padrão</th><th>Quantidade</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div style="margin-top:22px;border-top:1px solid #e7e8ec;padding-top:16px;font-size:13px">
        <p><strong>Contato:</strong> ${escapeHtml(draft.name)} · ${escapeHtml(draft.company)}</p>
        <p><strong>E-mail:</strong> ${escapeHtml(draft.email)} · <strong>Telefone:</strong> ${escapeHtml(draft.phone)}</p>
        <p><strong>Entrega:</strong> ${escapeHtml(draft.cityState)} · <strong>Prazo:</strong> ${escapeHtml(draft.desiredDate)}</p>
        <p><strong>Aplicação:</strong> ${escapeHtml(draft.application || "Não informada")} · <strong>Fluido:</strong> ${escapeHtml(draft.fluid || "Não informado")}</p>
        <p><strong>Pressão:</strong> ${escapeHtml(draft.pressure ? `${draft.pressure} ${draft.pressureUnit}` : "Não informada")}</p>
        <p><strong>Condições:</strong> ${escapeHtml(draft.notes.length ? draft.notes.join(", ") : "Nenhuma selecionada")}</p>
      </div>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to,
      cc: draft.ccEmail || undefined,
      replyTo: draft.email,
      subject,
      html,
      text,
    });
    if (result.error) throw new Error(result.error.message);
    return NextResponse.json({ ok: true, reference });
  } catch {
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}
