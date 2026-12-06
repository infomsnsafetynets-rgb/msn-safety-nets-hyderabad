// Env-gated analytics & conversion tracking utilities (no-op if window.gtag is unavailable)

const TRACKED_ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
] as const;

const STORAGE_KEY = "msn_attribution_v1";

export type AttributionParams = Partial<Record<(typeof TRACKED_ATTRIBUTION_KEYS)[number], string>>;

export interface TrackingEventContext {
  page?: string;
  service?: string;
  locality?: string;
  source?: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function captureAttributionFromUrl(): AttributionParams {
  if (typeof window === "undefined") return {};

  const existing = getStoredAttribution();
  const params = new URLSearchParams(window.location.search);
  let updated = false;

  for (const key of TRACKED_ATTRIBUTION_KEYS) {
    const val = params.get(key);
    if (val && val.trim().length > 0) {
      existing[key] = val.trim();
      updated = true;
    }
  }

  if (updated) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  return existing;
}

export function getStoredAttribution(): AttributionParams {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: AttributionParams = {};
    for (const key of TRACKED_ATTRIBUTION_KEYS) {
      if (typeof parsed[key] === "string" && parsed[key].length > 0) {
        clean[key] = parsed[key] as string;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function inferContextFromPathname(pathname: string): { service?: string; locality?: string } {
  const slug = pathname.replace(/^\//, "");
  if (!slug) return {};
  if (slug.startsWith("safety-nets-")) {
    return { locality: slug.replace("safety-nets-", "") };
  }
  const knownServices = [
    "balcony-safety-nets",
    "children-safety-nets",
    "pet-safety-nets",
    "pigeon-safety-nets",
    "balcony-invisible-grills",
    "window-invisible-grills",
    "cloth-hangers",
    "pigeon-bird-spikes",
    "sports-nets",
    "cricket-practice-nets",
  ];
  if (knownServices.includes(slug)) {
    return { service: slug };
  }
  return {};
}

function sendGtagEvent(
  eventName: "phone_click" | "whatsapp_click" | "form_submit",
  context: TrackingEventContext = {}
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  const page = context.page || window.location.pathname || "/";
  const inferred = inferContextFromPathname(page);
  const attribution = getStoredAttribution();

  const payload: Record<string, string> = {
    page,
    ...(context.service || inferred.service ? { service: context.service || inferred.service || "" } : {}),
    ...(context.locality || inferred.locality ? { locality: context.locality || inferred.locality || "" } : {}),
    ...(context.source ? { source: context.source } : {}),
    ...attribution,
  };

  window.gtag("event", eventName, payload);
}

export function trackPhoneClick(context: TrackingEventContext = {}) {
  sendGtagEvent("phone_click", context);
}

export function trackWhatsAppClick(context: TrackingEventContext = {}) {
  sendGtagEvent("whatsapp_click", context);
}

export function trackFormSubmit(context: TrackingEventContext = {}) {
  sendGtagEvent("form_submit", context);
}
