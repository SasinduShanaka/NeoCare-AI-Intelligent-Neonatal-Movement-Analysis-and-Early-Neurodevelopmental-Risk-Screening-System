"use client";
import Link from "next/link";
import { useState } from "react";
import {
  Baby,
  CalendarDays,
  Check,
  HeartPulse,
  Scale,
  Video,
} from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { ageLabel, type Patient } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Metric, Notice, PageHeading, Panel } from "@/components/shared";
export function PatientPage() {
  const { patient: p, patients, selectPatient, updatePatient } = useDemo();
  return (
    <PatientProfile
      key={p.id}
      patient={p}
      patients={patients}
      selectPatient={selectPatient}
      updatePatient={updatePatient}
    />
  );
}

function PatientProfile({
  patient: p,
  patients,
  selectPatient,
  updatePatient,
}: {
  patient: Patient;
  patients: Patient[];
  selectPatient: (id: string) => void;
  updatePatient: (patch: Partial<Omit<Patient, "id" | "name">>) => void;
}) {
  const [draft, setDraft] = useState(p);
  const [submitted, setSubmitted] = useState(false);
  function updateDraft<K extends keyof Patient>(key: K, value: Patient[K]) {
    setDraft((previous) => ({ ...previous, [key]: value }));
    setSubmitted(false);
  }
  const errors = {
    gestation:
      Number.isInteger(draft.gestationDays) &&
      draft.gestationDays >= 154 &&
      draft.gestationDays <= 308,
    postnatal: Number.isInteger(draft.age) && draft.age >= 0 && draft.age <= 28,
    weight:
      Number.isInteger(draft.weight) &&
      draft.weight >= 300 &&
      draft.weight <= 6000,
    apgar:
      draft.apgar === "Unknown / not documented" ||
      /^\s*(10|[0-9])\s*\/\s*(10|[0-9])\s*$/.test(draft.apgar),
  };
  const valid = Object.values(errors).every(Boolean);
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="PATIENT RECORD"
        title="Patient profile"
        description="Select a fictional neonate, review the clinical context, and edit this session-only sample record."
        action={
          <Button asChild>
            <Link
              href="/assessment"
              aria-disabled={!valid}
              onClick={(event) => {
                if (!valid) {
                  event.preventDefault();
                  setSubmitted(false);
                }
              }}
            >
              <Video />
              Continue to assessment
            </Link>
          </Button>
        }
      />
      <Notice tone="warning">
        Fictional records only. Do not enter real names, dates of birth,
        hospital identifiers, or other identifiable patient information. Changes
        stay in this browser session and are cleared on refresh.
      </Notice>
      <div className="patient-cards">
        {patients.map((patient) => (
          <button
            key={patient.id}
            className={`patient-choice ${p.id === patient.id ? "chosen" : ""}`}
            onClick={() => selectPatient(patient.id)}
            aria-pressed={p.id === patient.id}
          >
            <span className="patient-avatar">
              <Baby size={28} />
            </span>
            <div>
              <strong>{patient.name}</strong>
              <span>
                {patient.id} · {patient.age} days old
              </span>
              <small>Sample record</small>
            </div>
            {p.id === patient.id && <Check size={20} />}
          </button>
        ))}
      </div>
      <div className="metrics-grid">
        <Metric
          label="Postnatal age"
          value={errors.postnatal ? `${draft.age} days` : "Check age"}
          detail="Postnatal age · allowed 0–28 days"
          icon={<CalendarDays size={18} />}
        />
        <Metric
          label="Gestational age at birth"
          value={errors.gestation ? ageLabel(draft.gestationDays) : "Check age"}
          detail="Recorded separately from age today"
          icon={<Baby size={18} />}
        />
        <Metric
          label="Birth weight"
          value={
            errors.weight
              ? `${draft.weight.toLocaleString()} g`
              : "Check weight"
          }
          detail="At delivery"
          icon={<Scale size={18} />}
        />
        <Metric
          label="Postmenstrual age"
          value={
            errors.gestation && errors.postnatal
              ? ageLabel(draft.gestationDays + draft.age)
              : "Not calculated"
          }
          detail="Automatically calculated from valid ages"
          icon={<HeartPulse size={18} />}
        />
      </div>
      {!valid && (
        <p className="form-error" role="alert">
          Correct the highlighted values before using this record in the
          demonstration. Valid ranges: gestational age 154–308 days, postnatal
          age 0–28 days, birth weight 300–6,000 g, APGAR 0–10 / 0–10 or unknown.
        </p>
      )}
      {submitted && valid && (
        <p className="review-status" role="status">
          Fictional profile updated for this session.
        </p>
      )}
      <Panel
        title="Edit fictional clinical information"
        description="Edits are temporary and do not identify a real infant."
      >
        <form
          className="form-grid profile-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (!valid) return;
            updatePatient({
              sex: draft.sex,
              age: draft.age,
              gestationDays: draft.gestationDays,
              weight: draft.weight,
              delivery: draft.delivery,
              complications: draft.complications,
              familyHistory: draft.familyHistory,
              apgar: draft.apgar,
              nicu: draft.nicu,
              state: draft.state,
            });
            setSubmitted(true);
          }}
        >
          <div className="field">
            <label htmlFor="profile-gestation">
              Gestational age at birth (days)
            </label>
            <input
              id="profile-gestation"
              type="number"
              min={154}
              max={308}
              step={1}
              value={
                Number.isFinite(draft.gestationDays) ? draft.gestationDays : ""
              }
              aria-invalid={!errors.gestation}
              onChange={(event) => {
                updateDraft(
                  "gestationDays",
                  event.target.value === ""
                    ? Number.NaN
                    : Number(event.target.value),
                );
              }}
            />
            <small>
              154–308 days (22–44 weeks); postmenstrual age updates
              automatically.
            </small>
          </div>
          <div className="field">
            <label htmlFor="profile-postnatal">Postnatal age (days)</label>
            <input
              id="profile-postnatal"
              type="number"
              min={0}
              max={28}
              step={1}
              value={Number.isFinite(draft.age) ? draft.age : ""}
              aria-invalid={!errors.postnatal}
              onChange={(event) => {
                updateDraft(
                  "age",
                  event.target.value === ""
                    ? Number.NaN
                    : Number(event.target.value),
                );
              }}
            />
            <small>Target population: 0–28 days after birth.</small>
          </div>
          <div className="field">
            <label htmlFor="profile-weight">Birth weight (g)</label>
            <input
              id="profile-weight"
              type="number"
              min={300}
              max={6000}
              step={1}
              value={Number.isFinite(draft.weight) ? draft.weight : ""}
              aria-invalid={!errors.weight}
              onChange={(event) => {
                updateDraft(
                  "weight",
                  event.target.value === ""
                    ? Number.NaN
                    : Number(event.target.value),
                );
              }}
            />
            <small>Enter a plausible fictional value or leave unchanged.</small>
          </div>
          <div className="field">
            <label htmlFor="profile-sex">Sex</label>
            <select
              id="profile-sex"
              value={draft.sex}
              onChange={(event) => updateDraft("sex", event.target.value)}
            >
              {["Female", "Male", "Intersex", "Unknown / not documented"].map(
                (value) => (
                  <option key={value}>{value}</option>
                ),
              )}
            </select>
          </div>
          <div className="field">
            <label htmlFor="profile-delivery">Delivery method</label>
            <select
              id="profile-delivery"
              value={draft.delivery}
              onChange={(event) => updateDraft("delivery", event.target.value)}
            >
              {[
                draft.delivery,
                "Vaginal delivery",
                "Caesarean delivery",
                "Assisted vaginal delivery",
                "Other / not specified",
                "Unknown / not documented",
              ]
                .filter(
                  (value, index, values) => values.indexOf(value) === index,
                )
                .map((value) => (
                  <option key={value}>{value}</option>
                ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="profile-apgar">APGAR · 1 / 5 minutes</label>
            <input
              id="profile-apgar"
              value={draft.apgar}
              maxLength={24}
              aria-invalid={!errors.apgar}
              onChange={(event) => {
                updateDraft("apgar", event.target.value);
              }}
              placeholder="8 / 9 or Unknown / not documented"
            />
            <small>
              Each score must be 0–10, or record unknown explicitly.
            </small>
          </div>
          <div className="field">
            <label htmlFor="profile-nicu">NICU history</label>
            <input
              id="profile-nicu"
              value={draft.nicu}
              maxLength={160}
              onChange={(event) => updateDraft("nicu", event.target.value)}
            />
            <small>
              Use “No admission” or “Unknown / not documented” distinctly.
            </small>
          </div>
          <div className="field">
            <label htmlFor="profile-family">Family history of autism</label>
            <select
              id="profile-family"
              value={draft.familyHistory}
              onChange={(event) =>
                updateDraft("familyHistory", event.target.value)
              }
            >
              {[
                draft.familyHistory,
                "No known family history",
                "Reported in a parent",
                "Reported in a sibling",
                "Reported in another relative",
                "Unknown / not documented",
              ]
                .filter(
                  (value, index, values) => values.indexOf(value) === index,
                )
                .map((value) => (
                  <option key={value}>{value}</option>
                ))}
            </select>
            <small>Unknown is not the same as absent.</small>
          </div>
          <div className="field">
            <label htmlFor="profile-state">Behavioural state</label>
            <select
              id="profile-state"
              value={draft.state}
              onChange={(event) => updateDraft("state", event.target.value)}
            >
              {[
                draft.state,
                "Awake, calm, supine",
                "Awake, active",
                "Drowsy",
                "Crying",
                "State to be verified",
                "Unknown / not documented",
              ]
                .filter(
                  (value, index, values) => values.indexOf(value) === index,
                )
                .map((value) => (
                  <option key={value}>{value}</option>
                ))}
            </select>
          </div>
          <div className="field full-width">
            <label htmlFor="profile-complications">Birth complications</label>
            <textarea
              id="profile-complications"
              rows={2}
              maxLength={400}
              value={draft.complications}
              onChange={(event) =>
                updateDraft("complications", event.target.value)
              }
              placeholder="Enter a fictional note, None documented, or Unknown / not documented"
            />
            <small>
              Do not interpret delivery method or complications as causes of
              autism.
            </small>
          </div>
          <div className="field full-width">
            <Button type="submit" disabled={!valid}>
              <Check /> Confirm fictional profile
            </Button>
          </div>
        </form>
      </Panel>
      <div className="two-col">
        <Panel
          title="Birth & neonatal history"
          description={`${p.name} · ${p.id}`}
          action={<Badge>Sample patient</Badge>}
        >
          <dl className="detail-list">
            {[
              ["Sex", draft.sex],
              ["Delivery method", draft.delivery],
              ["APGAR · 1 / 5 minutes", draft.apgar],
              ["Birth complications", draft.complications],
              ["NICU history", draft.nicu],
              ["Family history of autism", draft.familyHistory],
              ["Recorded behavioural state", draft.state],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <div className="page-stack">
          <Panel
            title="Age summary"
            description="Gestational and postnatal age."
          >
            <div className="age-equation">
              <span>
                {ageLabel(draft.gestationDays)}
                <small>at birth</small>
              </span>
              <b>+</b>
              <span>
                {draft.age} days<small>since birth</small>
              </span>
              <b>=</b>
              <span>
                {errors.gestation && errors.postnatal
                  ? ageLabel(draft.gestationDays + draft.age)
                  : "Not calculated"}
                <small>postmenstrual age</small>
              </span>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
