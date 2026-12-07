"use client";
import { useState } from "react";
import { CheckCircle2, Save, Stethoscope } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import {
  canApproveReview,
  evidenceSources,
  riskDecisions,
  type Review,
} from "@/lib/clinical-review";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Panel, SelectField } from "@/components/shared";

export function ClinicalReview() {
  const { assessment, patient, review, saveReview } = useDemo();
  return (
    <ReviewForm
      key={assessment.id}
      initial={review}
      onSave={saveReview}
      patientLabel={`${patient.name} · ${assessment.id}`}
    />
  );
}
function ReviewForm({
  initial,
  onSave,
  patientLabel,
}: {
  initial: Review;
  onSave: (review: Review) => void;
  patientLabel: string;
}) {
  const [form, setForm] = useState(initial);
  const [saved, setSaved] = useState(initial.saved);
  function update<K extends keyof Review>(key: K, value: Review[K]) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
      approved: false,
      acknowledged: key === "acknowledged" ? Boolean(value) : false,
    }));
    setSaved(false);
  }
  function save(approved: boolean) {
    if (approved && !canApproveReview(form)) return;
    const record = { ...form, saved: true, approved, acknowledged: approved };
    onSave(record);
    setForm(record);
    setSaved(true);
  }
  return (
    <section
      id="doctor-assessment"
      className="doctor-assessment"
      aria-label="Doctor assessment and decision"
    >
      <Panel
        title="Doctor’s assessment & decision"
        description={patientLabel}
        action={<Stethoscope size={22} />}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            save(true);
          }}
        >
          <fieldset className="doctor-fieldset">
            <legend>Clinical knowledge & observations</legend>
            <p className="muted">Evidence considered · Select at least one.</p>
            <div className="evidence-options">
              {evidenceSources.map((source) => (
                <label key={source}>
                  <input
                    type="checkbox"
                    checked={form.evidence.includes(source)}
                    onChange={(event) =>
                      update(
                        "evidence",
                        event.target.checked
                          ? [...form.evidence, source]
                          : form.evidence.filter((value) => value !== source),
                      )
                    }
                  />
                  {source}
                </label>
              ))}
            </div>
            <div className="field">
              <label htmlFor="review-observations">
                Doctor’s observations *
              </label>
              <textarea
                id="review-observations"
                rows={3}
                maxLength={2000}
                value={form.observations}
                onChange={(event) => update("observations", event.target.value)}
                placeholder="Examination findings, history, and caregiver observations…"
              />
            </div>
          </fieldset>
          <fieldset className="doctor-fieldset">
            <legend>Autism-related risk assessment *</legend>
            <p className="muted">Clinician assessment</p>
            <div className="risk-options">
              {riskDecisions.map((option) => (
                <label
                  key={option.value}
                  className={
                    form.riskDecision === option.value ? "selected" : ""
                  }
                >
                  <input
                    type="radio"
                    name="doctor-risk"
                    value={option.value}
                    checked={form.riskDecision === option.value}
                    onChange={() => update("riskDecision", option.value)}
                  />
                  <span>
                    <strong>{option.label}</strong>
                    <small>{option.description}</small>
                  </span>
                </label>
              ))}
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="review-rationale">
                  Reasoning for the doctor’s decision *
                </label>
                <textarea
                  id="review-rationale"
                  rows={4}
                  maxLength={2000}
                  value={form.rationale}
                  onChange={(event) => update("rationale", event.target.value)}
                  placeholder="Clinical reasoning and remaining uncertainty…"
                />
              </div>
              <div className="field">
                <label htmlFor="review-follow-up">
                  Doctor’s follow-up plan *
                </label>
                <textarea
                  id="review-follow-up"
                  rows={4}
                  maxLength={1500}
                  value={form.followUp}
                  onChange={(event) => update("followUp", event.target.value)}
                  placeholder="Next steps and follow-up arrangements…"
                />
              </div>
            </div>
          </fieldset>
          <details className="doctor-supporting-review">
            <summary>Movement review (optional)</summary>
            <div className="form-grid">
              <SelectField
                id="review-decision"
                label="Response to review window"
                value={form.decision}
                onChange={(value) => update("decision", value)}
              >
                <option value="">Not recorded</option>
                <option>Review window acknowledged</option>
                <option>Illustrative flag overridden</option>
                <option>No concern in this review</option>
                <option>Insufficient information</option>
              </SelectField>
              <SelectField
                id="review-impression"
                label="Motor impression"
                value={form.impression}
                onChange={(value) => update("impression", value)}
              >
                <option value="">Not recorded</option>
                <option>Inconclusive — demonstration only</option>
                <option>Normal writhing</option>
                <option>Poor repertoire</option>
                <option>Cramped-synchronized</option>
              </SelectField>
              <div className="field full-width">
                <label htmlFor="review-notes">Additional notes</label>
                <textarea
                  id="review-notes"
                  rows={3}
                  maxLength={1500}
                  value={form.notes}
                  onChange={(event) => update("notes", event.target.value)}
                  placeholder="Additional comments…"
                />
              </div>
            </div>
          </details>
          <div className="doctor-approval">
            <div className="field">
              <label htmlFor="review-initials">Clinician initials *</label>
              <input
                id="review-initials"
                value={form.initials}
                maxLength={8}
                onChange={(event) => update("initials", event.target.value)}
                placeholder="e.g. DR"
              />
            </div>
            <label className="check-label">
              <input
                type="checkbox"
                checked={form.acknowledged}
                onChange={(event) =>
                  update("acknowledged", event.target.checked)
                }
              />
              <span>
                I confirm this decision reflects my clinical judgment and I have
                reviewed the assessment and follow-up plan.
              </span>
            </label>
            <div className="doctor-actions">
              <Badge>
                {saved && form.approved
                  ? "Doctor-approved"
                  : "Awaiting doctor approval"}
              </Badge>
              <Button
                type="button"
                variant="outline"
                onClick={() => save(false)}
                disabled={saved}
              >
                <Save />
                Save draft review
              </Button>
              <Button
                type="submit"
                disabled={!canApproveReview(form) || (saved && form.approved)}
              >
                <CheckCircle2 />
                Approve doctor’s decision (demo)
              </Button>
            </div>
            <div className="review-status" role="status" aria-live="polite">
              {saved
                ? form.approved
                  ? "Doctor’s decision approved. Report updated."
                  : "Draft saved · Awaiting approval"
                : "Complete required fields (*) to approve. Unsaved changes are not included in the report."}
            </div>
            <p className="chart-caption">
              Session only · Clears on refresh · Demo approval, identity not
              verified
            </p>
          </div>
        </form>
      </Panel>
    </section>
  );
}
