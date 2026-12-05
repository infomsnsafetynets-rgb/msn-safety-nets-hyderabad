import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Privacy Policy`,
  description: `How ${SITE.name} handles customer telephone numbers, flat details, and site survey inquiries in Hyderabad & Secunderabad.`,
  path: "/privacy-policy",
  keywords: [
    "msn safety nets privacy notice",
    "customer contact data policy hyderabad",
  ],
});

export default function PrivacyPolicyPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Privacy Policy", url: `${SITE.url}/privacy-policy` },
  ]);

  const effectiveMonth = "December 2026";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Privacy Policy", href: "/privacy-policy" }]} />

      <section className="py-14 md:py-20 bg-[#2B2F36] text-white text-center border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#B5472D]/30 text-[#F4E8D8] border border-[#F4E8D8]/25 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Inquiry Data Handling
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            How {SITE.name} receives, uses, and protects personal contact details submitted for site surveys in {SITE.serviceRegion}.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white p-6 sm:p-10 md:p-12 rounded-2xl shadow-2xs border border-gray-200 space-y-8 text-[#4B5563]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4E8D8] text-[#8F3822] text-xs sm:text-sm font-bold">
              <span>Last Reviewed: {effectiveMonth}</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                1. Details Collected During Survey Requests
              </h2>
              <p className="leading-relaxed">
                When visitors call, send WhatsApp photos, or fill out the inspection form on <strong>{SITE.url}</strong>, only practical coordination inputs are recorded:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-[#2B2F36]">Direct Contact Fields:</strong> Your name, telephone/WhatsApp number, and email address when supplied.
                </li>
                <li>
                  <strong className="text-[#2B2F36]">Site Coordination Context:</strong> Your locality, apartment community name, or rough balcony span in Hyderabad or Secunderabad so the visiting technician brings suitable swatches.
                </li>
                <li>
                  <strong className="text-[#2B2F36]">Selected Solution:</strong> Whether you are enquiring about balcony nets, child or pet enclosures, pigeon barriers, or SS316 invisible grills.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                2. Strictly Operational Purpose
              </h2>
              <p className="leading-relaxed">
                Recorded details are used exclusively to schedule field measurements, confirm material specifications, issue itemized quotes, and follow up on warranty servicing when requested by you.
              </p>
            </div>

            <div className="bg-[#F4E8D8]/60 border-l-4 border-[#B5472D] p-5 rounded-r-xl space-y-1.5">
              <h2 className="text-lg font-extrabold text-[#2B2F36]">
                3. No Sale or Third-Party Brokerage
              </h2>
              <p className="text-sm leading-relaxed text-[#2B2F36]">
                {SITE.name} never sells, rents, or distributes telephone numbers or property details to unrelated contractors, directories, or lead brokers.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                4. Data Removal or Questions
              </h2>
              <p className="leading-relaxed">
                You may ask us to remove your inquiry record at any point by contacting our {SITE.city} desk directly:
              </p>
              <div className="bg-[#2B2F36] text-white p-6 rounded-2xl space-y-2 text-sm">
                <p className="font-extrabold text-base">{SITE.name}</p>
                <p className="text-gray-300">{SITE.address} ({SITE.serviceRegion})</p>
                <p>
                  <span className="text-gray-400">Helpline: </span>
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

      <CTABanner title={`Questions About Scheduling an Inspection in ${SITE.city}?`} />
    </>
  );
}
