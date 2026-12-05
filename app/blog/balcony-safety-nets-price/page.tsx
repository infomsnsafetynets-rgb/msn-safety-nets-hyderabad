import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { generateBreadcrumbSchema, generateBlogSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Balcony Safety Net Cost Factors`,
  description: `Learn what shapes square-foot balcony safety net quotes in Hyderabad: elevation height, twine gauge, mesh spacing, and substrate anchoring.`,
  path: "/blog/balcony-safety-nets-price",
  keywords: [
    "balcony net cost estimation hyderabad",
    "safety net quote calculation",
    "hyderabad balcony survey free",
  ],
});

export default function BlogPricingFactorsPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Guides", url: `${SITE.url}/blog` },
    { name: "Quotation Factors", url: `${SITE.url}/blog/balcony-safety-nets-price` },
  ]);
  const blog = generateBlogSchema({
    title: "What Shapes an Itemized Safety Net Quotation in Hyderabad",
    description: "Understand how open elevation height, mesh aperture spacing, corner turns, and concrete anchor points shape transparent quotes.",
    url: `${SITE.url}/blog/balcony-safety-nets-price`,
    datePublished: "2026-02-04",
    dateModified: "2026-02-04",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blog) }} />
      <Breadcrumb items={[{ name: "Guides", href: "/blog" }, { name: "Quotation Factors", href: "/blog/balcony-safety-nets-price" }]} />

      <article className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="rounded-3xl bg-[#F4E8D8]/60 p-8 border border-[#B5472D]/20 mb-8">
            <span className="inline-block bg-[#B5472D] text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Transparent Quoting
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#2B2F36] leading-tight tracking-tight mb-3">
              What Shapes an Itemized Safety Net Quotation in Hyderabad
            </h1>
            <p className="text-xs font-semibold text-[#4B5563]">
              Published February 4, 2026 · 5 min read · {SITE.name} Technical Desk
            </p>
          </div>

          <div className="prose prose-gray max-w-none text-[#4B5563] prose-headings:font-extrabold prose-headings:text-[#2B2F36]">
            <p>
              Over-the-phone flat quotes often hide thin twine swaps or skip hard-to-reach return corners until work begins. A proper square-foot quote across {SITE.serviceRegion} weighs four straightforward measurements checked on site:
            </p>

            <ol>
              <li>
                <strong>Exact Span &amp; Drop Geometry:</strong> Technicians measure linear balcony frontage multiplied by ceiling-to-parapet drop, adding curved returns or L-shaped utility bays separately.
              </li>
              <li>
                <strong>Polymer Gauge &amp; UV Formulation:</strong> Heavy-duty knotted HDPE chosen for{" "}
                <Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">pet safety enclosures</Link>{" "}
                carries denser raw polymer weight than light monofilament nylon used for unobstructed views.
              </li>
              <li>
                <strong>Diamond Aperture Spacing:</strong> Tight small-bird or kitten apertures pack extra knot density per square foot compared with standard toddler fall nets.
              </li>
              <li>
                <strong>Mounting Substrate &amp; Fasteners:</strong> Drilling into smooth vitrified facade tiles, metal hand-rails, or curved soffits dictates stainless hook count and perimeter border cordage.
              </li>
            </ol>

            <h2>Written Sign-Off Before Drilling Starts</h2>
            <p>
              Our field technician measures every bay cleanly, lets you verify total square footage and sample grade on site, and confirms the all-inclusive price before lifting a drill. Explore our{" "}
              <Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">balcony netting service</Link>{" "}
              or browse <Link href="/areas" className="text-[#8F3822] font-semibold">all local service areas</Link>.
            </p>
          </div>

          <div className="mt-10 p-6 bg-[#FAFAFA] rounded-2xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-extrabold text-[#2B2F36]">Book a zero-obligation laser measurement</p>
              <p className="text-xs text-[#4B5563]">Direct dispatch across {SITE.serviceRegion}.</p>
            </div>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-white font-bold rounded-xl shadow-xs transition-transform hover:scale-105 shrink-0"
              style={{ background: "linear-gradient(135deg, #B5472D 0%, #8F3822 100%)" }}
            >
              Request Quote
            </Link>
          </div>
        </div>
      </article>

      <CTABanner />
    </>
  );
}
