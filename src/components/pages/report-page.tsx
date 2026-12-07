"use client";
import Link from "next/link";
import { FileText, Printer, Stethoscope } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { ageLabel, limbData } from "@/lib/data";
import { riskDecisionLabel } from "@/lib/clinical-review";
import { Button } from "@/components/ui/button";
import {
  AssessmentFilter,
  Notice,
  PageHeading,
  Simulated,
} from "@/components/shared";

export function ReportPage() {
  const { patient: p, assessment: a, review, completed } = useDemo();
  return (
    <div className="page-stack report-page">
      <div className="no-print">
        <PageHeading
          eyebrow="ASSESSMENT REPORT"
          title="Clinical report"
          description={`${p.name} · ${a.id}`}
          action={
            <Button onClick={() => window.print()}>
              <Printer />
              Print / save PDF
            </Button>
          }
        />
      </div>
      <div className="report-toolbar no-print">
        <AssessmentFilter />
        <Button asChild variant="outline">
          <Link href="/screening">
            <Stethoscope />
            Edit clinical review
          </Link>
        </Button>
      </div>
      <article className="report-paper">
        <header className="report-header">
          <div>
            <div className="report-brand">
              <span>
                <FileText size={24} />
              </span>
              NeoCare <b>AI</b>
            </div>
            <h2>Neonatal movement assessment</h2>
            <p>DEMONSTRATION REPORT · SAMPLE PATIENT</p>
          </div>
          <div>
            <strong>{a.id}</strong>
            <p>{a.date}</p>
            <span>
              {review.approved
                ? "Doctor-approved decision"
                : "Draft · awaiting doctor approval"}
            </span>
          </div>
        </header>
        <Notice>
          Research prototype — not a clinically validated diagnostic tool.
          Patient data and system findings are simulated.
        </Notice>
        <section className="report-section">
          <h3>Patient information</h3>
          <dl className="report-facts">
            {[
              ["Patient", `${p.name} · ${p.id}`],
              ["Sex", p.sex],
              ["Postnatal age", `${p.age} days`],
              ["Gestational age", ageLabel(p.gestationDays)],
              ["Postmenstrual age", ageLabel(p.gestationDays + p.age)],
              ["Birth weight", `${p.weight} g`],
              ["Delivery", p.delivery],
              ["APGAR · 1 / 5 minutes", p.apgar],
              ["NICU history", p.nicu],
              ["Family history of autism", p.familyHistory],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p>
            <strong>Birth complications:</strong> {p.complications}
          </p>
        </section>
        <section className="report-section">
          <h3>Assessment summary</h3>
          <p>
            {a.title} · 60 seconds ·{" "}
            {completed ? "Simulation complete." : "Preloaded sample."}
          </p>
        </section>
        <section className="report-section">
          <div className="report-findings-title">
            <h3>Movement findings</h3>
            <Simulated />
          </div>
          <table>
            <caption>Limb excursion · arbitrary units</caption>
            <thead>
              <tr>
                <th>Region</th>
                <th>Left</th>
                <th>Right</th>
              </tr>
            </thead>
            <tbody>
              {limbData(a.seed).map((row) => (
                <tr key={row.limb}>
                  <td>{row.limb}</td>
                  <td>{row.left}</td>
                  <td>{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Review interval: {a.window[0]}–{a.window[1]} seconds · Preset sample
            window, not a detected anomaly.
          </p>
        </section>
        <section className="report-section">
          <h3>Doctor’s assessment & decision</h3>
          {review.saved ? (
            <dl className="detail-list">
              {[
                [
                  "Approval status",
                  review.approved
                    ? "Doctor-approved"
                    : "Draft — awaiting doctor approval",
                ],
                [
                  review.approved
                    ? "Autism-related risk assessment"
                    : "Provisional risk selection (not approved)",
                  riskDecisionLabel(review.riskDecision),
                ],
                ["Evidence considered", review.evidence.join("; ")],
                ["Doctor’s observations", review.observations],
                ["Clinical reasoning", review.rationale],
                ["Follow-up plan", review.followUp],
                ["Movement review", review.decision],
                ["Motor impression", review.impression],
                ["Additional notes", review.notes],
                ["Clinician initials", review.initials],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="preserve-lines">{value || "Not recorded"}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p>No clinical review saved. Awaiting doctor assessment.</p>
          )}
          <p className="chart-caption">
            Clinician-entered decision. No concern at this review does not rule
            out future concerns. Demo approval only; identity not verified.
          </p>
        </section>
        <section className="report-section">
          <h3>Limitations</h3>
          <p>
            Simulated findings; no validated risk score or diagnostic
            prediction. No uploaded video was analysed.
          </p>
        </section>
        <footer className="report-footer">
          NeoCare AI · Sample assessment {a.id} · Not for clinical use
        </footer>
      </article>
    </div>
  );
}
