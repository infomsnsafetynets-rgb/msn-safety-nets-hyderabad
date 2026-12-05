"use client";
import { useState, FormEvent } from "react";
import { SERVICES } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { OFFER, isOfferActive, getOfferEndDateDisplay } from "@/lib/data/offers";
import { trackFormSubmit } from "@/lib/tracking";
import {
  ALLOWED_LOCALITIES,
  INDIA_MOBILE_REGEX,
  validateLeadInput,
} from "@/lib/validation";

interface LeadFormProps {
  defaultService?: string;
  defaultLocality?: string;
}

export default function LeadForm({ defaultService = "", defaultLocality = "" }: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [locality, setLocality] = useState(defaultLocality);
  const [apartment, setApartment] = useState("");
  const [website, setWebsite] = useState(""); // hidden honeypot

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<"name" | "phone" | "service" | "locality" | "apartment", string>>
  >({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const offerActive = isOfferActive();
  const offerEndDate = getOfferEndDateDisplay();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setServerError(null);

    const clientCheck = validateLeadInput({
      name,
      phone,
      service,
      locality,
      apartment,
      website,
    });

    if (!clientCheck.valid) {
      setFieldErrors(clientCheck.fieldErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          service,
          locality,
          apartment: apartment.trim(),
          website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<"name" | "phone" | "service" | "locality" | "apartment", string>>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setServerError(
          payload.error ||
            `We could not send your request right now. Please call ${SITE.phoneDisplay} or WhatsApp us directly.`
        );
        return;
      }

      setSubmitted(true);
      trackFormSubmit({
        page: typeof window !== "undefined" ? window.location.pathname : "/contact",
        service: clientCheck.data?.serviceSlug || service,
        locality: clientCheck.data?.locality || locality,
      });
    } catch {
      setServerError(
        `Network issue while sending your request. Please call ${SITE.phoneDisplay} or reach us on WhatsApp.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="p-6 rounded-2xl bg-[#F4E8D8] border border-[#B5472D]/30 space-y-3">
        <span className="inline-block px-3 py-1 rounded-full bg-[#B5472D] text-white text-xs font-bold uppercase tracking-wider">
          Inspection Request Logged
        </span>
        <h3 className="font-heading text-xl font-extrabold text-[#2B2F36]">
          Thank You, {name.trim()}
        </h3>
        <p className="text-sm text-[#2B2F36] leading-relaxed">
          Your site measurement request for <strong>{locality}</strong> has been received. Our team will reach out on{" "}
          <strong>+91 {phone.trim()}</strong> to arrange your free inspection, or you can call{" "}
          <a href={SITE.phoneHref} className="text-[#8F3822] font-bold underline">
            {SITE.phoneDisplay}
          </a>{" "}
          directly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setApartment("");
          }}
          className="text-xs font-bold text-[#8F3822] underline cursor-pointer"
        >
          Submit another measurement inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {offerActive && (
        <div className="p-4 rounded-2xl bg-[#F4E8D8] border border-[#B5472D]/25">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-[#B5472D] text-white text-xs font-bold">
              {OFFER.title}
            </span>
            <span className="text-sm font-bold text-[#2B2F36]">
              {OFFER.subtitle}
              {offerEndDate ? ` (until ${offerEndDate})` : ""}
            </span>
          </div>
          <p className="text-xs text-[#4B5563]">{OFFER.terms}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Hidden anti-spam honeypot field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="lead-website">Website</label>
          <input
            id="lead-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="lead-name" className="block text-xs font-bold uppercase tracking-wide text-[#2B2F36] mb-1.5">
              Your Name *
            </label>
            <input
              type="text"
              id="lead-name"
              name="name"
              required
              minLength={2}
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              aria-invalid={Boolean(fieldErrors.name)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#2B2F36] placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#B5472D] text-sm"
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs font-semibold text-red-700">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="lead-phone" className="block text-xs font-bold uppercase tracking-wide text-[#2B2F36] mb-1.5">
              10-Digit Mobile Number *
            </label>
            <input
              type="tel"
              id="lead-phone"
              name="phone"
              required
              inputMode="numeric"
              maxLength={10}
              pattern={INDIA_MOBILE_REGEX.source}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
              placeholder="10-digit mobile number"
              aria-invalid={Boolean(fieldErrors.phone)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#2B2F36] placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#B5472D] text-sm"
            />
            {fieldErrors.phone && (
              <p className="mt-1 text-xs font-semibold text-red-700">{fieldErrors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="lead-service" className="block text-xs font-bold uppercase tracking-wide text-[#2B2F36] mb-1.5">
              Safety Service *
            </label>
            <select
              id="lead-service"
              name="service"
              required
              value={service}
              onChange={(e) => setService(e.target.value)}
              aria-invalid={Boolean(fieldErrors.service)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#2B2F36] focus:outline-hidden focus:ring-2 focus:ring-[#B5472D] text-sm"
            >
              <option value="">Select a service</option>
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
            {fieldErrors.service && (
              <p className="mt-1 text-xs font-semibold text-red-700">{fieldErrors.service}</p>
            )}
          </div>

          <div>
            <label htmlFor="lead-locality" className="block text-xs font-bold uppercase tracking-wide text-[#2B2F36] mb-1.5">
              Hyderabad Locality *
            </label>
            <select
              id="lead-locality"
              name="locality"
              required
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              aria-invalid={Boolean(fieldErrors.locality)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#2B2F36] focus:outline-hidden focus:ring-2 focus:ring-[#B5472D] text-sm"
            >
              <option value="">Select locality</option>
              {ALLOWED_LOCALITIES.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            {fieldErrors.locality && (
              <p className="mt-1 text-xs font-semibold text-red-700">{fieldErrors.locality}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="lead-apartment" className="block text-xs font-bold uppercase tracking-wide text-[#2B2F36] mb-1.5">
            Apartment / Community Name (Optional)
          </label>
          <input
            type="text"
            id="lead-apartment"
            name="apartment"
            maxLength={120}
            value={apartment}
            onChange={(e) => setApartment(e.target.value)}
            placeholder="Optional apartment or gated community name"
            aria-invalid={Boolean(fieldErrors.apartment)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#2B2F36] placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#B5472D] text-sm"
          />
          {fieldErrors.apartment && (
            <p className="mt-1 text-xs font-semibold text-red-700">{fieldErrors.apartment}</p>
          )}
        </div>

        {serverError && (
          <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-800 space-y-1.5">
            <p>{serverError}</p>
            <div className="flex flex-wrap gap-3 font-bold">
              <a href={SITE.phoneHref} className="underline text-[#8F3822]">
                Call {SITE.phoneDisplay}
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="underline text-[#1F7A3E]">
                WhatsApp Chat
              </a>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 px-6 text-white font-extrabold text-base rounded-xl transition-transform shadow-md hover:scale-[1.01] disabled:opacity-60 cursor-pointer"
          style={{ background: "linear-gradient(135deg, #B5472D 0%, #8F3822 100%)" }}
        >
          {submitting ? "Sending Request..." : "Request Free Site Measurement"}
        </button>
      </form>
    </div>
  );
}
