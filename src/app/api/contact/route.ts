import { NextResponse } from "next/server";

import {
  CONTACT_FIELD_LIMITS,
  destinationForService,
  isContactService,
  isEmailConfigured,
} from "@/lib/contact";
import { clientIpFromHeaders, consumeRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 20_000;

type ContactPayload = {
  fullName?: unknown;
  email?: unknown;
  company?: unknown;
  country?: unknown;
  service?: unknown;
  details?: unknown;
  website?: unknown;
};

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonError(message: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json({ ok: false, error: message, ...extra }, { status });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonError("Inquiry is too large.", 413);
  }

  const ip = clientIpFromHeaders(request.headers);
  const rate = consumeRateLimit(`contact:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many inquiries. Please try again later.", fallback: true },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  const honeypot = asTrimmedString(payload.website);
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  const fullName = asTrimmedString(payload.fullName);
  const email = asTrimmedString(payload.email);
  const company = asTrimmedString(payload.company);
  const country = asTrimmedString(payload.country);
  const service = asTrimmedString(payload.service);
  const details = asTrimmedString(payload.details);

  if (!fullName || fullName.length > CONTACT_FIELD_LIMITS.fullName) {
    return jsonError("Please provide a valid full name.", 400);
  }
  if (!email || email.length > CONTACT_FIELD_LIMITS.email || !EMAIL_PATTERN.test(email)) {
    return jsonError("Please provide a valid work email.", 400);
  }
  if (company.length > CONTACT_FIELD_LIMITS.company) {
    return jsonError("Company name is too long.", 400);
  }
  if (country.length > CONTACT_FIELD_LIMITS.country) {
    return jsonError("Country is too long.", 400);
  }
  if (!isContactService(service)) {
    return jsonError("Please choose a valid service.", 400);
  }
  if (!details || details.length > CONTACT_FIELD_LIMITS.details) {
    return jsonError("Please provide project details within the allowed length.", 400);
  }

  if (!isEmailConfigured()) {
    return jsonError("Email delivery is not configured.", 503, { fallback: true });
  }

  const apiKey = process.env.RESEND_API_KEY!.trim();
  const from = process.env.CONTACT_FROM_EMAIL!.trim();
  const to = destinationForService(service);
  const subject = `[Good As Gold] ${service} — ${fullName}`;
  const text = [
    `Name: ${fullName}`,
    `Work Email: ${email}`,
    `Company: ${company || "N/A"}`,
    `Country: ${country || "N/A"}`,
    `Topic: ${service}`,
    "",
    "Details:",
    details,
  ].join("\n");

  const html = `
    <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
    <p><strong>Work Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(company || "N/A")}</p>
    <p><strong>Country:</strong> ${escapeHtml(country || "N/A")}</p>
    <p><strong>Topic:</strong> ${escapeHtml(service)}</p>
    <p><strong>Details:</strong></p>
    <p>${escapeHtml(details).replace(/\n/g, "<br />")}</p>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });

    if (!response.ok) {
      return jsonError("Unable to send your inquiry right now.", 502, { fallback: true });
    }
  } catch {
    return jsonError("Unable to send your inquiry right now.", 502, { fallback: true });
  }

  return NextResponse.json({ ok: true });
}
