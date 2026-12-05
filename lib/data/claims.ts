export const CLAIMS = {
  warrantyYears: 10,
  // [CONFIRM WITH CLIENT] detailed written warranty terms & exclusions per material
  warrantyTermsConfirmed: false,
  warrantyTerms: null as string | null,
  warrantyFallbackSummary:
    "Covers material and workmanship defects under normal residential use. Specific coverage details by net or cable grade are shared during your site visit and quotation.",
  // [CONFIRM WITH CLIENT] real business metrics — null hides them from UI
  installationCount: null as number | null,
  rating: null as number | null,
  reviewCount: null as number | null,
  yearsInBusiness: null as number | null,
} as const;

export function getWarrantyLabel(): string {
  return `${CLAIMS.warrantyYears}-Year Warranty`;
}
