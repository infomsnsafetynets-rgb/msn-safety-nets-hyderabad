import Image from "next/image";
import { SITE } from "@/lib/data/site";
import { HAS_VERIFIED_PROJECTS, COMPLETED_PROJECTS } from "@/lib/data/projects";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `Safety Nets & Invisible Grills Gallery`,
  description: `Browse balcony safety nets, child and pet screens, pigeon exclusion mesh, and SS316 invisible grills fitted in Hyderabad & Secunderabad.`,
  path: "/gallery",
  keywords: [
    "balcony safety net photos hyderabad",
    "invisible grill visual gallery hyderabad",
    "pigeon netting installations secunderabad",
    "msn safety nets showcase",
  ],
});

const GALLERY_ITEMS = [
  { id: 1, title: "Balcony Fall Barrier Net", cat: "Balcony Safety Nets", path: "/images/mns-balcony-safety-net-hyderabad-1.webp", alt: "Translucent balcony fall barrier netting rigged tightly from rail to ceiling soffit" },
  { id: 2, title: "Upper-Floor Tensioned Mesh", cat: "Balcony Safety Nets", path: "/images/mns-balcony-safety-net-hyderabad-2.webp", alt: "Upper-floor concrete balcony enclosed seamlessly with fine copolymer safety netting" },
  { id: 3, title: "Copolymer Exterior Screen", cat: "Balcony Safety Nets", path: "/images/mns-balcony-safety-net-hyderabad-3.webp", alt: "Weather-stabilized copolymer netting fastened neatly along an apartment facade" },
  { id: 4, title: "Multi-Bay Apartment Rail Net", cat: "Children Safety Nets", path: "/images/mns-balcony-safety-net-hyderabad-4.webp", alt: "Multi-bay open apartment parapet covered with high-tensile perimeter netting" },
  { id: 5, title: "Open Terrace Perimeter Netting", cat: "Balcony Safety Nets", path: "/images/mns-balcony-safety-net-hyderabad-5.webp", alt: "Wide terrace opening screened vertically with tensioned outdoor safety net" },
  { id: 6, title: "SS316 Balcony Cable Grills", cat: "Balcony Invisible Grills", path: "/images/mns-invisible-grill-balcony-hyderabad-1.webp", alt: "Architectural SS316 marine steel invisible grill cables lined up evenly across a balcony" },
  { id: 7, title: "Slim Track Balcony Grills", cat: "Balcony Invisible Grills", path: "/images/mns-invisible-grill-balcony-hyderabad-2.webp", alt: "Compact anodized track assembly holding vertical SS316 balcony invisible grill strands" },
  { id: 8, title: "Window Cable Protection Frame", cat: "Window Invisible Grills", path: "/images/mns-invisible-grill-window-hyderabad-1.webp", alt: "SS316 window invisible grill cables keeping open sliding glass bright and secure" },
  { id: 9, title: "Sliding Casement Window Grill", cat: "Window Invisible Grills", path: "/images/mns-invisible-grill-window-hyderabad-2.webp", alt: "Horizontal and vertical SS316 invisible grill spanning a tall bedroom window bay" },
  { id: 10, title: "Balcony Track & Anchor Detail", cat: "Invisible Grills", path: "/images/mns-invisible-grill-track-hyderabad-1.webp", alt: "Close-up of stainless steel anchor hardware and crisp aluminum invisible grill track alignment" },
  { id: 11, title: "Balcony Bird Exclusion Mesh", cat: "Pigeon Safety Nets", path: "/images/mns-pigeon-safety-net-hyderabad-3.webp", alt: "Fine-gauge anti-bird screen preventing pigeons from entering an open utility veranda" },
  { id: 12, title: "Staircase & Mezzanine Child Net", cat: "Children Safety Nets", path: "/images/mns-children-safety-net-hyderabad-1.webp", alt: "Smooth child protection safety mesh anchored along an apartment railing" },
  { id: 13, title: "Window Sill Child Barrier", cat: "Children Safety Nets", path: "/images/mns-children-safety-net-hyderabad-2.webp", alt: "Tightly tensioned child barrier safety net mounted across a wide residential window" },
  { id: 14, title: "Indoor Cat & Pet Enclosure", cat: "Pet Safety Nets", path: "/images/mns-pet-safety-net-hyderabad-1.webp", alt: "Dense perimeter-laced pet balcony safety net protecting curious cats and small dogs" },
  { id: 15, title: "Panoramic Window SS316 Array", cat: "Window Invisible Grills", path: "/images/mns-invisible-grill-panoramic-hyderabad-1.webp", alt: "Panoramic floor-to-ceiling apartment window fitted with slim SS316 invisible grills" },
  { id: 16, title: "Zero-Gap Pigeon Control Screen", cat: "Pigeon Safety Nets", path: "/images/mns-pigeon-safety-net-hyderabad-2.webp", alt: "Zero-gap perimeter bird netting stretched cleanly across an exterior apartment wall" },
  { id: 17, title: "AC Ledge & Utility Bird Net", cat: "Pigeon Safety Nets", path: "/images/mns-pigeon-safety-net-hyderabad-1.webp", alt: "Pigeon barrier netting shielding utility balcony corners and split-AC condenser ledges" },
  { id: 18, title: "Field Fitting Crew on Site", cat: "Installation Team", path: "/images/mns-installation-team-hyderabad-1.webp", alt: "Installation technicians fastening border tension rope and perimeter hooks on a balcony" },
];

export default function GalleryPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "Gallery", url: `${SITE.url}/gallery` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "Gallery", href: "/gallery" }]} />

      <section className="py-16 md:py-22 bg-[#2B2F36] text-white text-center border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4">
          <span className="inline-block bg-[#B5472D]/30 text-[#F4E8D8] border border-[#F4E8D8]/25 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Visual Reference Library
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Finished Fitment Styles &amp; Hardware Profiles
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Inspect how tensioned copolymer safety nets and 2mm SS316 invisible grills sit cleanly against balconies, AC ledges, and wide residential windows across {SITE.serviceRegion}.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#B5472D]/35"
              >
                <div className="relative aspect-[4/3] w-full bg-gray-100">
                  <Image
                    src={item.path}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                </div>
                <div className="border-t border-gray-100 px-5 py-4">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#8F3822] bg-[#F4E8D8] px-2.5 py-0.5 rounded-full mb-1.5">
                    {item.cat}
                  </span>
                  <p className="text-sm font-extrabold text-[#2B2F36]">{item.title}</p>
                </div>
              </div>
            ))}
          </div>

          {HAS_VERIFIED_PROJECTS && COMPLETED_PROJECTS.length > 0 && (
            <div className="pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-extrabold text-[#2B2F36] mb-6">
                Before &amp; After Project Comparisons
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {COMPLETED_PROJECTS.map((proj) => (
                  <div key={proj.id} className="bg-white rounded-2xl p-5 border border-gray-200">
                    <p className="text-sm font-bold text-[#8F3822]">{proj.locality}</p>
                    <h3 className="text-lg font-extrabold text-[#2B2F36] mb-2">{proj.title}</h3>
                    <p className="text-sm text-[#4B5563]">{proj.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CTABanner
        title="Compare Real Samples Against Your Balcony View"
        subtitle={`Book a free technician visit in ${SITE.serviceRegion} with copolymer net coils and SS316 cable swatches.`}
      />
    </>
  );
}
