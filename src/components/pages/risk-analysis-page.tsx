"use client";
import Link from "next/link";
import { ArrowRight, Database, FileQuestion, ShieldCheck } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { ageLabel } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Notice, PageHeading, Panel, Simulated } from "@/components/shared";

export function RiskAnalysisPage() {
  const { patient } = useDemo();
  const rows = [
    ["Gestational age at birth", ageLabel(patient.gestationDays), "Available"],
    ["Postnatal age", `${patient.age} days`, "Available"],
    [
      "Postmenstrual age",
      ageLabel(patient.gestationDays + patient.age),
      "Derived for context",
    ],
    ["Birth weight", `${patient.weight.toLocaleString()} g`, "Available"],
    ["Delivery method", patient.delivery, "Context only"],
    [
      "Birth complications",
      patient.complications || "Unknown / not documented",
      patient.complications ? "Available" : "Missing",
    ],
    [
      "NICU history",
      patient.nicu || "Unknown / not documented",
      patient.nicu ? "Available" : "Missing",
    ],
    [
      "APGAR · 1 / 5 minutes",
      patient.apgar,
      patient.apgar.startsWith("Unknown") ? "Missing" : "Available",
    ],
    [
      "Family history of autism",
      patient.familyHistory,
      patient.familyHistory.startsWith("Unknown") ? "Missing" : "Available",
    ],
  ];
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="M4 · INDEPENDENT CLINICAL-RECORD RESEARCH"
        title="Clinical risk-factor analysis"
        description={`${patient.name} · fictional clinical context for exploring a proposed research workflow.`}
        action={<Simulated />}
      />
      <Notice tone="warning">
        This is not a patient-specific risk calculation. No score, probability,
        factor contribution, or autism prediction is computed. Delivery method
        and birth complications are descriptive context and are not presented as
        causes of autism.
      </Notice>
      <div className="two-col">
        <Panel
          title="Fictional neonatal information"
          description="Availability and unknown status are shown explicitly."
        >
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Variable</th>
                  <th>Sample record</th>
                  <th>Availability</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, value, status]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                    <td>
                      <span
                        className={`availability ${status === "Missing" ? "missing" : ""}`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="chart-caption">
            Family-history definitions and the interpretation of missing
            information require paediatrician input. Unknown is not equivalent
            to no reported history.
          </p>
        </Panel>
        <div className="page-stack">
          <Panel
            title="Proposed analysis methods"
            description="Candidate approaches only; nothing is trained or evaluated here."
          >
            <ul className="readable-list">
              <li>
                Describe missingness before any imputation or model fitting.
              </li>
              <li>
                Pre-specify outcomes, predictors, confounders, and analysis
                windows with clinicians.
              </li>
              <li>
                Compare transparent statistical baselines with carefully
                validated machine-learning candidates.
              </li>
              <li>
                Study calibration, uncertainty, subgroup reliability, and
                explainability on held-out neonates.
              </li>
            </ul>
          </Panel>
          <Panel title="Explainability without invented contributions">
            <div className="output-placeholder">
              <ShieldCheck size={24} />
              <strong>No individual feature attribution is displayed</strong>
              <p>
                SHAP or another explanation method could be investigated only
                after a valid model, suitable cohort, defined outcome, and
                external or held-out evaluation exist. The earlier hard-coded
                contribution chart is intentionally removed.
              </p>
            </div>
          </Panel>
        </div>
      </div>
      <div className="two-col">
        <Panel title="Longitudinal validation requirements">
          <div className="research-steps">
            <div>
              <Database />
              <div>
                <strong>Linked, governed data</strong>
                <p>
                  Ethically approved neonatal records and movement data with
                  consent and privacy protections.
                </p>
              </div>
            </div>
            <div>
              <FileQuestion />
              <div>
                <strong>Agreed outcomes</strong>
                <p>
                  Clinician-defined labels, timing, adjudication, and clear
                  separation of movement findings from later developmental
                  outcomes.
                </p>
              </div>
            </div>
            <div>
              <ShieldCheck />
              <div>
                <strong>Follow-up and independent evaluation</strong>
                <p>
                  Longitudinal follow-up, neonate-level partitions, sufficient
                  data, and specialist-led validation.
                </p>
              </div>
            </div>
          </div>
        </Panel>
        <Panel title="Research limitations">
          <ul className="readable-list">
            <li>
              Sample records are fictional and the analytical workspace is
              illustrative.
            </li>
            <li>
              No clinical dataset, model, diagnostic threshold, or validated
              risk output is available.
            </li>
            <li>
              Association does not establish causation; arbitrary scores must
              not be used to guide care.
            </li>
            <li>Autism is not diagnosed in newborns by this prototype.</li>
          </ul>
          <Button asChild variant="outline" className="mt-4">
            <Link href="/collaboration">
              Review data and clinical questions <ArrowRight />
            </Link>
          </Button>
        </Panel>
      </div>
      <Panel title="Keep the clinical decision independent">
        <p>
          The doctor’s assessment is a separate workflow. Clinical context,
          simulated movement charts, and proposed methods do not select or
          prefill the doctor’s decision.
        </p>
        <Button asChild className="mt-4">
          <Link href="/screening">Open independent doctor review</Link>
        </Button>
      </Panel>
    </div>
  );
}
