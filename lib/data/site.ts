// Confirmed brand spelling: MSN Safety Nets
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://msnsafetynets.in";

export const SITE = {
  name: "MSN Safety Nets",
  shortName: "MSN",
  phone: "9963878733",
  phoneDisplay: "+91 99638 78733",
  phoneHref: "tel:+919963878733",
  whatsappBase: "https://wa.me/919963878733",
  whatsapp:
    "https://wa.me/919963878733?text=Hello%20MSN%20Safety%20Nets%2C%20I%20would%20like%20to%20book%20a%20free%20measurement%20visit%20in%20Hyderabad.",
  email: "info.msnsafetynets@gmail.com",
  emailHref: "mailto:info.msnsafetynets@gmail.com",
  streetAddress: "Kharmanghat",
  address: "Kharmanghat, Hyderabad, Telangana",
  city: "Hyderabad",
  state: "Telangana",
  country: "IN",
  serviceRegion: "Hyderabad & Secunderabad, Telangana",
  SITE_URL,
  url: SITE_URL,
  // Client confirmed: no Google Business Profile link currently available
  gbpUrl: null as string | null,
  // [CONFIRM WITH CLIENT] business hours; hidden until confirmed
  hours: null as string | null,
  description:
    "MSN Safety Nets fits balcony netting, child and pet barrier mesh, pigeon exclusion nets, ceiling cloth hangers, and SS316 invisible grills across Hyderabad and Secunderabad.",
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ??
    `Hello ${SITE.name}, I would like to book a free measurement visit in Hyderabad.`;
  return `${SITE.whatsappBase}?text=${encodeURIComponent(message)}`;
}
