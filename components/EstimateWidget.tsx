"use client";
import { useState } from "react";
import Link from "next/link";
import { SERVICES, LOCATIONS } from "@/lib/constants";
import { buildWhatsAppUrl, SITE } from "@/lib/data/site";
import { getWarrantyLabel } from "@/lib/data/claims";
import {
  PRICING_CONFIRMED,
  ESTIMATE_DISCLAIMER,
  calculateEstimateRange,
} from "@/lib/data/pricing";
import { OFFER, isOfferActive, getOfferEndDateDisplay } from "@/lib/data/offers";

export default function EstimateWidget() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].slug);
  const [selectedArea, setSelectedArea] = useState<string>(LOCATIONS[0].area);
  const [areaNote, setAreaNote] = useState<string>("");
  const [areaSqFt, setAreaSqFt] = useState<number>(100);

  const offerActive = isOfferActive();
  const offerEndDate = getOfferEndDateDisplay();
  const warrantyLabel = getWarrantyLabel();
  const serviceObj = SERVICES.find((s) => s.slug === selectedService) ?? SERVICES[0];

  const estimate = PRICING_CONFIRMED
    ? calculateEstimateRange(selectedService, areaSqFt, offerActive ? OFFER.discountPercent : 0)
    : null;

  const whatsappMessage = [
    `Hello ${SITE.name}, I would like an estimate in ${SITE.city}.`,
    `Service: ${serviceObj.title}`,
    `Locality: ${selectedArea}`,
    areaNote.trim() ? `Balcony / Area Notes: ${areaNote.trim()}` : null,
    PRICING_CONFIRMED && estimate ? `Approx. Size: ${areaSqFt} sq.ft` : null,
    offerActive ? `Offer: ${OFFER.title} (${OFFER.subtitle})` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  return (
    <div className="bg-[#FAFAFA] rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-block bg-[#F4E8D8] text-[#8F3822] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
          Quick WhatsApp Quote
        </span>
        <Link
          href="/terms-and-conditions#warranty-terms"
          className="text-xs font-bold text-[#8F3822] hover:underline"
        >
          {warrantyLabel} Terms
        </Link>
      </div>

      <div>
        <h2 className="font-heading text-2xl font-extrabold text-[#2B2F36] mb-1.5 tracking-tight">
          Select Your Service &amp; {SITE.city} Locality
        </h2>
        <p className="text-sm text-gray-600">
          Pick what needs fitting and your neighborhood across {SITE.serviceRegion} for a quick WhatsApp estimate or direct consultation.
        </p>
      </div>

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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="estimate-service"
            className="block text-xs font-bold uppercase tracking-wide text-[#2B2F36] mb-1.5"
          >
            Safety Service
          </label>
          <select
            id="estimate-service"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#2B2F36] focus:outline-hidden focus:ring-2 focus:ring-[#B5472D] transition-all text-sm"
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="estimate-area"
            className="block text-xs font-bold uppercase tracking-wide text-[#2B2F36] mb-1.5"
          >
            Hyderabad Locality
          </label>
          <select
            id="estimate-area"
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#2B2F36] focus:outline-hidden focus:ring-2 focus:ring-[#B5472D] transition-all text-sm"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc.slug} value={loc.area}>
                {loc.area}
              </option>
            ))}
            <option value="Other Hyderabad/Secunderabad">Other Hyderabad/Secunderabad</option>
          </select>
        </div>
      </div>

      {!PRICING_CONFIRMED ? (
        <div>
          <label
            htmlFor="estimate-note"
            className="block text-xs font-bold uppercase tracking-wide text-[#2B2F36] mb-1.5"
          >
            Optional Balcony / Area Note
          </label>
          <input
            id="estimate-note"
            type="text"
            value={areaNote}
            onChange={(e) => setAreaNote(e.target.value)}
            placeholder="e.g. 2 balconies + utility window, high-rise apartment"
            maxLength={140}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-[#2B2F36] placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#B5472D] text-sm"
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label
              htmlFor="estimate-sqft"
              className="block text-xs font-bold uppercase tracking-wide text-[#2B2F36] mb-1.5"
            >
              Approximate Area (sq.ft)
            </label>
            <input
              id="estimate-sqft"
              type="number"
              min={10}
              max={10000}
              value={areaSqFt}
              onChange={(e) => setAreaSqFt(Math.max(10, Number(e.target.value) || 10))}
              className="w-full sm:w-48 px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-[#2B2F36] focus:outline-hidden focus:ring-2 focus:ring-[#B5472D] text-sm"
            />
          </div>

          {estimate && (
            <div className="bg-white rounded-2xl p-4 border border-gray-200 space-y-2">
              <p className="text-sm font-bold text-[#2B2F36]">
                Estimated Range: ₹{estimate.baseMin.toLocaleString("en-IN")} – ₹
                {estimate.baseMax.toLocaleString("en-IN")}
              </p>
              {offerActive && (
                <p className="text-sm font-bold text-[#8F3822]">
                  After {OFFER.title} ({OFFER.subtitle}): ₹
                  {estimate.discountedMin.toLocaleString("en-IN")} – ₹
                  {estimate.discountedMax.toLocaleString("en-IN")}
                </p>
              )}
              <p className="text-xs text-gray-600">{ESTIMATE_DISCLAIMER}</p>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <a
          href={buildWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          data-track-service={serviceObj.slug}
          data-track-locality={selectedArea}
          data-track-source="estimate_calculator"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold rounded-xl shadow-md transition-all text-sm sm:text-base"
        >
          Get your estimate on WhatsApp
        </a>

        <a
          href={SITE.phoneHref}
          data-track-service={serviceObj.slug}
          data-track-locality={selectedArea}
          data-track-source="estimate_calculator"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-white font-bold rounded-xl shadow-md hover:scale-[1.01] transition-all text-sm sm:text-base"
          style={{ background: "linear-gradient(135deg, #B5472D 0%, #8F3822 100%)" }}
        >
          Call {SITE.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
