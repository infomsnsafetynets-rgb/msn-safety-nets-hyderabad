// Temporary empty project gallery data until genuine MSN Safety Nets field photography is supplied.
// Before/After comparisons and real project cards remain hidden while HAS_VERIFIED_PROJECTS is false.

export interface CompletedProject {
  id: string;
  locality: string;
  serviceSlug: string;
  title: string;
  summary: string;
  beforeImage?: string;
  afterImage?: string;
  isTemporaryPlaceholder: boolean;
}

// [CONFIRM WITH CLIENT] Populate only after receiving real MSN Safety Nets installation photos.
export const HAS_VERIFIED_PROJECTS = false;

export const COMPLETED_PROJECTS: CompletedProject[] = [];
