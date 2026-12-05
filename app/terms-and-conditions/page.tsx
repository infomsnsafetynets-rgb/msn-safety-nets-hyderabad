import { SITE } from "@/lib/data/site";
import { CLAIMS, getWarrantyLabel } from "@/lib/data/claims";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Terms & Service Conditions`,
  description: `Review measurement protocols, transparent quoting, mounting rules, and ${getWarrantyLabel().toLowerCase()} scope in Hyderabad & Secunderabad.`,
  path: "/terms-and-conditions",
  keywords: [
    "msn safety nets terms",
    "balcony net warranty conditions hyderabad",
    "invisible grill service terms",
  ],
});

export default function TermsAndConditionsPage() {
  const warrantyLabel = getWarrantyLabel();
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Terms & Conditions", url: `${SITE.url}/terms-and-conditions` },
  ]);

  const effectiveMonth = "December 2026";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Terms & Conditions", href: "/terms-and-conditions" }]} />

      <section className="py-14 md:py-20 bg-[#2B2F36] text-white text-center border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#B5472D]/30 text-[#F4E8D8] border border-[#F4E8D8]/25 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Service Agreements
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Terms &amp; Service Conditions
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            How home visits, square-foot quotes, anchor placement, and warranty follow-ups work across {SITE.serviceRegion}.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white p-6 sm:p-10 md:p-12 rounded-2xl shadow-2xs border border-gray-200 space-y-8 text-[#4B5563]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4E8D8] text-[#8F3822] text-xs sm:text-sm font-bold">
              <span>Last Updated: {effectiveMonth}</span>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                1. Scope of Service Visits
              </h2>
              <p className="leading-relaxed">
                Booking an inspection or contracting <strong>{SITE.name}</strong> ({SITE.url}) for safety netting or SS316 invisible grill installation implies acceptance of these baseline terms.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                2. Measurement &amp; Quote Approval
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-[#2B2F36]">No-Obligation Visits:</strong> Technicians visit properties within {SITE.serviceRegion} to take laser or tape dimensions and present hardware samples without charge.
                </li>
                <li>
                  <strong className="text-[#2B2F36]">Billed Area:</strong> Final job value reflects measured vertical/horizontal spans, selected thickness or cable gauge, and specialty track bends where needed.
                </li>
                <li>
                  <strong className="text-[#2B2F36]">Approval Before Drilling:</strong> Installation starts only after the homeowner confirms material choice and total price.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                3. Mounting Permissions &amp; Site Readiness
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-[#2B2F36]">RWA / Society Clearance:</strong> Residents in gated towers should inform facility management or obtain routine work passes prior to scheduled fitting hours.
                </li>
                <li>
                  <strong className="text-[#2B2F36]">Structural Substrates:</strong> Fasteners require firm concrete, brick masonry, or sound metal framing; hollow false ceilings or brittle glass panels are avoided for structural loads.
                </li>
              </ul>
            </div>

            <div id="warranty-terms" className="space-y-3 scroll-mt-28">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                4. {warrantyLabel} Coverage &amp; Exclusions
              </h2>
              <div className="bg-[#F4E8D8]/60 border-l-4 border-[#B5472D] p-5 rounded-r-xl space-y-1.5">
                <p className="font-extrabold text-[#2B2F36]">{warrantyLabel} Terms</p>
                <p className="text-sm text-[#2B2F36] leading-relaxed">
                  {CLAIMS.warrantyTermsConfirmed && CLAIMS.warrantyTerms
                    ? CLAIMS.warrantyTerms
                    : CLAIMS.warrantyFallbackSummary}
                </p>
              </div>
              <p className="text-sm leading-relaxed">
                <strong>General Exclusions:</strong> Coverage does not apply to damage from accidental cutting, open flames or high heat sources near polymer twine, harsh acidic chemicals, building renovation strikes, or third-party tampering with anchors.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                5. Completion Payment &amp; Contact Desk
              </h2>
              <p className="leading-relaxed">
                Invoices are settled upon customer tension check and sign-off via UPI, NEFT/IMPS, or cash. For inspection changes or warranty queries, contact us below:
              </p>
              <div className="bg-[#2B2F36] text-white p-6 rounded-2xl space-y-2 text-sm">
                <p className="font-extrabold text-base">{SITE.name}</p>
                <p className="text-gray-300">{SITE.address} ({SITE.serviceRegion})</p>
                <p>
                  <span className="text-gray-400">Telephone: </span>
                  <a href={SITE.phoneHref} className="text-[#F4E8D8] font-bold hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                </p>
                <p>
                  <span className="text-gray-400">Email: </span>
                  <a href={SITE.emailHref} className="text-gray-200 hover:underline">
                    {SITE.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title={`Schedule an Inspection Anywhere in ${SITE.city}`} />
    </>
  );
}
