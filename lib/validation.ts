import { SERVICES, LOCATIONS } from "@/lib/constants";

export const INDIA_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const OTHER_LOCALITY_OPTION = "Other Hyderabad/Secunderabad";

export const ALLOWED_LOCALITIES: readonly string[] = [
  ...LOCATIONS.map((l) => l.area),
  OTHER_LOCALITY_OPTION,
];

export interface LeadPayloadInput {
  name?: unknown;
  phone?: unknown;
  service?: unknown;
  locality?: unknown;
  apartment?: unknown;
  website?: unknown; // honeypot
}

export interface ValidatedLeadData {
  name: string;
  phone: string;
  serviceSlug: string;
  serviceTitle: string;
  locality: string;
  apartment: string;
}

export interface LeadValidationResult {
  valid: boolean;
  honeypotTriggered: boolean;
  error?: string;
  fieldErrors: Partial<Record<"name" | "phone" | "service" | "locality" | "apartment", string>>;
  data?: ValidatedLeadData;
}

export function validateLeadInput(input: LeadPayloadInput): LeadValidationResult {
  const honeypot = typeof input.website === "string" ? input.website.trim() : "";
  if (honeypot.length > 0) {
    return {
      valid: true,
      honeypotTriggered: true,
      fieldErrors: {},
    };
  }

  const fieldErrors: Partial<Record<"name" | "phone" | "service" | "locality" | "apartment", string>> = {};

  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    fieldErrors.name = "Name must be 100 characters or fewer.";
  }

  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  if (!INDIA_MOBILE_REGEX.test(phone)) {
    fieldErrors.phone = "Enter a valid 10-digit Indian mobile number starting with 6–9.";
  }

  const rawService = typeof input.service === "string" ? input.service.trim() : "";
  const matchedService = SERVICES.find(
    (s) => s.slug === rawService || s.title === rawService
  );
  if (!matchedService) {
    fieldErrors.service = "Please select one of our listed safety services.";
  }

  const rawLocality = typeof input.locality === "string" ? input.locality.trim() : "";
  const matchedLocality = ALLOWED_LOCALITIES.find((loc) => loc === rawLocality);
  if (!matchedLocality) {
    fieldErrors.locality = "Please select your Hyderabad or Secunderabad locality.";
  }

  const apartment = typeof input.apartment === "string" ? input.apartment.trim() : "";
  if (apartment.length > 120) {
    fieldErrors.apartment = "Apartment or community name must be 120 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0 || !matchedService || !matchedLocality) {
    return {
      valid: false,
      honeypotTriggered: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return {
    valid: true,
    honeypotTriggered: false,
    fieldErrors: {},
    data: {
      name,
      phone,
      serviceSlug: matchedService.slug,
      serviceTitle: matchedService.title,
      locality: matchedLocality,
      apartment,
    },
  };
}
