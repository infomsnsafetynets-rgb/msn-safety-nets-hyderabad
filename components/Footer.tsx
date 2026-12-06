import Link from "next/link";
import { SERVICES, LOCATIONS } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { getWarrantyLabel } from "@/lib/data/claims";
import { OFFER, isOfferActive, getOfferEndDateDisplay } from "@/lib/data/offers";
import Logo from "@/components/Logo";

const INFO_ROUTES = [
  { href: "/", label: "Overview" },
  { href: "/about-us", label: "About Crew" },
  { href: "/areas", label: "Coverage Map" },
  { href: "/gallery", label: "Showcase" },
  { href: "/contact", label: "Request Visit" },
  { href: "/blog", label: "Reading Room" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Service Conditions" },
  { href: "/disclaimer", label: "Usage Advisory" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const warrantyTitle = getWarrantyLabel();
  const offerActive = isOfferActive();
  const expiryLabel = getOfferEndDateDisplay();

  return (
    <footer className="bg-[#2B2F36] text-gray-200 pb-16 md:pb-0">
      {/* Upper Survey Bar */}
      <div className="bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            {offerActive && (
              <div className="inline-flex flex-wrap items-center gap-2 mb-2.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#B5472D] text-white text-xs font-bold tracking-wide">
                  {OFFER.title}
                </span>
                <span className="text-xs font-semibold text-[#F4E8D8]">
                  {OFFER.subtitle}
                  {expiryLabel ? ` (until ${expiryLabel})` : ""}
                </span>
              </div>
            )}
            <p className="font-heading text-white font-bold text-xl tracking-tight">
              Book your complimentary home inspection visit
            </p>
            <p className="text-gray-300 text-sm mt-1">
              {SITE.serviceRegion} ·{" "}
              <Link href="/terms-and-conditions#warranty-terms" className="text-[#F4E8D8] font-semibold hover:underline">
                {warrantyTitle}
              </Link>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold rounded-xl transition-all shadow-md text-sm"
            >
              WhatsApp Photo Desk
            </a>
            <a
              href={SITE.phoneHref}
              className="flex items-center gap-2 px-5 py-3 text-white font-bold rounded-xl transition-all shadow-md text-sm hover:scale-105"
              style={{ background: "linear-gradient(135deg, #B5472D, #8F3822)" }}
            >
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Columns */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="mb-4">
            <Logo tone="on-dark" size="md" />
          </div>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">{SITE.description}</p>
          <div className="space-y-2 text-sm">
            <a href={SITE.phoneHref} className="block text-[#F4E8D8] font-semibold hover:text-white transition-colors">
              {SITE.phoneDisplay}
            </a>
            <a href={SITE.emailHref} className="block text-gray-300 hover:text-white transition-colors break-all">
              {SITE.email}
            </a>
            <p className="text-gray-300">{SITE.address}</p>
          </div>
        </div>

        {/* Navigation Links Column */}
        <nav aria-label="Footer primary links">
          <p className="font-heading text-white font-semibold mb-4 text-base">Quick Directory</p>
          <div className="flex flex-col gap-2">
            {INFO_ROUTES.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="text-gray-300 hover:text-[#F4E8D8] text-sm transition-colors"
              >
                {route.label}
              </Link>
            ))}
            <Link
              href="/terms-and-conditions#warranty-terms"
              className="text-[#F4E8D8] hover:text-white text-sm font-semibold transition-colors"
            >
              {warrantyTitle}
            </Link>
          </div>
        </nav>

        {/* Solutions Column */}
        <nav aria-label="Safety product lines">
          <p className="font-heading text-white font-semibold mb-4 text-base">Protection Lines</p>
          <div className="flex flex-col gap-2">
            {SERVICES.map((solution) => (
              <Link
                key={solution.slug}
                href={`/${solution.slug}`}
                className="text-gray-300 hover:text-[#F4E8D8] text-sm transition-colors"
              >
                {solution.title}
              </Link>
            ))}
          </div>
        </nav>

        {/* Locality Directory Column */}
        <nav aria-label="Locality service links">
          <p className="font-heading text-white font-semibold mb-4 text-base">
            <Link href="/areas" className="hover:text-[#F4E8D8] transition-colors">
              Hyderabad Zones
            </Link>
          </p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            {LOCATIONS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/${hub.slug}`}
                className="text-gray-300 hover:text-[#F4E8D8] text-sm transition-colors"
              >
                {hub.area}
              </Link>
            ))}
          </div>

          <div className="mt-6 p-3.5 bg-black/25 border border-white/10 rounded-xl text-center">
            <p className="text-[#F4E8D8] font-bold text-sm">{SITE.serviceRegion}</p>
            <Link
              href="/terms-and-conditions#warranty-terms"
              className="inline-block text-gray-300 hover:text-white text-xs mt-1 underline underline-offset-2"
            >
              {warrantyTitle} · Details
            </Link>
            {SITE.hours && <p className="text-gray-300 text-xs mt-1">{SITE.hours}</p>}
            {SITE.gbpUrl && (
              <a
                href={SITE.gbpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-[#F4E8D8] hover:underline mt-1"
              >
                Business Profile
              </a>
            )}
          </div>
        </nav>
      </div>

      {/* Bottom Legal Row */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-300">
          <p>© {currentYear} {SITE.name}. Operating across {SITE.serviceRegion}.</p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link href="/privacy-policy" className="hover:text-white underline-offset-4 hover:underline">
              Privacy
            </Link>
            <span className="text-gray-500">·</span>
            <Link href="/terms-and-conditions" className="hover:text-white underline-offset-4 hover:underline">
              Terms
            </Link>
            <span className="text-gray-500">·</span>
            <Link href="/disclaimer" className="hover:text-white underline-offset-4 hover:underline">
              Safety Notes
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
