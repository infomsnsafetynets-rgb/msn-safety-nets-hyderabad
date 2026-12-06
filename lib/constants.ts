import { SITE } from "./data/site";
import { getWarrantyLabel } from "./data/claims";

export { SITE_URL, SITE as BUSINESS } from "./data/site";

// Confirmed services (10 offerings)
export const SERVICES = [
  {
    slug: "balcony-safety-nets",
    title: "Balcony Safety Nets",
    category: "Safety Nets",
    shortDesc:
      "UV-treated nylon and HDPE mesh tensioned across open apartment railings so sunlight and breeze stay welcome while drop hazards are blocked.",
    icon: "balcony",
    keywords: ["balcony safety nets hyderabad", "apartment balcony netting", "balcony protection mesh"],
  },
  {
    slug: "children-safety-nets",
    title: "Children Safety Nets",
    category: "Safety Nets",
    shortDesc:
      "Close-spaced mesh barriers fitted along balcony parapets, duplex staircases, and upper landings so toddlers explore home spaces safely.",
    icon: "children",
    keywords: ["children safety nets hyderabad", "staircase child net", "toddler balcony barrier"],
  },
  {
    slug: "pet-safety-nets",
    title: "Pet Safety Nets",
    category: "Safety Nets",
    shortDesc:
      "Four-edge sealed balcony and window enclosures tailored for curious indoor cats and small dogs in multi-storey homes.",
    icon: "pet",
    keywords: ["pet safety nets hyderabad", "cat balcony netting", "dog window protection"],
  },
  {
    slug: "pigeon-safety-nets",
    title: "Pigeon Safety Nets",
    category: "Safety Nets",
    shortDesc:
      "Humane bird-blocking mesh for sit-outs, utility wash areas, windows, and AC compressor ledges to stop nesting and droppings.",
    icon: "pigeon",
    keywords: ["pigeon safety nets hyderabad", "anti bird balcony mesh", "ac ledge bird net"],
  },
  {
    slug: "balcony-invisible-grills",
    title: "Balcony Invisible Grills",
    category: "Invisible Grills",
    shortDesc:
      "Marine-grade SS316 stainless steel wires anchored inside sleek aluminum tracks for clear balcony views without bulky iron bars.",
    icon: "grill",
    keywords: ["balcony invisible grills hyderabad", "ss316 balcony cable grill", "clear view balcony grill"],
  },
  {
    slug: "window-invisible-grills",
    title: "Window Invisible Grills",
    category: "Invisible Grills",
    shortDesc:
      "Slim nylon-wrapped SS316 cables fitted neatly beside sliding and casement windows so rooms remain airy and bright.",
    icon: "window",
    keywords: ["window invisible grills hyderabad", "ss316 window safety wires", "sliding window grill"],
  },
  {
    slug: "cloth-hangers",
    title: "Cloth Hangers",
    category: "Utility Solutions",
    shortDesc:
      "Ceiling-mounted stainless steel pulley cloth drying hangers with independent rod controls that free up balcony floor space.",
    icon: "hanger",
    keywords: ["cloth hangers hyderabad", "ceiling cloth drying hanger", "pulley cloth hanger balcony"],
  },
  {
    slug: "pigeon-bird-spikes",
    title: "Pigeon Bird Spikes",
    category: "Bird & Sports Solutions",
    shortDesc:
      "Weather-resistant polycarbonate and stainless bird deterrent spikes for parapet ledges, AC canopies, and window sills.",
    icon: "spikes",
    keywords: ["pigeon bird spikes hyderabad", "anti bird spikes terrace ledge", "ac canopy bird spikes"],
  },
  {
    slug: "sports-nets",
    title: "Sports Nets",
    category: "Bird & Sports Solutions",
    shortDesc:
      "High-impact braided HDPE boundary and overhead enclosure netting for apartment multi-sport courts, schools, and rooftops.",
    icon: "sports",
    keywords: ["sports nets hyderabad", "terrace sports netting", "court boundary ball stop net"],
  },
  {
    slug: "cricket-practice-nets",
    title: "Cricket Practice Nets",
    category: "Bird & Sports Solutions",
    shortDesc:
      "Knotted UV-treated box cricket and batting practice net cages rigged neatly for turf grounds, academies, and terraces.",
    icon: "cricket",
    keywords: ["cricket practice nets hyderabad", "box cricket net installation", "turf cricket cage net"],
  },
] as const;

// 17 service areas in Hyderabad & Secunderabad (SERVICE AREAS only, never branches or offices)
export const LOCATIONS = [
  {
    slug: "safety-nets-kharmanghat",
    area: "Kharmanghat",
    desc: "Balcony safety nets, pigeon netting, SS316 invisible grills, and ceiling cloth hangers across Kharmanghat & East Hyderabad.",
  },
  {
    slug: "safety-nets-gachibowli",
    area: "Gachibowli",
    desc: "High-rise balcony netting, SS316 invisible grills, and pigeon mesh fitted across residential towers in Gachibowli.",
  },
  {
    slug: "safety-nets-madhapur",
    area: "Madhapur",
    desc: "Utility pigeon barriers, balcony nets, and window invisible grills for apartments across Madhapur.",
  },
  {
    slug: "safety-nets-kondapur",
    area: "Kondapur",
    desc: "Child-safe balcony netting, duplex stair nets, and invisible grills for family residences in Kondapur.",
  },
  {
    slug: "safety-nets-kukatpally",
    area: "Kukatpally",
    desc: "Balcony fall protection, pigeon mesh, and window cable grills for apartments and independent homes in Kukatpally.",
  },
  {
    slug: "safety-nets-miyapur",
    area: "Miyapur",
    desc: "Full-height balcony nets, pet safety enclosures, and invisible grills across residential complexes in Miyapur.",
  },
  {
    slug: "safety-nets-manikonda",
    area: "Manikonda",
    desc: "Custom-angled balcony nets, pet protection mesh, and SS316 grills for homes across Manikonda.",
  },
  {
    slug: "safety-nets-nizampet",
    area: "Nizampet",
    desc: "Pigeon control nets, corridor child barriers, and balcony safety netting across Nizampet blocks.",
  },
  {
    slug: "safety-nets-bachupally",
    area: "Bachupally",
    desc: "Wind-taut balcony netting, pet mesh, and SS316 invisible grills for expanding apartments in Bachupally.",
  },
  {
    slug: "safety-nets-banjara-hills",
    area: "Banjara Hills",
    desc: "Low-visibility SS316 balcony and window invisible grills alongside discreet netting in Banjara Hills.",
  },
  {
    slug: "safety-nets-jubilee-hills",
    area: "Jubilee Hills",
    desc: "Bespoke invisible grills and terrace safety netting for villas and duplex homes in Jubilee Hills.",
  },
  {
    slug: "safety-nets-kokapet",
    area: "Kokapet",
    desc: "SS316 balcony and window invisible grills plus glass-railing safety nets for high-rise homes in Kokapet.",
  },
  {
    slug: "safety-nets-secunderabad",
    area: "Secunderabad",
    desc: "Veranda pigeon nets, balcony safety mesh, and SS316 cable grills serving Secunderabad localities.",
  },
  {
    slug: "safety-nets-kompally",
    area: "Kompally",
    desc: "Duplex terrace netting, gated villa balcony nets, pigeon mesh, and SS316 invisible grills in Kompally.",
  },
  {
    slug: "safety-nets-uppal",
    area: "Uppal",
    desc: "Balcony fall protection, utility pigeon screens, ceiling cloth hangers, and window grills across Uppal.",
  },
  {
    slug: "safety-nets-hitec-city",
    area: "HITEC City",
    desc: "High-rise balcony safety nets, SS316 invisible grills, and pet barriers for apartments in HITEC City.",
  },
  {
    slug: "safety-nets-begumpet",
    area: "Begumpet",
    desc: "Balcony safety netting, veranda pigeon exclusion, and SS316 cable grills for homes in Begumpet.",
  },
] as const;

export const EXTRA_SERVICE_LOCALITIES = [
  "Nallagandla",
  "Tellapur",
  "Chandanagar",
  "Ameerpet",
  "Somajiguda",
  "Attapur",
  "Tolichowki",
  "LB Nagar",
  "Sainikpuri",
  "Alwal",
] as const;

export const FAQS = [
  {
    question: "How does your free on-site inspection and measurement workflow work?",
    answer:
      "Once you call or message us, our technician visits your flat or house in Hyderabad or Secunderabad with net and SS316 cable samples. We measure every balcony, window, or staircase span accurately, confirm where anchors will sit, and hand you an itemized square-foot quote before any work is scheduled.",
  },
  {
    question: "How long does a typical installation take from start to finish?",
    answer:
      "Fitting a standard apartment balcony net or pigeon screen usually wraps up within a couple of hours depending on opening width and anchor surface. Multi-balcony invisible grill setups take longer because aluminum tracks are aligned, drilled, and tensioned wire by wire.",
  },
  {
    question: "Do apartment associations and RWAs in Hyderabad allow safety nets and invisible grills?",
    answer:
      "Yes, most gated communities permit UV-stabilized transparent nets and slim SS316 invisible grills because they keep exterior elevations uniform and avoid heavy iron welding. Still, checking your society's facade guidelines before booking helps avoid any last-minute delays.",
  },
  {
    question: "How do I clean and maintain safety nets or invisible grills over time?",
    answer:
      "Both systems need very little upkeep. Nylon or HDPE netting can be rinsed gently with water or dusted with a soft brush, while nylon-coated SS316 invisible grill cables wipe clean easily with a damp microfiber cloth.",
  },
  {
    question: "What separates SS316 invisible grills from traditional iron bars?",
    answer:
      "Unlike bulky mild-steel bars that block natural daylight and need periodic repainting, SS316 invisible grills use slim marine-grade stainless steel wires inside narrow aluminum tracks—resisting monsoon rust while keeping views open.",
  },
  {
    question: "Are balcony nets and pet nets safe for cats, small dogs, and toddlers?",
    answer:
      "Yes. We anchor child and pet nets along all four edges with tight border ropes so there are no loose gaps for kittens to slip under or toddlers to push aside.",
  },
  {
    question: "How are quotes calculated before installation begins?",
    answer:
      "Every quote depends on measured square footage, chosen twine or cable thickness, and masonry or railing access. You receive an itemized estimate after the free site survey with no surprise additions.",
  },
  {
    question: `What warranty coverage comes with ${SITE.name} installations?`,
    answer: `Installations carry a ${getWarrantyLabel()}. Specific coverage details vary by material grade and are reviewed openly during your site visit and written quotation.`,
  },
] as const;

// Brand-new 4-Pillar Fitment Standard framework for WhyChooseUs
export const FITMENT_PILLARS = [
  {
    code: "01",
    title: "Exact Opening Measurement",
    detail:
      "No flat phone guesswork—our technician measures every corner, ceiling drop, and railing return in person before quoting.",
  },
  {
    code: "02",
    title: "Weather-Ready Polymers & SS316",
    detail:
      "We bring UV-stabilized nylon, knotted HDPE, and marine-grade SS316 cable samples straight to your home so you pick the right grade.",
  },
  {
    code: "03",
    title: "Tidy Drilling & Solid Anchors",
    detail:
      "Fasteners sit firmly in concrete beams and structural frames rather than weak plaster or glass panels, leaving balconies clean.",
  },
  {
    code: "04",
    title: "Hyderabad & Secunderabad Coverage",
    detail:
      "From West Hyderabad high-rises to North and East residential belts, our team schedules visits directly across 17 service zones.",
  },
] as const;

export const WORK_STEPS = [
  {
    step: "01",
    title: "Book a Site Visit",
    desc: `Call or message ${SITE.phoneDisplay} to share which balconies, windows, or ledges need coverage.`,
  },
  {
    step: "02",
    title: "On-Site Sample & Measure",
    desc: "Our technician measures each opening, checks mounting surfaces, and shares an itemized quote.",
  },
  {
    step: "03",
    title: "Clean Fitment & Tensioning",
    desc: "Hardware is anchored neatly into structural concrete or framing and laced or tensioned evenly.",
  },
  {
    step: "04",
    title: "Joint Handover Check",
    desc: "We inspect anchor firmness and tension together with you before completing the visit.",
  },
] as const;
