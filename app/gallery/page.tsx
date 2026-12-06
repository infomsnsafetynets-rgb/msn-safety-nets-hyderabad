import { SITE } from "@/lib/data/site";
import { HAS_VERIFIED_PROJECTS, COMPLETED_PROJECTS } from "@/lib/data/projects";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";
import GalleryGrid, { type GalleryPhotoItem } from "@/components/GalleryGrid";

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

const GALLERY_ITEMS: GalleryPhotoItem[] = [
  { id: 1, title: "Exterior Apartment Balcony Net", cat: "Balcony Safety Nets", path: "/images/msn-balcony-safety-net-hyderabad-6.webp", alt: "Exterior view of taut white apartment balcony safety netting spanning floor to ceiling" },
  { id: 2, title: "Night Skyline SS316 Invisible Grills", cat: "Balcony Invisible Grills", path: "/images/msn-invisible-grill-balcony-hyderabad-3.webp", alt: "Vertical SS316 marine steel balcony invisible grill cables framing an illuminated city skyline" },
  { id: 3, title: "Six-Rod Balcony Ceiling Cloth Hanger", cat: "Cloth Hangers", path: "/images/msn-cloth-hanger-hyderabad-2.webp", alt: "Six-rod stainless steel ceiling pulley cloth hanger fitted cleanly on an apartment balcony" },
  { id: 4, title: "Daylight Knotted Corridor Safety Net", cat: "Balcony Safety Nets", path: "/images/msn-balcony-safety-net-hyderabad-8.webp", alt: "Bright daylight knotted white safety mesh tensioned along a residential balcony rail" },
  { id: 5, title: "Balcony Invisible Grill + Cloth Hanger", cat: "Cloth Hangers", path: "/images/msn-balcony-grill-cloth-hanger-hyderabad-1.webp", alt: "Apartment balcony fitted with SS316 invisible grills and ceiling pulley cloth hanger rods" },
  { id: 6, title: "Apartment Vertical Duct Area Netting", cat: "Pigeon & Duct Nets", path: "/images/msn-duct-area-safety-net-hyderabad-1.webp", alt: "Multi-storey apartment vertical duct shaft enclosed seamlessly with pigeon exclusion netting" },
  { id: 7, title: "Full-Elevation Building Bird Netting", cat: "Pigeon & Duct Nets", path: "/images/msn-building-safety-net-hyderabad-1.webp", alt: "Entire multi-floor residential facade and AC ledges shielded with continuous bird safety mesh" },
  { id: 8, title: "Resident Operating Ceiling Cloth Hanger", cat: "Cloth Hangers", path: "/images/msn-cloth-hanger-hyderabad-3.webp", alt: "Homeowner hoisting stainless steel ceiling cloth hanger rods loaded with sarees and linens" },
  { id: 9, title: "Clear Interior Balcony Net Sightline", cat: "Balcony Safety Nets", path: "/images/msn-balcony-safety-net-hyderabad-7.webp", alt: "Looking outward from inside a residential balcony secured with tensioned safety mesh" },
  { id: 10, title: "Covered Veranda Pulley Cloth Hanger", cat: "Cloth Hangers", path: "/images/msn-cloth-hanger-hyderabad-1.webp", alt: "Ceiling-mounted stainless steel pulley drying rods installed along a covered veranda soffit" },
  { id: 11, title: "Twin-Bay Ceiling Cloth Hanger Setup", cat: "Cloth Hangers", path: "/images/msn-cloth-hanger-hyderabad-4.webp", alt: "Double ceiling cloth hanger sets aligned side by side for large family laundry loads" },
  { id: 12, title: "Parapet Anti-Bird Polycarbonate Spikes", cat: "Bird Spikes & Specialty", path: "/images/msn-bird-spikes-hyderabad-1.webp", alt: "Row of weather-stabilized polycarbonate bird spikes mounted along an apartment parapet wall" },
  { id: 13, title: "Bird Deterrent Spikes on Balcony Ledge", cat: "Bird Spikes & Specialty", path: "/images/msn-bird-spikes-hyderabad-2.webp", alt: "Close-up of polycarbonate anti-bird spikes keeping pigeons off exterior ledges" },
  { id: 14, title: "Outdoor Multi-Sport Turf Enclosure", cat: "Bird Spikes & Specialty", path: "/images/msn-sports-net-hyderabad-1.webp", alt: "Large outdoor turf play field enclosed with tall perimeter poles and overhead sports netting" },
  { id: 15, title: "Outdoor Cricket Practice Net Cage", cat: "Bird Spikes & Specialty", path: "/images/msn-cricket-practice-net-hyderabad-1.webp", alt: "Full-enclosed green sports practice cricket net frame installed over artificial turf" },
  { id: 16, title: "Monkey Protection Courtyard Netting", cat: "Bird Spikes & Specialty", path: "/images/msn-monkey-safety-net-hyderabad-1.webp", alt: "Heavy-duty overhead monkey exclusion safety net spanning an open residential setback" },
  { id: 17, title: "Balcony Fall Barrier Net", cat: "Balcony Safety Nets", path: "/images/msn-balcony-safety-net-hyderabad-1.webp", alt: "Translucent balcony fall barrier netting rigged tightly from rail to ceiling soffit" },
  { id: 18, title: "Upper-Floor Tensioned Mesh", cat: "Balcony Safety Nets", path: "/images/msn-balcony-safety-net-hyderabad-2.webp", alt: "Upper-floor concrete balcony enclosed seamlessly with fine copolymer safety netting" },
  { id: 19, title: "Copolymer Exterior Screen", cat: "Balcony Safety Nets", path: "/images/msn-balcony-safety-net-hyderabad-3.webp", alt: "Weather-stabilized copolymer netting fastened neatly along an apartment facade" },
  { id: 20, title: "Multi-Bay Apartment Rail Net", cat: "Children & Pet Nets", path: "/images/msn-balcony-safety-net-hyderabad-4.webp", alt: "Multi-bay open apartment parapet covered with high-tensile perimeter netting" },
  { id: 21, title: "Open Terrace Perimeter Netting", cat: "Balcony Safety Nets", path: "/images/msn-balcony-safety-net-hyderabad-5.webp", alt: "Wide terrace opening screened vertically with tensioned outdoor safety net" },
  { id: 22, title: "SS316 Balcony Cable Grills", cat: "Balcony Invisible Grills", path: "/images/msn-invisible-grill-balcony-hyderabad-1.webp", alt: "Architectural SS316 marine steel invisible grill cables lined up evenly across a balcony" },
  { id: 23, title: "Slim Track Balcony Grills", cat: "Balcony Invisible Grills", path: "/images/msn-invisible-grill-balcony-hyderabad-2.webp", alt: "Compact anodized track assembly holding vertical SS316 balcony invisible grill strands" },
  { id: 24, title: "Window Cable Protection Frame", cat: "Window Invisible Grills", path: "/images/msn-invisible-grill-window-hyderabad-1.webp", alt: "SS316 window invisible grill cables keeping open sliding glass bright and secure" },
  { id: 25, title: "Sliding Casement Window Grill", cat: "Window Invisible Grills", path: "/images/msn-invisible-grill-window-hyderabad-2.webp", alt: "Horizontal and vertical SS316 invisible grill spanning a tall bedroom window bay" },
  { id: 26, title: "Balcony Track & Anchor Detail", cat: "Balcony Invisible Grills", path: "/images/msn-invisible-grill-track-hyderabad-1.webp", alt: "Close-up of stainless steel anchor hardware and crisp aluminum invisible grill track alignment" },
  { id: 27, title: "Balcony Bird Exclusion Mesh", cat: "Pigeon & Duct Nets", path: "/images/msn-pigeon-safety-net-hyderabad-3.webp", alt: "Fine-gauge anti-bird screen preventing pigeons from entering an open utility veranda" },
  { id: 28, title: "Staircase & Mezzanine Child Net", cat: "Children & Pet Nets", path: "/images/msn-children-safety-net-hyderabad-1.webp", alt: "Smooth child protection safety mesh anchored along an apartment railing" },
  { id: 29, title: "Window Sill Child Barrier", cat: "Children & Pet Nets", path: "/images/msn-children-safety-net-hyderabad-2.webp", alt: "Tightly tensioned child barrier safety net mounted across a wide residential window" },
  { id: 30, title: "Indoor Cat & Pet Enclosure", cat: "Children & Pet Nets", path: "/images/msn-pet-safety-net-hyderabad-1.webp", alt: "Dense perimeter-laced pet balcony safety net protecting curious cats and small dogs" },
  { id: 31, title: "Panoramic Window SS316 Array", cat: "Window Invisible Grills", path: "/images/msn-invisible-grill-panoramic-hyderabad-1.webp", alt: "Panoramic floor-to-ceiling apartment window fitted with slim SS316 invisible grills" },
  { id: 32, title: "Zero-Gap Pigeon Control Screen", cat: "Pigeon & Duct Nets", path: "/images/msn-pigeon-safety-net-hyderabad-2.webp", alt: "Zero-gap perimeter bird netting stretched cleanly across an exterior apartment wall" },
  { id: 33, title: "AC Ledge & Utility Bird Net", cat: "Pigeon & Duct Nets", path: "/images/msn-pigeon-safety-net-hyderabad-1.webp", alt: "Pigeon barrier netting shielding utility balcony corners and split-AC condenser ledges" },
  { id: 34, title: "Field Fitting Crew on Site", cat: "Installation Team", path: "/images/msn-installation-team-hyderabad-1.webp", alt: "Installation technicians fastening border tension rope and perimeter hooks on a balcony" },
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
          <GalleryGrid items={GALLERY_ITEMS} />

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
