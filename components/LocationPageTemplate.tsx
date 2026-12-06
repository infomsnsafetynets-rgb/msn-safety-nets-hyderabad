import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import { SITE, buildWhatsAppUrl } from "@/lib/data/site";
import { getWarrantyLabel } from "@/lib/data/claims";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";
import FAQ from "@/components/FAQ";
import { generateBreadcrumbSchema, generateFAQSchema, generateServiceSchema } from "@/lib/schema";

interface LocationPageTemplateProps {
  area: string;
  slug: string;
  heroEyebrow?: string;
  heroHeading?: string;
  heroSub?: string;
  solutionsHeading?: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
  content: React.ReactNode;
  faqs: { question: string; answer: string }[];
  imageSrc?: string;
  imageAlt?: string;
}

export default function LocationPageTemplate({
  area,
  slug,
  heroEyebrow,
  heroHeading,
  heroSub,
  solutionsHeading,
  ctaTitle,
  ctaSubtitle,
  content,
  faqs,
  imageSrc,
  imageAlt,
}: LocationPageTemplateProps) {
  const url = `${SITE.url}/${slug}`;
  const warrantyLabel = getWarrantyLabel();
  const ldNodes = [
    generateBreadcrumbSchema([
      { name: "Home", url: SITE.url },
      { name: "Service Areas", url: `${SITE.url}/areas` },
      { name: area, url },
    ]),
    generateServiceSchema(
      `${area} Balcony Protection & Grills`,
      url,
      heroSub ??
        `On-site polymer netting, toddler containment, pigeon screens, and SS316 stainless cable barriers fitted across ${area}.`
    ),
    generateFAQSchema(faqs),
  ];

  return (
    <>
      {ldNodes.map((node, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }}
        />
      ))}

      <Breadcrumb
        items={[
          { name: "Service Areas", href: "/areas" },
          { name: area, href: `/${slug}` },
        ]}
      />

      {/* Hero */}
      <section className="py-14 md:py-20 bg-[#2B2F36] text-white relative overflow-hidden border-b border-black/20">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-block bg-[#F4E8D8] text-[#2B2F36] text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                  {heroEyebrow ?? `${SITE.city} Service Area`}
                </span>
                <Link
                  href="/terms-and-conditions#warranty-terms"
                  className="inline-block bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors"
                >
                  {warrantyLabel}
                </Link>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 leading-tight tracking-tight">
                {heroHeading ?? `Safety Nets & Invisible Grills in ${area}`}
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed font-normal">
                {heroSub ??
                  `On-site balcony netting, child and pet barriers, pigeon mesh, and SS316 invisible grills across ${area}.`}
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3.5">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-white font-bold text-base rounded-xl shadow-[0_8px_25px_rgba(181,71,45,0.35)] hover:scale-105 transition-all"
                  style={{
                    background: "linear-gradient(135deg, #B5472D, #8F3822)",
                  }}
                  aria-label={`Dial ${SITE.phoneDisplay}`}
                >
                  Dial {SITE.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(`Hello ${SITE.name}, I would like to book a free measurement visit in ${area}, ${SITE.city}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold text-base rounded-xl shadow-md hover:scale-105 transition-all"
                >
                  WhatsApp Us
                </a>
                <Link
                  href="/contact#quote-form"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#2B2F36] hover:bg-[#F4E8D8] font-bold text-base rounded-xl transition-all"
                >
                  Book Site Visit
                </Link>
              </div>
            </div>
            {imageSrc ? (
              <div className="rounded-3xl overflow-hidden bg-white/5 aspect-[4/3] border border-white/15 shadow-xl">
                <Image
                  src={imageSrc}
                  alt={imageAlt ?? `Protective polymer balcony net and SS316 wire barrier fitted in ${area}`}
                  width={900}
                  height={675}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 prose prose-gray prose-headings:font-heading prose-headings:font-extrabold prose-headings:text-[#2B2F36] prose-h2:text-2xl prose-h3:text-xl max-w-none text-gray-600">
          {content}
          <div className="not-prose mt-10 pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4 text-sm">
            <Link href="/areas" className="text-[#8F3822] font-bold hover:underline">
              ← Browse all Hyderabad &amp; Secunderabad service areas
            </Link>
            <Link href="/contact#quote-form" className="text-[#8F3822] font-bold hover:underline">
              Schedule a survey in {area} →
            </Link>
          </div>
        </div>
      </section>

      {/* Services Strip */}
      <section className="py-12 bg-[#FAFAFA] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-heading text-xl font-bold text-[#2B2F36] mb-6 text-center tracking-tight">
            {solutionsHeading ?? `Services Available in ${area}`}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className="flex flex-col items-center justify-center p-3.5 bg-white rounded-xl border border-gray-200 hover:border-[#B5472D]/50 hover:bg-[#F4E8D8]/35 transition-all text-center text-xs font-bold text-[#2B2F36] hover:text-[#8F3822] shadow-xs"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQ items={faqs} title={`${area} Safety Questions`} />
      <CTABanner
        title={ctaTitle ?? `Schedule an On-Site Measurement in ${area}`}
        subtitle={
          ctaSubtitle ??
          `Field technicians visit ${area} apartments and villas across ${SITE.serviceRegion} with net and SS316 wire swatches.`
        }
      />
    </>
  );
}
