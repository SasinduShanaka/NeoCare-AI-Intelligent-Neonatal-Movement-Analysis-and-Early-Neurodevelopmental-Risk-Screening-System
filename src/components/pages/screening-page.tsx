"use client";
import Link from "next/link";
import { FileText } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { ContributionChart } from "@/components/charts";
import { ClinicalReview } from "@/components/clinical-review";
import { riskDecisionLabel } from "@/lib/clinical-review";
import { ageLabel } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  AssessmentFilter,
  PageHeading,
  Panel,
  Simulated,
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
      <div className="two-col">
        <Panel title="Clinical context">
          <dl className="detail-list">
            {[
              ["Gestational age", ageLabel(p.gestationDays)],
              ["Postnatal age", `${p.age} days`],
              ["Birth weight", `${p.weight} g`],
              ["APGAR · 1 / 5 minutes", p.apgar],
              ["NICU history", p.nicu],
              ["Birth complications", p.complications],
              ["Family history of autism", p.familyHistory],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <Panel title="Feature contributions" action={<Simulated />}>
          <ContributionChart seed={assessment.seed} />
          <p className="chart-caption">
            Risk score unavailable · No validated prediction
          </p>
        </Panel>
      </div>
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
