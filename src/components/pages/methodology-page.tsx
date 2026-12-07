"use client";
import { useState } from "react";
import {
  Check,
  ChevronDown,
  FlaskConical,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { researchComponents } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Notice, PageHeading, Panel } from "@/components/shared";
export function MethodologyPage() {
  const [active, setActive] = useState("M1");
  const component = researchComponents.find((c) => c.id === active)!;
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="THE RESEARCH DESIGN"
        title="Four independent paths. One shared purpose."
        description="The supervisor-revised framework for studying neonates aged 0–28 days, with the clinician at the centre."
        action={
          <Badge>
            <FlaskConical size={13} />
            Proposed methodology
          </Badge>
        }
      />
      <Notice>
        Source: Comprehensive Neonatal Research Proposal, supervisor-revised
        version 2.0 (4 December 2026), and Revised Neonatal AI System slides.
        This is a working proposal, not an approved clinical protocol. The demo
        implements presentation and interaction only.
      </Notice>
      <Panel
        title="The four research components"
        description="Select a component to explore its question, methods, and validation."
      >
        <div
          className="method-tabs"
          role="tablist"
          aria-label="Research components"
        >
          {researchComponents.map((c) => (
            <button
              key={c.id}
              id={`tab-${c.id}`}
              role="tab"
              aria-selected={active === c.id}
              aria-controls="component-panel"
              className={active === c.id ? "active" : ""}
              onClick={() => setActive(c.id)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  const index = researchComponents.findIndex(
                    (c) => c.id === active,
                  );
                  const next =
                    researchComponents[
                      (index + (e.key === "ArrowRight" ? 1 : 3)) % 4
                    ].id;
                  setActive(next);
                  document.getElementById(`tab-${next}`)?.focus();
                }
              }}
              tabIndex={active === c.id ? 0 : -1}
            >
              <span>{c.id}</span>
              {c.short}
            </button>
          ))}
        </div>
        <div
          id="component-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="method-panel"
        >
          <div className="method-title">
            <span className={`component-icon ${component.color}`}>
              <Layers size={24} />
            </span>
            <div>
              <h2>{component.title}</h2>
              <p>{component.plain}</p>
            </div>
          </div>
          <div className="method-grid">
            <div>
              <span className="eyebrow">INDEPENDENT INPUT</span>
              <p>{component.input}</p>
              <span className="eyebrow">PROPOSED APPROACH</span>
              <p>{component.approaches}</p>
              <span className="eyebrow">VALIDATION PLAN</span>
              <p>{component.evaluation}</p>
            </div>
            <div className="method-context">
              <h3>Research gap</h3>
              <p>{component.gap}</p>
              <h3>Candidate contribution</h3>
              <p>{component.novelty}</p>
              <p className="muted">
                A proposed contribution must be tested against baselines; it is
                not an established research finding.
              </p>
            </div>
          </div>
        </div>
      </Panel>
      <Panel
        title="Independent development, shared clinical review"
        description="The four streams do not form a mandatory serial training pipeline."
      >
        <div className="architecture">
          {researchComponents.map((c) => (
            <div key={c.id}>
              <Badge>{c.id}</Badge>
              <h3>{c.short}</h3>
              <p>{c.input}</p>
              <span>Independent evaluation</span>
            </div>
          ))}
        </div>
        <div className="architecture-destination">
          <ShieldCheck size={22} />
          <div>
            <strong>Clinician-in-the-loop platform</strong>
            <p>
              Inspect visual evidence · acknowledge or override illustrative
              flags · document a specialist impression
            </p>
          </div>
        </div>
        <p className="chart-caption">
          M2 starts with standardized benchmark trajectories without waiting for
          M1. Later integration can accept M1 outputs. M3 uses raw video; M4
          uses structured clinical records. The eventual backend described in
          the proposal is outside this frontend demo.
        </p>
      </Panel>
      <div className="two-col">
        <Panel title="Proposed data collection">
          <ul className="readable-list">
            <li>
              <strong>Candidate sources:</strong> babyPose for neonatal
              pose/trajectories; SyRIP and MINI-RGBD as potential
              transfer-learning or benchmark resources. Age suitability,
              licenses, and annotations must be audited.
            </li>
            <li>
              <strong>Local cohort:</strong> neonatal records and videos in Sri
              Lanka, subject to ethics approval, hospital authorization, and
              parental consent. Cohort size is unconfirmed.
            </li>
            <li>
              <strong>Recording:</strong> proposed awake, calm, non-crying,
              supine state with visible limbs. Camera position, frame rate,
              lighting, and recording duration remain to be agreed.
            </li>
            <li>
              <strong>Age scope:</strong> 0–28 postnatal days, with gestational
              and postmenstrual age recorded. Preterm/writhing movements are in
              scope; later fidgety movements are not.
            </li>
            <li>
              <strong>Label integrity:</strong> keypoints, GMA categories,
              neurological scores, and later ASD outcomes must remain distinct.
            </li>
          </ul>
        </Panel>
        <Panel title="Validation before clinical use">
          <ul className="validation-list">
            {[
              [
                "Split by neonate, not by frame",
                "Keep all recordings of one neonate in the same training or evaluation partition.",
              ],
              [
                "Keep preprocessing inside training folds",
                "Fit imputation, scaling, feature selection, age references, and any anomaly thresholds using training data only.",
              ],
              [
                "Account for maturity and context",
                "Evaluate preterm/term subgroups and inspect effects of occlusion, background, and recording state.",
              ],
              [
                "Validate with specialists",
                "Assess annotation agreement, interpretability, calibration, uncertainty, and usability. Report false alarms and missed cases.",
              ],
              [
                "Report transparently",
                "Use TRIPOD+AI reporting principles and report negative findings. No performance claims are made here.",
              ],
            ].map(([title, text]) => (
              <li key={title}>
                <Check size={17} />
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <Panel
        title="Questions for the supervisor & paediatrician"
        description="Open decisions from the proposal, ready for your meeting."
      >
        <div className="meeting-questions">
          {[
            [
              "Which clinical outcome can we reliably label?",
              "Agree whether each component targets keypoints, neonatal GMA categories, neurological exam scores, or confirmed longitudinal outcomes. Do not substitute one for another.",
            ],
            [
              "What data and follow-up are available?",
              "Confirm unique neonate counts, term/preterm distribution, local versus public data, follow-up duration, and whether video and clinical records can be linked.",
            ],
            [
              "What recording protocol is feasible?",
              "Agree camera angle, resolution, frame rate, behavioural state, visibility, and a practical recording duration in the clinical setting.",
            ],
            [
              "How should the clinician interact with the evidence?",
              "Review whether trails, heatmaps, time windows, and bilateral comparisons are understandable, and which review notes or overrides are useful.",
            ],
            [
              "What approval pathway is needed?",
              "Confirm institutional ethics, hospital access permissions, consent, de-identification, and approved storage before collecting any real neonatal data.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <ChevronDown size={17} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </Panel>
      <div className="source-note">
        <strong>Source mapping</strong>
        <p>
          M1–M4: proposal §§8, 11–13 and slides 3–6. Clinical workflow: proposal
          §8.2 and slide 7. Validation and governance: proposal §§12, 15 and
          slide 8. Open questions: proposal page 2 and appendices A–C. The
          requested frontend stack replaces the proposal’s future backend
          implementation for this demo only.
        </p>
      </div>
    </div>
  );
}
