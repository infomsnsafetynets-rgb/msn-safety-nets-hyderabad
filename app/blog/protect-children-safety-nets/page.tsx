import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { generateBreadcrumbSchema, generateBlogSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Childproofing Balconies & Stairs`,
  description: `Home safety checklist for enclosing open balcony railings, internal duplex staircases, and sliding windows for toddlers in Hyderabad.`,
  path: "/blog/protect-children-safety-nets",
  keywords: [
    "duplex staircase net hyderabad",
    "toddler balcony barrier checklist",
    "child proof sliding windows",
  ],
});

export default function BlogProtectChildrenPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Guides", url: `${SITE.url}/blog` },
    { name: "Childproofing Homes", url: `${SITE.url}/blog/protect-children-safety-nets` },
  ]);
  const blog = generateBlogSchema({
    title: "Securing Duplex Stairwells, Windows & Balconies for Toddlers",
    description: "Checklist for closing vertical baluster spaces, low window sills, and balcony corners in multi-level residences.",
    url: `${SITE.url}/blog/protect-children-safety-nets`,
    datePublished: "2026-02-26",
    dateModified: "2026-02-26",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blog) }} />
      <Breadcrumb items={[{ name: "Guides", href: "/blog" }, { name: "Childproofing Checklist", href: "/blog/protect-children-safety-nets" }]} />

      <article className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="rounded-3xl bg-[#F4E8D8]/60 p-8 border border-[#B5472D]/20 mb-8">
            <span className="inline-block bg-[#B5472D] text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Family Protection
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#2B2F36] leading-tight tracking-tight mb-3">
              Securing Duplex Stairwells, Windows &amp; Balconies for Toddlers
            </h1>
            <p className="text-xs font-semibold text-[#4B5563]">
              Published February 26, 2026 · 5 min read · {SITE.name} Technical Desk
            </p>
          </div>

          <div className="prose prose-gray max-w-none text-[#4B5563] prose-headings:font-extrabold prose-headings:text-[#2B2F36]">
            <p>
              Once toddlers start walking and climbing, modern open-plan interiors present three easily overlooked zones: waist-high terrace railings, floating staircase voids, and low bedroom sills next to beds.
            </p>

            <h2>Three Blind Spots to Walk Through Room by Room</h2>
            <ul>
              <li>
                <strong>Horizontal Railing Footholds:</strong> Many steel balcony bars run horizontally like a step ladder. Fitting floor-to-soffit{" "}
                <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">children safety nets</Link>{" "}
                keeps curious climbers securely inside.
              </li>
              <li>
                <strong>Internal Duplex Landings:</strong> Sleek glass or thin rod balusters along upper stair corridors invite dropped toys and leaning; continuous tension panels lock gaps cleanly indoors.
              </li>
              <li>
                <strong>Low Sofa &amp; Window Sills:</strong> Keep sofas pulled away from unbarred panes, or mount slim{" "}
                <Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">window invisible grills</Link>{" "}
                for permanent passive peace of mind alongside active adult supervision.
              </li>
            </ul>

            <h2>Checking Substrate Strength Before Anchoring</h2>
            <p>
              Our {SITE.city} team anchors perimeter hardware into firm RCC walls, granite parapets, or structural frames rather than brittle cladding so edge ropes hold uniform tension year-round.
            </p>
          </div>

          <div className="mt-10 p-6 bg-[#FAFAFA] rounded-2xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-extrabold text-[#2B2F36]">Book a family safety walk-through</p>
              <p className="text-xs text-[#4B5563]">
                See <Link href="/areas" className="text-[#8F3822] hover:underline">all local coverage areas</Link> or schedule online.
              </p>
            </div>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-white font-bold rounded-xl shadow-xs transition-transform hover:scale-105 shrink-0"
              style={{ background: "linear-gradient(135deg, #B5472D 0%, #8F3822 100%)" }}
            >
              Book Inspection
            </Link>
          </div>
        </div>
      </article>

      <CTABanner />
    </>
  );
}
