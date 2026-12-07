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
        <div className="report-watermark">
          DEMONSTRATION ONLY · NOT FOR CLINICAL USE
        </div>
        <header className="report-header">
          <div>
            <div className="report-brand">
              <span>
                <FileText size={24} />
              </span>
              NeoCare <b>AI</b>
            </div>
            <h2>Neonatal movement research summary</h2>
            <p>FRONTEND PROTOTYPE · FICTIONAL SAMPLE · NOT A MEDICAL RECORD</p>
          </div>
          <div>
            <strong>{a.id}</strong>
            <p>{a.date}</p>
            <span>
              {review.approved
                ? "Doctor-approved decision · demo"
                : "Draft · awaiting doctor approval"}
            </span>
          </div>
        </header>
        <Notice>
          Research prototype — not a clinically validated diagnostic tool.
          Patient data and system findings are simulated. No video inference,
          autism probability, or diagnosis is included.
        </Notice>
        <section className="report-section">
          <h3>Fictional patient information</h3>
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
            <h3>Simulated movement findings</h3>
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
          <h3>Proposed video recognition outputs</h3>
          <p>
            No classification or performance result was generated. Video
            recognition is a proposed independent research component; this
            frontend performs no AI inference and does not analyse a local video
            preview.
          </p>
        </section>
        <section className="report-section">
          <h3>Clinical risk-factor context</h3>
          <p>
            Fictional history only: gestational age {ageLabel(p.gestationDays)},
            postnatal age {p.age} days, birth weight {p.weight} g, delivery{" "}
            {p.delivery}, birth complications {p.complications}, NICU history{" "}
            {p.nicu}, and family history of autism {p.familyHistory}.
          </p>
          <p>
            No risk score or individual feature contribution is calculated.
            Delivery method and birth complications are descriptive context and
            are not represented as causes of autism. Missing and unknown
            information may not be interpreted as absent.
          </p>
        </section>
        <section className="report-section">
          <h3>Independent clinician observations</h3>
          {review.saved ? (
            <dl className="detail-list">
              {[
                ["Evidence considered", review.evidence.join("; ")],
                ["Doctor’s observations", review.observations],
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
            Clinician-entered observations. Demo approval does not verify
            identity or establish clinical validity.
          </p>
        </section>
        <section className="report-section">
          <h3>Independent clinician decision</h3>
          {review.saved ? (
            <dl className="detail-list">
              <div>
                <dt>Approval status</dt>
                <dd>
                  {review.approved
                    ? "Doctor-approved · demonstration only"
                    : "Draft — awaiting doctor approval"}
                </dd>
              </div>
              <div>
                <dt>
                  {review.approved
                    ? "Clinician-entered decision"
                    : "Provisional risk selection (not approved)"}
                </dt>
                <dd>{riskDecisionLabel(review.riskDecision)}</dd>
              </div>
              <div>
                <dt>Clinical reasoning</dt>
                <dd className="preserve-lines">
                  {review.rationale || "Not recorded"}
                </dd>
              </div>
              <div>
                <dt>Clinician initials</dt>
                <dd>{review.initials || "Not recorded"}</dd>
              </div>
            </dl>
          ) : (
            <p>No clinician decision recorded.</p>
          )}
          <p className="chart-caption">
            No concern at this review does not rule out future concerns.
          </p>
        </section>
        <section className="report-section">
          <h3>Follow-up considerations</h3>
          <p className="preserve-lines">
            {review.saved && review.followUp
              ? review.followUp
              : "No clinician follow-up plan recorded."}
          </p>
          <p>
            Follow-up is a clinician-entered consideration, not an automatically
            generated recommendation.
          </p>
        </section>
        <section className="report-section">
          <h3>Research limitations</h3>
          <p>
            Fictional records and synthetic illustrations only. No validated
            clinical reference ranges, model outputs, autism risk estimate,
            diagnostic prediction, or real video analysis. Candidate datasets,
            outcome labels, longitudinal follow-up, and clinical validation
            remain to be agreed.
          </p>
        </section>
        <footer className="report-footer">
          NeoCare AI · Sample assessment {a.id} · DEMONSTRATION ONLY · NOT FOR
          CLINICAL USE
        </footer>
      </article>
    </div>
  );
}
