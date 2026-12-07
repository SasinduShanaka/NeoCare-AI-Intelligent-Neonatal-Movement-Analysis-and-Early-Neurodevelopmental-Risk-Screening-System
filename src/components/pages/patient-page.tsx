"use client";
import Link from "next/link";
import {
  Baby,
  CalendarDays,
  Check,
  HeartPulse,
  Scale,
  Video,
} from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { ageLabel, patients } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Metric, PageHeading, Panel } from "@/components/shared";
export function PatientPage() {
  const { patient: p, selectPatient } = useDemo();
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="PATIENT RECORD"
        title="Patient profile"
        description="Select a patient and review their birth and neonatal history."
        action={
          <Button asChild>
            <Link href="/assessment">
              <Video />
              Continue to assessment
            </Link>
          </Button>
        }
      />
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
          value={`${p.age} days`}
          detail="Age at assessment"
          icon={<CalendarDays size={18} />}
        />
        <Metric
          label="Gestational age at birth"
          value={ageLabel(p.gestationDays)}
          detail="Recorded separately from age today"
          icon={<Baby size={18} />}
        />
        <Metric
          label="Birth weight"
          value={`${p.weight.toLocaleString()} g`}
          detail="At delivery"
          icon={<Scale size={18} />}
        />
        <Metric
          label="Postmenstrual age"
          value={ageLabel(p.gestationDays + p.age)}
          detail="Gestational age + postnatal age"
          icon={<HeartPulse size={18} />}
        />
      </div>
      <div className="two-col">
        <Panel
          title="Birth & neonatal history"
          description={`${p.name} · ${p.id}`}
          action={<Badge>Sample patient</Badge>}
        >
          <dl className="detail-list">
            {[
              ["Sex", p.sex],
              ["Delivery method", p.delivery],
              ["APGAR · 1 / 5 minutes", p.apgar],
              ["Birth complications", p.complications],
              ["NICU history", p.nicu],
              ["Family history of autism", p.familyHistory],
              ["Recorded behavioural state", p.state],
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
                {ageLabel(p.gestationDays)}
                <small>at birth</small>
              </span>
              <b>+</b>
              <span>
                {p.age} days<small>since birth</small>
              </span>
              <b>=</b>
              <span>
                {ageLabel(p.gestationDays + p.age)}
                <small>postmenstrual age</small>
              </span>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
