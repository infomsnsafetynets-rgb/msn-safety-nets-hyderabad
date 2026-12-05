import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import EstimateWidget from "@/components/EstimateWidget";
import LeadForm from "@/components/LeadForm";

export const metadata = buildMetadata({
  title: `Free Site Survey & Quote in ${SITE.city}`,
  description: `Contact ${SITE.name} for free balcony net and SS316 invisible grill measurements in Hyderabad & Secunderabad. Call or WhatsApp ${SITE.phoneDisplay}.`,
  path: "/contact",
  keywords: [
    "msn safety nets contact",
    "balcony net survey hyderabad",
    "invisible grill quote secunderabad",
    "hyderabad safety net inspection",
  ],
});

export default function ContactPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Contact", url: `${SITE.url}/contact` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Contact Us", href: "/contact" }]} />

      {/* Header Band */}
      <section className="py-16 md:py-22 bg-[#2B2F36] text-white text-center border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#B5472D]/30 text-[#F4E8D8] border border-[#F4E8D8]/25 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Free On-Site Surveys
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Arrange Your {SITE.city} Balcony Measurement
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Share your apartment locality or drop photos on WhatsApp for quick hardware advice, or book an on-site dimension check across {SITE.serviceRegion}.
          </p>
        </div>
      </section>

      {/* Interactive Calculator + Form Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Inquiry Form First on Left */}
            <div
              id="quote-form"
              className="lg:col-span-7 bg-[#FAFAFA] rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-xs scroll-mt-24"
            >
              <span className="inline-block bg-[#F4E8D8] text-[#8F3822] border border-[#B5472D]/20 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                Measurement Request Form
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2B2F36] mb-2 tracking-tight">
                Send Your Property Details
              </h2>
              <p className="text-sm text-[#4B5563] mb-6">
                Tell us your neighborhood and barrier preference; our scheduler will reach out to confirm your free site visit.
              </p>

              <LeadForm />
            </div>

            {/* Direct Channels on Right */}
            <div className="lg:col-span-5 space-y-4">
              <div className="mb-2">
                <span className="inline-block bg-[#F4E8D8] text-[#8F3822] border border-[#B5472D]/20 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  Immediate Contact
                </span>
                <h2 className="text-2xl font-extrabold text-[#2B2F36] tracking-tight">
                  Talk or Message Directly
                </h2>
              </div>

              <a
                href={SITE.phoneHref}
                className="flex items-center gap-4 p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200/80 hover:border-[#B5472D]/50 transition-all group shadow-2xs"
              >
                <div
                  className="w-12 h-12 rounded-xl text-white flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg, #B5472D 0%, #8F3822 100%)" }}
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#4B5563] font-bold uppercase tracking-wider">Single Direct Helpline</p>
                  <p className="text-[#2B2F36] font-extrabold text-xl group-hover:text-[#8F3822] transition-colors">
                    {SITE.phoneDisplay}
                  </p>
                  {SITE.hours && <p className="text-xs text-[#4B5563] mt-0.5">{SITE.hours}</p>}
                </div>
              </a>

              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200/80 hover:border-[#25D366] transition-all group shadow-2xs"
              >
                <div className="w-12 h-12 rounded-xl bg-[#25D366] text-[#141920] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#4B5563] font-bold uppercase tracking-wider">WhatsApp Balcony Photos</p>
                  <p className="text-[#2B2F36] font-extrabold text-xl group-hover:text-[#1F7A3E] transition-colors">
                    {SITE.phoneDisplay}
                  </p>
                  <p className="text-xs text-[#4B5563] mt-0.5">Send photos for quick hardware suggestions</p>
                </div>
              </a>

              <a
                href={SITE.emailHref}
                className="flex items-center gap-4 p-5 bg-[#FAFAFA] rounded-2xl border border-gray-200/80 hover:border-gray-400 transition-all group shadow-2xs"
              >
                <div className="w-12 h-12 rounded-xl bg-[#2B2F36] text-white flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#4B5563] font-bold uppercase tracking-wider">Email Inquiries</p>
                  <p className="text-[#2B2F36] font-bold text-sm sm:text-base group-hover:text-[#8F3822] break-all">
                    {SITE.email}
                  </p>
                </div>
              </a>

              <div className="p-5 bg-[#F4E8D8]/60 rounded-2xl border border-[#B5472D]/15">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8F3822] mb-1">Service Region</p>
                <p className="text-base font-extrabold text-[#2B2F36]">{SITE.address}</p>
                <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">
                  On-site technician visits across {SITE.serviceRegion} residential apartments and villas.
                </p>
              </div>
            </div>
          </div>

          <EstimateWidget />
        </div>
      </section>
    </>
  );
}
