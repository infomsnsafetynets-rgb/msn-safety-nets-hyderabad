import { SITE } from "@/lib/data/site";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Disclaimer & Safety Advisory`,
  description: `Operational care limits, adult supervision guidelines, and periodic checks for balcony safety nets and invisible grills in Hyderabad.`,
  path: "/disclaimer",
  keywords: [
    "balcony net safety advisory",
    "invisible grill usage disclaimer",
    "msn safety nets guidelines",
  ],
});

export default function DisclaimerPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Disclaimer", url: `${SITE.url}/disclaimer` },
  ]);

  const effectiveMonth = "December 2026";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Disclaimer", href: "/disclaimer" }]} />

      <section className="py-14 md:py-20 bg-[#2B2F36] text-white text-center border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#B5472D]/30 text-[#F4E8D8] border border-[#F4E8D8]/25 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Responsible Usage Notice
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Safety Disclaimer &amp; Care Advisory
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Practical care boundaries and periodic checkup advice for every family using balcony nets or SS316 invisible grills.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white p-6 sm:p-10 md:p-12 rounded-2xl shadow-2xs border border-gray-200 space-y-8 text-[#4B5563]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4E8D8] text-[#8F3822] text-xs sm:text-sm font-bold">
              <span>Effective: {effectiveMonth}</span>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                1. Secondary Protective Barrier Role
              </h2>
              <p className="leading-relaxed">
                Polymer safety netting and SS316 invisible grills fitted by <strong>{SITE.name}</strong> provide secondary physical containment to lower the risk of accidental falls through open spans. No passive barrier removes the need for direct adult supervision of toddlers, young children, or active pets near balcony railings and open windows.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                2. Load, Heat &amp; Surface Boundaries
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-[#2B2F36]">Avoid Hanging Weight:</strong> Never climb on netting, lean furniture ladders against invisible cables, or suspend wet carpets or swing hooks from perimeter borders.
                </li>
                <li>
                  <strong className="text-[#2B2F36]">Keep Heat Away:</strong> Diya flames, incense stoves, AC hot-air exhaust vents at point-blank distance, and barbecue grills can weaken synthetic HDPE or nylon twine.
                </li>
                <li>
                  <strong className="text-[#2B2F36]">Protect Against Blades:</strong> Inform exterior facade painters and window cleaners not to rest sharp metal scrapers against tensioned nylon lines or wire sheaths.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#2B2F36]">
                3. Routine Visual Checks
              </h2>
              <p className="leading-relaxed">
                Check wall hooks, corner ties, and cable tension visually every few months—especially after high wind storms or civil repair work around your flat. If any corner cord loosens or tears, call our helpline right away for re-tensioning.
              </p>
            </div>

            <div className="bg-[#F4E8D8]/60 p-6 rounded-2xl border border-[#B5472D]/20 space-y-3">
              <h3 className="text-lg font-extrabold text-[#2B2F36]">
                Book a Re-Tensioning or Anchor Inspection
              </h3>
              <p className="text-sm text-[#4B5563]">
                Reach our {SITE.city} technicians to inspect loosened cords, frayed mesh patches, or wire tension anywhere across {SITE.serviceRegion}.
              </p>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm shadow-xs transition-transform hover:scale-105"
                style={{ background: "linear-gradient(135deg, #B5472D 0%, #8F3822 100%)" }}
              >
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title={`Reliable Balcony Protection Across ${SITE.serviceRegion}`} />
    </>
  );
}
