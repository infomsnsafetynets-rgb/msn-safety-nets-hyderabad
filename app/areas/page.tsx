import Link from "next/link";
import { LOCATIONS, EXTRA_SERVICE_LOCALITIES, SERVICES } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `${SITE.city} & Secunderabad Service Areas`,
  description: `Safety net, cloth hanger, and SS316 invisible grill coverage across 17 Hyderabad & Secunderabad areas including Kompally, Uppal, HITEC City & Begumpet.`,
  path: "/areas",
  keywords: [
    "hyderabad safety net service areas",
    "secunderabad balcony netting",
    "gachibowli kondapur safety nets",
    "invisible grills service zones hyderabad",
  ],
});

export default function AreasHubPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Service Areas", url: `${SITE.url}/areas` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Service Areas", href: "/areas" }]} />

      <section className="py-16 md:py-22 bg-[#2B2F36] text-white text-center border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#B5472D]/30 text-[#F4E8D8] border border-[#F4E8D8]/25 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Mobile Field Technicians
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5 tracking-tight">
            Serving {SITE.serviceRegion}
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Every area below is served directly by our visiting installation crews for on-site measurements, sample comparisons, and neat fitting—never a third-party franchise.
          </p>
        </div>
      </section>

      {/* Primary Locality Guides */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mb-10">
            <span className="inline-block bg-[#F4E8D8] text-[#8F3822] border border-[#B5472D]/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
              {LOCATIONS.length} Key Neighborhood Hubs
            </span>
            <h2 className="text-3xl font-extrabold text-[#2B2F36] tracking-tight">
              Explore Locality-Specific Protection Guides
            </h2>
            <p className="mt-2 text-[#4B5563] text-sm leading-relaxed">
              Housing architecture differs markedly between western IT towers, villa townships, and older low-rise layouts. Select your zone for tailored recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.slug}`}
                className="group bg-[#FAFAFA] hover:bg-white rounded-2xl p-6 border border-gray-200/80 hover:border-[#B5472D]/40 shadow-2xs hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <h3 className="text-lg font-extrabold text-[#2B2F36] group-hover:text-[#8F3822] transition-colors">
                    {loc.area}
                  </h3>
                  <svg className="w-4 h-4 text-[#B5472D] shrink-0 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">{loc.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Neighboring Belts */}
      <section className="py-14 bg-[#FAFAFA] border-y border-gray-200/70">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-xs">
            <h2 className="text-2xl font-extrabold text-[#2B2F36] mb-3 tracking-tight">
              Additional Micro-Markets Across Hyderabad &amp; Secunderabad
            </h2>
            <p className="text-sm text-[#4B5563] mb-6 leading-relaxed">
              Beside our {LOCATIONS.length} primary hub guides above, technicians also visit nearby residential streets and gated enclaves including:
            </p>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm font-semibold text-[#2B2F36]">
              {EXTRA_SERVICE_LOCALITIES.map((locality) => (
                <li
                  key={locality}
                  className="px-3.5 py-2.5 rounded-xl bg-[#F4E8D8]/50 border border-[#B5472D]/15 text-center"
                >
                  {locality}
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#4B5563] mt-6">
              Outside these pockets?{" "}
              <Link href="/contact" className="text-[#8F3822] font-bold hover:underline">
                Send your location
              </Link>{" "}
              or call{" "}
              <a href={SITE.phoneHref} className="text-[#8F3822] font-bold hover:underline">
                {SITE.phoneDisplay}
              </a>{" "}
              to check technician routing.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Matrix */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-[#2B2F36] mb-6 tracking-tight">
            Confirmed Systems Fitted in Every Service Area
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200/80 hover:border-[#B5472D]/40 text-sm font-bold text-[#2B2F36] hover:text-[#8F3822] transition-colors"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title={`Need a Technician Visit in Your ${SITE.city} Neighborhood?`}
        subtitle={`Book an on-site inspection and sample review across ${SITE.serviceRegion}.`}
      />
    </>
  );
}
