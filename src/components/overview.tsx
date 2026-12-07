"use client";
import Link from "next/link";
import {
  Activity,
  Baby,
  ChartNoAxesCombined,
  FileText,
  HeartPulse,
  ScanLine,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeading, Panel } from "@/components/shared";
import { PoseView } from "@/components/pose-view";
import { useDemo } from "@/components/demo-provider";
import { ageLabel, assessments } from "@/lib/data";

export function Overview() {
  const { patient, patients, assessment, review, completed, selectPatient } =
    useDemo();
  const tools = [
    {
      title: "Movement analysis",
      text: "Joint tracking and limb patterns",
      href: "/movement",
      icon: ScanLine,
      color: "teal",
    },
    {
      title: "Visual dashboard",
      text: "Timelines and movement comparisons",
      href: "/dashboard",
      icon: ChartNoAxesCombined,
      color: "blue",
    },
    {
      title: "Video assessment",
      text: "Recordings and attention maps",
      href: "/assessment",
      icon: Video,
      color: "purple",
    },
    {
      title: "Doctor review",
      text: "Clinical assessment and approval",
      href: "/screening",
      icon: HeartPulse,
      color: "amber",
    },
  ];
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="WORKSPACE"
        title="Patient overview"
        description="Manage assessments, review movement, and record clinical decisions."
        action={
          <Button asChild>
            <Link href="/patient">
              <Baby />
              New assessment
            </Link>
          </Button>
        }
      />
      <section className="overview-hero clinical-hero">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span />
            CURRENT PATIENT · {patient.id}
          </div>
          <h2>
            {patient.name}
            <span>.</span>
          </h2>
          <p>
            {patient.age} days old · {patient.sex}
            <br />
            Gestational age: {ageLabel(patient.gestationDays)}
          </p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <Link href="/assessment">
                <Video />
                Open assessment
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="hero-secondary"
            >
              <Link href="/screening">
                <HeartPulse />
                Doctor review
              </Link>
            </Button>
          </div>
          <div className="hero-foot">
            {assessment.id}
            <i />
            {review.approved
              ? "Doctor-approved"
              : completed
                ? "Ready for review"
                : "Sample recording ready"}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-visual-label">
            <span>MOVEMENT PREVIEW</span>
            <Badge>Simulated</Badge>
          </div>
          <PoseView compact dark seed={assessment.seed} />
          <div className="floating-note">
            <Activity size={18} />
            <div>
              Movement tracking<small>60-second sample recording</small>
            </div>
          </div>
        </div>
      </section>
      <div className="overview-stats">
        {[
          {
            icon: Baby,
            value: `${patients.length} patients`,
            label: "Sample records",
            color: "teal",
          },
          {
            icon: Video,
            value: `${assessments.length} recordings`,
            label: "Sample assessments",
            color: "blue",
          },
          {
            icon: HeartPulse,
            value: review.approved ? "Approved" : "Pending review",
            label: "Current assessment",
            color: "purple",
          },
          {
            icon: FileText,
            value: review.approved ? "Reviewed report" : "Draft report",
            label: patient.id,
            color: "amber",
          },
        ].map((item) => (
          <div key={item.label}>
            <span className={`stat-icon ${item.color}`}>
              <item.icon />
            </span>
            <div>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          </div>
        ))}
      </div>
      <Panel title="Patient list" action={<Badge>Sample records</Badge>}>
        <div className="table-scroll patient-worklist">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Postnatal age</th>
                <th>Gestational age</th>
                <th>Birth weight</th>
                <th>
                  <span className="sr-only">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr
                  key={p.id}
                  className={patient.id === p.id ? "selected-patient" : ""}
                >
                  <td>
                    <strong>{p.name}</strong>
                    <small>{p.id}</small>
                  </td>
                  <td>{p.age} days</td>
                  <td>{ageLabel(p.gestationDays)}</td>
                  <td>{p.weight.toLocaleString()} g</td>
                  <td>
                    <Button asChild variant="outline" size="sm">
                      <Link
                        href="/patient"
                        onClick={() => selectPatient(p.id)}
                        aria-label={`Open ${p.name} profile`}
                      >
                        Open profile
                      </Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <section>
        <div className="section-heading">
          <h2>Assessment tools</h2>
        </div>
        <div className="component-grid">
          {tools.map((tool) => (
            <Link
              href={tool.href}
              key={tool.title}
              className={`component-card ${tool.color}`}
            >
              <div className="component-top">
                <span className={`component-icon ${tool.color}`}>
                  <tool.icon size={22} />
                </span>
              </div>
              <h3>{tool.title}</h3>
              <p>{tool.text}</p>
              <span className="component-link">
                Open workspace<span>+</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
