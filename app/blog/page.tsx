import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Balcony Safety & Grill Guides Hyderabad`,
  description: `Homeowner guides covering mesh thickness, SS316 invisible grill care, childproofing stairs, RWA rules, and pigeon nets in Hyderabad.`,
  path: "/blog",
  keywords: [
    "hyderabad balcony netting guides",
    "invisible grill homeowner checklist",
    "rwa safety net rules hyderabad",
    "pigeon balcony prevention tips",
  ],
});

const ARTICLES = [
  {
    slug: "best-safety-nets-hyderabad",
    category: "Material Selection",
    title: "Choosing Polymer Safety Net Grades for Hyderabad Wind & Sun",
    date: "2026-01-12",
    summary: "Match low-visibility monofilament nylon and braided HDPE twine against balcony wind load, height, and sun exposure.",
    readTime: "6 min",
  },
  {
    slug: "invisible-grills-vs-traditional",
    category: "Comparison",
    title: "Marine SS316 Invisible Grills vs. Welded Iron Grilles in Flats",
    date: "2026-01-24",
    summary: "Compare RWA elevation compliance, daylight retention, monsoon rust upkeep, and emergency escape speed.",
    readTime: "5 min",
  },
  {
    slug: "balcony-safety-nets-price",
    category: "Estimation",
    title: "What Shapes an Itemized Safety Net Quotation in Hyderabad",
    date: "2026-02-04",
    summary: "Understand how open elevation height, mesh aperture spacing, corner turns, and concrete anchor points shape transparent quotes.",
    readTime: "5 min",
  },
  {
    slug: "benefits-of-invisible-grills",
    category: "Architectural Grills",
    title: "Why High-Rise Apartment Residents Prefer SS316 Invisible Grills",
    date: "2026-02-15",
    summary: "Examine 2mm nylon-coated stainless steel tension engineering, wind stability, and child gap spacing.",
    readTime: "5 min",
  },
  {
    slug: "protect-children-safety-nets",
    category: "Family Safety",
    title: "Securing Duplex Stairwells, Windows & Balconies for Toddlers",
    date: "2026-02-26",
    summary: "Checklist for closing vertical baluster spaces, low window sills, and balcony corners in multi-level residences.",
    readTime: "5 min",
  },
  {
    slug: "bird-net-installation-guide",
    category: "Bird Control",
    title: "Humane Pigeon & AC Ledge Netting for Clean Utility Balconies",
    date: "2026-03-08",
    summary: "How zero-gap tension cords stop pigeons from nesting behind laundry machines and split-AC condensers.",
    readTime: "5 min",
  },
];

export default function BlogIndexPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Guides", url: `${SITE.url}/blog` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Safety Guides", href: "/blog" }]} />

      <section className="py-16 md:py-20 bg-[#2B2F36] text-white text-center border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#B5472D]/30 text-[#F4E8D8] border border-[#F4E8D8]/25 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Homeowner Reading Room
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Practical Guides to Safer {SITE.city} Balconies
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Straightforward engineering notes from {SITE.name} covering mesh longevity, SS316 cable care, society permissions, and site dimensioning.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARTICLES.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between bg-[#FAFAFA] hover:bg-white rounded-2xl border border-gray-200/90 p-6 shadow-2xs hover:shadow-lg hover:-translate-y-1 hover:border-[#B5472D]/40 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-block bg-[#F4E8D8] text-[#8F3822] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-[#4B5563] font-medium">{post.readTime}</span>
                  </div>
                  <h2 className="font-extrabold text-[#2B2F36] text-lg leading-snug mb-2.5 group-hover:text-[#8F3822] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-[#4B5563] text-sm leading-relaxed">{post.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200/70 flex items-center justify-between text-xs font-bold text-[#8F3822]">
                  <span>
                    {new Date(post.date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <span>Read Article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Want Hardware Samples Checked On Site?"
        subtitle={`Book a complimentary home survey across ${SITE.serviceRegion} to inspect net coils and SS316 cable samples firsthand.`}
      />
    </>
  );
}
