import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { generateBreadcrumbSchema, generateBlogSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Choosing Safety Net Grades ${SITE.city}`,
  description: `Compare monofilament nylon vs knotted HDPE netting for Hyderabad apartments—covering UV exposure, balcony wind shear, and maintenance.`,
  path: "/blog/best-safety-nets-hyderabad",
  keywords: [
    "balcony net grade hyderabad",
    "hdpe vs nylon safety net",
    "hyderabad apartment balcony netting",
  ],
});

export default function BlogBestSafetyNetsPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Guides", url: `${SITE.url}/blog` },
    { name: "Choosing Safety Net Grades", url: `${SITE.url}/blog/best-safety-nets-hyderabad` },
  ]);
  const blog = generateBlogSchema({
    title: "Choosing Polymer Safety Net Grades for Hyderabad Wind & Sun",
    description: "Match low-visibility monofilament nylon and braided HDPE twine against balcony wind load, height, and sun exposure.",
    url: `${SITE.url}/blog/best-safety-nets-hyderabad`,
    datePublished: "2026-01-12",
    dateModified: "2026-01-12",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blog) }} />
      <Breadcrumb items={[{ name: "Guides", href: "/blog" }, { name: "Safety Net Grades", href: "/blog/best-safety-nets-hyderabad" }]} />

      <article className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="rounded-3xl bg-[#F4E8D8]/60 p-8 border border-[#B5472D]/20 mb-8">
            <span className="inline-block bg-[#B5472D] text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Material Selection
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#2B2F36] leading-tight tracking-tight mb-3">
              Choosing Polymer Safety Net Grades for Hyderabad Wind &amp; Sun
            </h1>
            <p className="text-xs font-semibold text-[#4B5563]">
              Published January 12, 2026 · 6 min read · {SITE.name} Technical Desk
            </p>
          </div>

          <div className="prose prose-gray max-w-none text-[#4B5563] prose-headings:font-extrabold prose-headings:text-[#2B2F36]">
            <p>
              Balcony architecture in {SITE.city} spans compact concrete recesses in legacy neighborhoods to twenty-floor wind corridors across Kondapur, Gachibowli, and Kokapet. Selecting an appropriate filament grade ensures your perimeter remains taut through scorching April afternoons and heavy monsoon gusts alike.
            </p>

            <h2>Core Solutions Across Residential Buildings</h2>
            <ul>
              <li>
                <Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link>: Floor-to-soffit containment stopping accidental drops of children, planters, or everyday objects.
              </li>
              <li>
                <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>: Splinter-free twisted cords enclosing railings and open interior stair balustrades.
              </li>
              <li>
                <Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>: Reinforced zero-gap side anchoring designed around agile indoor cats and dogs.
              </li>
              <li>
                <Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>: Fine anti-roosting screens keeping drying balconies and AC ledges sanitary.
              </li>
            </ul>

            <h2>How Twine Material Impacts Visibility vs. Grip</h2>
            <p>
              <strong>Monofilament nylon</strong> stays thin and almost translucent against bright sky views, making it popular on master-bedroom sit-outs facing landscaped courtyards. <strong>UV-stabilized knotted HDPE</strong> trades slightly thicker opaque strands for higher abrasion resistance along pet balconies and sun-drenched west parapets.
            </p>

            <h2>Inspect Physical Swatches Before Booking</h2>
            <p>
              Instead of guessing gauges from web photos, request a complimentary visit across any of our{" "}
              <Link href="/areas" className="text-[#8F3822] font-semibold">{SITE.serviceRegion} service corridors</Link>{" "}
              or reach our team via our{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] font-semibold">survey booking page</Link>.
            </p>
          </div>

          <div className="mt-10 p-6 bg-[#FAFAFA] rounded-2xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-extrabold text-[#2B2F36]">Want samples brought to your balcony?</p>
              <p className="text-xs text-[#4B5563]">Free measurements across {SITE.serviceRegion}.</p>
            </div>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-white font-bold rounded-xl shadow-xs transition-transform hover:scale-105 shrink-0"
              style={{ background: "linear-gradient(135deg, #B5472D 0%, #8F3822 100%)" }}
            >
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </article>

      <CTABanner />
    </>
  );
}
