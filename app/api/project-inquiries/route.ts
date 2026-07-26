import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

export const runtime = "nodejs";

const option = z.string().trim().max(100);

const briefSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(140),
  email: z.email().max(180),
  phone: z.string().trim().min(7).max(40),
  projectType: option,
  stage: option,
  application: z.string().trim().max(180),
  challenge: z.string().trim().min(12).max(700),
  deliverables: z.array(option).max(6),
  timeline: option,
  website: z.string().max(0),
  startedAt: z.number().int().positive(),
});

const payloadSchema = z.object({
  locale: z.enum(["pt", "en", "es"]),
  brief: briefSchema,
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
  if (contentLength > 18_000) {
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

  const { brief } = parsed.data;
  if (Date.now() - brief.startedAt < 1500) {
    return NextResponse.json({ ok: false, error: "too_fast" }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  const to = process.env.QUOTE_TO_EMAIL ?? "vendas@skidpower.com";
  if (!apiKey || !from) {
    return NextResponse.json({ ok: false, error: "email_not_configured" }, { status: 503 });
  }

  const reference = `SP-PROJ-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${randomUUID().slice(0, 6).toUpperCase()}`;
  const subject = `[${reference}] Briefing de projeto · ${brief.company}`;
  const value = (input: string) => input || "Não informado";
  const text = [
    `BRIEFING DE PROJETO · ${reference}`,
    "",
    `Nome: ${brief.name}`,
    `Empresa: ${brief.company}`,
    `E-mail: ${brief.email}`,
    `Telefone: ${brief.phone}`,
    "",
    `Tipo de projeto: ${value(brief.projectType)}`,
    `Estágio atual: ${value(brief.stage)}`,
    `Aplicação / equipamento: ${value(brief.application)}`,
    `Horizonte: ${value(brief.timeline)}`,
    `Entregáveis: ${brief.deliverables.length ? brief.deliverables.join(", ") : "Não informados"}`,
    "",
    "Desafio:",
    brief.challenge,
  ].join("\n");

  const row = (label: string, content: string) => `
    <tr>
      <th style="width:180px;padding:9px 12px;border-bottom:1px solid #e6e6e8;text-align:left;font-size:12px;color:#67676f">${escapeHtml(label)}</th>
      <td style="padding:9px 12px;border-bottom:1px solid #e6e6e8;font-size:13px;font-weight:600">${escapeHtml(content)}</td>
    </tr>`;

  const html = `
    <div style="font-family:Arial,sans-serif;color:#171719;line-height:1.5;max-width:720px">
      <p style="font-size:11px;color:#a47b12;font-weight:700;letter-spacing:.08em">SKID POWER · ${reference}</p>
      <h1 style="font-size:25px;margin:8px 0 6px">Briefing de projeto</h1>
      <p style="margin:0 0 20px;color:#67676f;font-size:13px">Solicitação estruturada pelo site para avaliação da engenharia.</p>
      <table style="width:100%;border-collapse:collapse;background:#fafafa">
        ${row("Contato", `${brief.name} · ${brief.company}`)}
        ${row("E-mail", brief.email)}
        ${row("Telefone", brief.phone)}
        ${row("Tipo de projeto", value(brief.projectType))}
        ${row("Estágio atual", value(brief.stage))}
        ${row("Aplicação / equipamento", value(brief.application))}
        ${row("Horizonte", value(brief.timeline))}
        ${row("Entregáveis", brief.deliverables.length ? brief.deliverables.join(", ") : "Não informados")}
      </table>
      <div style="margin-top:18px;border-top:3px solid #d7a71d;padding-top:14px">
        <strong style="display:block;font-size:12px;color:#67676f">DESAFIO</strong>
        <p style="white-space:pre-wrap;font-size:14px">${escapeHtml(brief.challenge)}</p>
      </div>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to,
      replyTo: brief.email,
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
