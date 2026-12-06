import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/data/site";
import { getWarrantyLabel } from "@/lib/data/claims";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";
import FAQ from "@/components/FAQ";
import { generateBreadcrumbSchema, generateServiceSchema, generateFAQSchema } from "@/lib/schema";

interface ServicePageProps {
  title: string;
  slug: string;
  heroHeadline: string;
  heroSub: string;
  mainContent: React.ReactNode;
  faqs: { question: string; answer: string }[];
  relatedServices?: { title: string; slug: string }[];
  imagePath?: string;
  imageAlt?: string;
  imagePosition?: string;
}

export default function ServicePageTemplate({
  title,
  slug,
  heroHeadline,
  heroSub,
  mainContent,
  faqs,
  relatedServices = [],
  imagePath,
  imageAlt,
  imagePosition = "object-center",
}: ServicePageProps) {
  const canonicalUrl = `${SITE.url}/${slug}`;
  const warrantyTitle = getWarrantyLabel();
  const ldJsonNodes = [
    generateBreadcrumbSchema([
      { name: "Home", url: SITE.url },
      { name: title, url: canonicalUrl },
    ]),
    generateServiceSchema(title, canonicalUrl, heroSub),
    generateFAQSchema(faqs),
  ];

  return (
    <>
      {ldJsonNodes.map((node, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }}
        />
      ))}

      <Breadcrumb items={[{ name: title, href: `/${slug}` }]} />

      {/* Header showcase */}
      <section className="py-14 md:py-20 bg-[#2B2F36] text-white border-b border-black/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-block bg-[#F4E8D8] text-[#2B2F36] text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                  {SITE.city} Dispatch
                </span>
                <Link
                  href="/terms-and-conditions#warranty-terms"
                  className="inline-block bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors"
                >
                  {warrantyTitle}
                </Link>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 leading-tight tracking-tight">
                {heroHeadline}
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">{heroSub}</p>
              <div className="flex flex-col sm:flex-row gap-3.5">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 text-white font-bold text-base md:text-lg rounded-xl shadow-[0_8px_25px_rgba(181,71,45,0.35)] hover:scale-105 transition-all"
                  style={{ background: "linear-gradient(135deg, #B5472D, #8F3822)" }}
                  aria-label={`Dial ${SITE.phoneDisplay}`}
                >
                  Dial {SITE.phoneDisplay}
                </a>
                <Link
                  href="/contact#quote-form"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-[#2B2F36] hover:bg-[#F4E8D8] font-bold text-base md:text-lg rounded-xl transition-all"
                >
                  Book Home Survey
                </Link>
              </div>
            </div>

            {imagePath ? (
              <div className="rounded-3xl overflow-hidden aspect-[4/3] relative shadow-2xl border border-white/15">
                <Image
                  src={imagePath}
                  alt={imageAlt || `${title} installation in ${SITE.city}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-cover ${imagePosition}`}
                  loading="lazy"
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Detail Body & Sidebar */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 prose prose-gray prose-headings:font-heading prose-headings:font-extrabold prose-headings:text-[#2B2F36] prose-h2:text-2xl prose-h3:text-xl max-w-none text-gray-600">
              {mainContent}
            </div>

            <aside className="space-y-6">
              {relatedServices.length > 0 && (
                <nav aria-label="Alternative safety solutions" className="bg-[#FAFAFA] rounded-2xl p-5 border border-gray-200/80">
                  <h3 className="font-heading font-bold text-[#2B2F36] mb-3 text-sm uppercase tracking-wider">
                    Compare Options
                  </h3>
                  <div className="flex flex-col gap-2">
                    {relatedServices.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/${rel.slug}`}
                        className="flex items-center justify-between text-sm text-[#2B2F36] hover:text-[#B5472D] font-medium transition-colors"
                      >
                        <span>{rel.title}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    ))}
                  </div>
                </nav>
              )}

              <div className="bg-[#FAFAFA] rounded-2xl p-6 border border-gray-200 sticky top-24 shadow-xs">
                <span className="inline-block bg-[#F4E8D8] text-[#8F3822] text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md mb-2">
                  Complimentary Site Visit
                </span>
                <h3 className="font-heading font-bold text-[#2B2F36] text-lg mb-4">
                  Arrange Opening Measurements
                </h3>
                <div className="space-y-3">
                  <a
                    href={SITE.phoneHref}
                    className="flex items-center gap-3 w-full px-4 py-3 text-white font-bold rounded-xl transition-all justify-center shadow-md hover:scale-[1.02]"
                    style={{ background: "linear-gradient(135deg, #B5472D, #8F3822)" }}
                  >
                    Call {SITE.phoneDisplay}
                  </a>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 w-full px-4 py-3 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold rounded-xl transition-colors justify-center shadow-xs"
                  >
                    WhatsApp Photos
                  </a>
                </div>
                <div className="mt-4 space-y-2 border-t border-gray-200 pt-4 text-xs text-gray-600">
                  <p>· Measured opening area dimensions</p>
                  <p>· Physical sample grade checks</p>
                  <p>· Available across {SITE.serviceRegion}</p>
                  <p>
                    ·{" "}
                    <Link href="/terms-and-conditions#warranty-terms" className="text-[#8F3822] font-bold hover:underline">
                      {warrantyTitle} · Details
                    </Link>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FAQ items={faqs} title={`${title} — Homeowner Questions`} />
      <CTABanner />
    </>
  );
}
