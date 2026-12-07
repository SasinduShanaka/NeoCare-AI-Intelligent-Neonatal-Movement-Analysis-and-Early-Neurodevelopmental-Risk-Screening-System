export const riskDecisions = [
  {
    value: "concern",
    label: "Concern identified",
    description: "Further assessment or follow-up indicated.",
  },
  {
    value: "no-concern",
    label: "No concern identified at this review",
    description: "No current concern. Does not rule out future concerns.",
  },
  {
    value: "uncertain",
    label: "Unable to determine",
    description: "More information or follow-up needed.",
  },
] as const;
export const evidenceSources = [
  "Clinical examination",
  "Birth and neonatal history",
  "Family history",
  "Movement or video review",
  "Parent or caregiver observations",
  "Available follow-up records",
] as const;
export interface Review {
  decision: string;
  impression: string;
  notes: string;
  initials: string;
  evidence: string[];
  observations: string;
  riskDecision: "" | (typeof riskDecisions)[number]["value"];
  rationale: string;
  followUp: string;
  acknowledged: boolean;
  approved: boolean;
  saved: boolean;
}
export const emptyReview: Review = {
  decision: "",
  impression: "",
  notes: "",
  initials: "",
  evidence: [],
  observations: "",
  riskDecision: "",
  rationale: "",
  followUp: "",
  acknowledged: false,
  approved: false,
  saved: false,
};
export function canApproveReview(review: Review) {
  return (
    riskDecisions.some((option) => option.value === review.riskDecision) &&
    review.evidence.length > 0 &&
    review.observations.trim().length > 0 &&
    review.rationale.trim().length > 0 &&
    review.followUp.trim().length > 0 &&
    review.initials.trim().length > 0 &&
    review.acknowledged
  );
}
export function riskDecisionLabel(value: Review["riskDecision"]) {
  return (
    riskDecisions.find((option) => option.value === value)?.label ??
    "Not selected"
  );
}
