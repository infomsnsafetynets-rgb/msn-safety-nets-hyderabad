import { NextRequest, NextResponse } from "next/server";
import { SITE } from "@/lib/data/site";
import { validateLeadInput } from "@/lib/validation";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const ipHits = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "local";
}

function isRateLimited(ip: string, now: number): { limited: boolean; retryAfterSeconds: number } {
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) || []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    ipHits.set(ip, recent);
    return { limited: true, retryAfterSeconds };
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return { limited: false, retryAfterSeconds: 0 };
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function deliverLeadViaResend(params: {
  toEmail: string;
  fromEmail: string;
  apiKey: string;
  name: string;
  phone: string;
  serviceTitle: string;
  locality: string;
  apartment: string;
}) {
  const subject = `New Site Visit Request — ${params.serviceTitle} (${params.locality})`;
  const html = `
    <h2>New Website Lead — ${escapeHtml(SITE.name)}</h2>
    <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;">
      <tr><td><strong>Name</strong></td><td>${escapeHtml(params.name)}</td></tr>
      <tr><td><strong>Mobile</strong></td><td>${escapeHtml(params.phone)}</td></tr>
      <tr><td><strong>Service</strong></td><td>${escapeHtml(params.serviceTitle)}</td></tr>
      <tr><td><strong>Locality</strong></td><td>${escapeHtml(params.locality)}</td></tr>
      <tr><td><strong>Apartment / Society</strong></td><td>${escapeHtml(params.apartment || "Not specified")}</td></tr>
    </table>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.fromEmail,
      to: [params.toEmail],
      subject,
      html,
    }),
  });

  if (!response.ok) {
    throw new Error(`Mail provider responded with status ${response.status}`);
  }
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const limitCheck = isRateLimited(ip, Date.now());
  if (limitCheck.limited) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests from this network. Please call ${SITE.phoneDisplay} or try again shortly.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limitCheck.retryAfterSeconds) },
      }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validateLeadInput(body);

  // Silently accept honeypot bot submissions without dispatching notifications
  if (validation.honeypotTriggered) {
    return NextResponse.json({ ok: true, message: "Inquiry received." }, { status: 200 });
  }

  if (!validation.valid || !validation.data) {
    return NextResponse.json(
      {
        ok: false,
        error: validation.error || "Invalid form details.",
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  const toEmail = (process.env.LEAD_TO_EMAIL || SITE.email).trim();
  const resendKey = (process.env.RESEND_API_KEY || "").trim();
  const fromEmail = (process.env.LEAD_FROM_EMAIL || `${SITE.name} <onboarding@resend.dev>`).trim();
  const devLogAllowed =
    process.env.LEAD_DEV_LOG_ONLY === "true" || process.env.NODE_ENV !== "production";

  if (resendKey) {
    try {
      await deliverLeadViaResend({
        toEmail,
        fromEmail,
        apiKey: resendKey,
        name: validation.data.name,
        phone: validation.data.phone,
        serviceTitle: validation.data.serviceTitle,
        locality: validation.data.locality,
        apartment: validation.data.apartment,
      });
      return NextResponse.json({ ok: true, delivered: true }, { status: 200 });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: `Unable to send online right now. Please call ${SITE.phoneDisplay} or reach us on WhatsApp.`,
        },
        { status: 502 }
      );
    }
  }

  if (devLogAllowed) {
    console.info(
      `[Lead API Dev Mode] Target=${toEmail} | Service=${validation.data.serviceSlug} | Locality=${validation.data.locality}`
    );
    return NextResponse.json({ ok: true, mode: "dev_log" }, { status: 200 });
  }

  return NextResponse.json(
    {
      ok: false,
      error: `Email delivery is not configured yet. Please call ${SITE.phoneDisplay} or WhatsApp us directly.`,
    },
    { status: 503 }
  );
}
