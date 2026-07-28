import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { QUOTE_MATERIALS } from "@/lib/fittings-materials";
import {
  getQuoteVariantById,
  getQuoteVariantProductCode,
  quoteVariantRequiresThread,
  quoteVariantSupportsMaterial,
} from "@/lib/quote-catalog";
import { buildQuoteEmail } from "@/lib/quote-email";

export const runtime = "nodejs";

const itemSchema = z.object({
  lineId: z.string().max(120),
  productCode: z.string().trim().min(2).max(12),
  variantId: z.string().max(80),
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
  observations: z.string().max(1200).default(""),
  website: z.string().max(0),
  startedAt: z.number().int().positive(),
});

const payloadSchema = z.object({
  locale: z.enum(["pt", "en", "es"]),
  items: z.array(itemSchema).min(1).max(50),
  draft: draftSchema,
});

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitBuckets = new Map<
  string,
  { count: number; resetAt: number }
>();

function rateLimitKey(request: Request, email: string) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "local";
  return `${ip}:${email.toLowerCase()}`;
}

function isRateLimited(key: string) {
  const now = Date.now();
  if (rateLimitBuckets.size > 500) {
    for (const [bucketKey, bucket] of rateLimitBuckets) {
      if (bucket.resetAt <= now) rateLimitBuckets.delete(bucketKey);
    }
  }
  const current = rateLimitBuckets.get(key);
  if (!current || current.resetAt <= now) {
    rateLimitBuckets.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }
  current.count += 1;
  return current.count > RATE_LIMIT_MAX_REQUESTS;
}

function getSiteUrl(request: Request) {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL;
  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      // Use the current request origin when the optional setting is malformed.
    }
  }
  return new URL(request.url).origin;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 25_000) {
    return NextResponse.json(
      { ok: false, error: "payload_too_large" },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 },
    );
  }

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "invalid_payload" },
      { status: 400 },
    );
  }

  const { locale, items, draft } = parsed.data;
  if (Date.now() - draft.startedAt < 1500) {
    return NextResponse.json(
      { ok: false, error: "too_fast" },
      { status: 429 },
    );
  }
  if (isRateLimited(rateLimitKey(request, draft.email))) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 },
    );
  }

  const canonicalItems = items.map((item) => ({
    ...item,
    resolved: getQuoteVariantById(item.variantId),
  }));
  if (
    canonicalItems.some(
      (item) =>
        !item.resolved ||
        getQuoteVariantProductCode(item.resolved) !==
          item.productCode.toUpperCase(),
    )
  ) {
    return NextResponse.json(
      { ok: false, error: "unknown_variant" },
      { status: 400 },
    );
  }
  if (
    canonicalItems.some(
      (item) =>
        item.resolved &&
        quoteVariantRequiresThread(item.resolved) !==
          Boolean(item.threadStandard),
    )
  ) {
    return NextResponse.json(
      { ok: false, error: "invalid_thread_standard" },
      { status: 400 },
    );
  }
  if (
    canonicalItems.some(
      (item) =>
        item.resolved &&
        !quoteVariantSupportsMaterial(item.resolved, item.material),
    )
  ) {
    return NextResponse.json(
      { ok: false, error: "invalid_material" },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.QUOTE_FROM_EMAIL ??
    "Skid Power Orders <orders@skidpower.com>";
  const to = process.env.QUOTE_TO_EMAIL ?? "vendas@skidpower.com";
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, error: "email_not_configured" },
      { status: 503 },
    );
  }

  const stablePayload = JSON.stringify({
    locale,
    items: canonicalItems.map((item) => ({
      productCode: item.productCode,
      variantId: item.variantId,
      threadStandard: item.threadStandard,
      material: item.material,
      quantity: item.quantity,
    })),
    draft: {
      name: draft.name,
      company: draft.company,
      email: draft.email,
      ccEmail: draft.ccEmail,
      phone: draft.phone,
      cityState: draft.cityState,
      desiredDate: draft.desiredDate,
      application: draft.application,
      fluid: draft.fluid,
      pressure: draft.pressure,
      pressureUnit: draft.pressureUnit,
      notes: draft.notes,
      observations: draft.observations,
    },
  });
  const fingerprint = createHash("sha256")
    .update(stablePayload)
    .digest("hex");
  const dateStamp = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const reference = `SP-RFQ-${dateStamp}-${fingerprint
    .slice(0, 7)
    .toUpperCase()}`;
  const { subject, html, text } = buildQuoteEmail({
    locale,
    reference,
    items: canonicalItems.map((item) => ({
      productCode: item.productCode,
      resolved: item.resolved!,
      threadStandard: item.threadStandard,
      material: item.material,
      quantity: item.quantity,
    })),
    draft,
    siteUrl: getSiteUrl(request),
  });

  const salesAddress = to.trim().toLowerCase();
  const cc = [...new Set([draft.email, draft.ccEmail].filter(Boolean))].filter(
    (email) => email.toLowerCase() !== salesAddress,
  );

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send(
      {
        from,
        to: [to],
        cc,
        replyTo: draft.email,
        subject,
        html,
        text,
        headers: {
          "X-Skid-Power-RFQ": reference,
        },
      },
      {
        idempotencyKey: `quote-${dateStamp}-${fingerprint}`,
      },
    );
    if (result.error) throw new Error(result.error.message);
    return NextResponse.json({
      ok: true,
      reference,
      emailId: result.data?.id,
      copiedTo: cc,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "send_failed" },
      { status: 502 },
    );
  }
}
