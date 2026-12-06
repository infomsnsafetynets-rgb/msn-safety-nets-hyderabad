// Client confirmed: numeric pricing calculator is not needed; keep PRICING_CONFIRMED = false
export const PRICING_CONFIRMED = false;

export const ESTIMATE_DISCLAIMER =
  "Approximate estimate. Final quote after a free site visit. Prices vary with size, material and access.";

export interface ServiceEstimateRange {
  min: number | null;
  max: number | null;
  unit: "sq.ft";
}

// All 10 confirmed services
export const SERVICE_ESTIMATE_RANGES: Record<string, ServiceEstimateRange> = {
  "balcony-safety-nets": { min: null, max: null, unit: "sq.ft" },
  "children-safety-nets": { min: null, max: null, unit: "sq.ft" },
  "pet-safety-nets": { min: null, max: null, unit: "sq.ft" },
  "pigeon-safety-nets": { min: null, max: null, unit: "sq.ft" },
  "balcony-invisible-grills": { min: null, max: null, unit: "sq.ft" },
  "window-invisible-grills": { min: null, max: null, unit: "sq.ft" },
  "cloth-hangers": { min: null, max: null, unit: "sq.ft" },
  "pigeon-bird-spikes": { min: null, max: null, unit: "sq.ft" },
  "sports-nets": { min: null, max: null, unit: "sq.ft" },
  "cricket-practice-nets": { min: null, max: null, unit: "sq.ft" },
};

export function calculateEstimateRange(
  serviceSlug: string,
  areaSqFt: number,
  discountPercent = 0
): {
  baseMin: number;
  baseMax: number;
  discountedMin: number;
  discountedMax: number;
  unit: "sq.ft";
} | null {
  if (!PRICING_CONFIRMED) return null;
  const range = SERVICE_ESTIMATE_RANGES[serviceSlug];
  if (!range || range.min === null || range.max === null) return null;

  const multiplier = Math.max(1, areaSqFt);
  const baseMin = Math.round(range.min * multiplier);
  const baseMax = Math.round(range.max * multiplier);
  const factor = Math.max(0, 1 - discountPercent / 100);

  return {
    baseMin,
    baseMax,
    discountedMin: Math.round(baseMin * factor),
    discountedMax: Math.round(baseMax * factor),
    unit: range.unit,
  };
}
