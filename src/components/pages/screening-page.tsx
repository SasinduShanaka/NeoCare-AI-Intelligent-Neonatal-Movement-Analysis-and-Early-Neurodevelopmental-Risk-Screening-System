"use client";
import Link from "next/link";
import { FileText } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { ClinicalReview } from "@/components/clinical-review";
import { riskDecisionLabel } from "@/lib/clinical-review";
import { Button } from "@/components/ui/button";
import {
  AssessmentFilter,
  Notice,
  PageHeading,
  Panel,
} from "@/components/shared";

export function ScreeningPage() {
  const { patient: p, assessment, review } = useDemo();
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="CLINICAL REVIEW"
        title="Risk & doctor review"
        description={`${p.name} · ${p.id} · Review clinical context and record your decision.`}
        action={<AssessmentFilter />}
      />
      <Notice>
        This is the clinician’s independent assessment. Research-factor analysis
        is shown separately and does not calculate or preselect a patient risk
        score or decision. Risk score unavailable; no validated prediction is
        implemented.
      </Notice>
      <div className="doctor-decision-summary">
        <div>
          <span className="eyebrow">DOCTOR’S DECISION · {assessment.id}</span>
          <h2>
            {review.approved
              ? riskDecisionLabel(review.riskDecision)
              : "Awaiting doctor approval"}
          </h2>
          <p>
            {review.approved
              ? `Approved by ${review.initials} · Clinician-entered decision`
              : "Complete the clinical assessment below."}
          </p>
        </div>
        <Button asChild variant="outline">
          <a href="#doctor-assessment">
            {review.approved ? "Review decision" : "Enter assessment"}
          </a>
        </Button>
      </div>
      <Panel
        title="M4 clinical risk-factor research"
        description="Proposed methods and data requirements—not a patient-level risk assessment."
      >
        <p>
          Current fictional context for {p.name}: {p.familyHistory}. No
          statistical model, probability, or individual feature attribution is
          calculated. Delivery method and birth complications are descriptive
          variables, not causes of autism.
        </p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/risk-analysis">Explore the separate M4 workspace</Link>
        </Button>
      </Panel>
      <ClinicalReview />
      <div className="page-bottom-action">
        <Button asChild>
          <Link href="/report">
            <FileText />
            View report
          </Link>
        </Button>
      </div>
    </div>
  );
}
