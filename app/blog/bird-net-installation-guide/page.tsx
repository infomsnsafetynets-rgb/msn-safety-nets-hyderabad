import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import { generateBreadcrumbSchema, generateBlogSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Pigeon & AC Ledge Netting Guide`,
  description: `Stop pigeons nesting behind outdoor AC condensers and utility washers in Hyderabad using zero-gap UV-treated anti-bird safety netting.`,
  path: "/blog/bird-net-installation-guide",
  keywords: [
    "ac ledge pigeon net hyderabad",
    "utility balcony bird netting",
    "humane pigeon barrier tips",
  ],
});

export default function BlogBirdNetGuidePage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Guides", url: `${SITE.url}/blog` },
    { name: "Pigeon & AC Ledge Netting", url: `${SITE.url}/blog/bird-net-installation-guide` },
  ]);
  const blog = generateBlogSchema({
    title: "Humane Pigeon & AC Ledge Netting for Clean Utility Balconies",
    description: "How zero-gap tension cords stop pigeons from nesting behind laundry machines and split-AC condensers.",
    url: `${SITE.url}/blog/bird-net-installation-guide`,
    datePublished: "2026-03-08",
    dateModified: "2026-03-08",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blog) }} />
      <Breadcrumb items={[{ name: "Guides", href: "/blog" }, { name: "Pigeon & AC Ledge Netting", href: "/blog/bird-net-installation-guide" }]} />

      <article className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="rounded-3xl bg-[#F4E8D8]/60 p-8 border border-[#B5472D]/20 mb-8">
            <span className="inline-block bg-[#B5472D] text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Utility &amp; Bird Hygiene
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#2B2F36] leading-tight tracking-tight mb-3">
              Humane Pigeon &amp; AC Ledge Netting for Clean Utility Balconies
            </h1>
            <p className="text-xs font-semibold text-[#4B5563]">
              Published March 8, 2026 · 5 min read · {SITE.name} Technical Desk
            </p>
          </div>

          <div className="prose prose-gray max-w-none text-[#4B5563] prose-headings:font-extrabold prose-headings:text-[#2B2F36]">
            <p>
              Utility ducts housing washing machines, gas manifolds, and split-AC condensers become prime nesting shelters once pigeons spot an unsealed ledge. Leaving gaps unchecked clogs drain pipes and coats railings in corrosive waste.
            </p>

            <h2>Sealing Around Pipes Without Restricting Airflow</h2>
            <p>
              Unlike rigid aluminum louver sheets that trap hot condenser exhaust inside shafts, dedicated{" "}
              <Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">pigeon safety netting</Link>{" "}
              lets warm compressor air vent naturally while keeping birds cleanly out.
            </p>

            <h2>Three Details That Keep Anti-Bird Screens Effective</h2>
            <ul>
              <li>
                <strong>Drum-Tight Tension Cords:</strong> Slack loops invite birds to land and push upward; continuous steel border lacing holds panes crisp and flat.
              </li>
              <li>
                <strong>Drain &amp; Copper Sleeve Cutouts:</strong> Technicians tailor neat tie-ins directly around copper AC lines so pigeons cannot squeeze behind corner pipes.
              </li>
              <li>
                <strong>Simple Unhook Service Flaps:</strong> Where condenser maintenance requires quick arm access, ask our crew for releasable fastener corners.
              </li>
            </ul>

            <p>
              Need pigeon control alongside{" "}
              <Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">family balcony netting</Link>? Check{" "}
              <Link href="/areas" className="text-[#8F3822] font-semibold">your Hyderabad locality</Link>{" "}
              or schedule an inspection directly.
            </p>
          </div>

          <div className="mt-10 p-6 bg-[#FAFAFA] rounded-2xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-extrabold text-[#2B2F36]">Reclaim clean utility &amp; AC ledges</p>
              <p className="text-xs text-[#4B5563]">
                Book a visit via <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">our contact form</Link>.
              </p>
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
