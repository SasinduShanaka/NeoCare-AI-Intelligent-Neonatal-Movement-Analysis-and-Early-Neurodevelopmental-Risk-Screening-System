"use client";
import Link from "next/link";
import {
  ArrowRight,
  ChartNoAxesCombined,
  ClipboardList,
  Dna,
  ScanLine,
  Video,
} from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { researchComponents } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Notice, PageHeading, Panel, Simulated } from "@/components/shared";

const componentIcons = [ScanLine, ChartNoAxesCombined, Video, Dna];

export function WelcomePage() {
  const { startGuidedDemo } = useDemo();
  return (
    <div className="page-stack welcome-page">
      <PageHeading
        eyebrow="NEONATAL MOVEMENT RESEARCH · FRONTEND DEMONSTRATION"
        title="Earlier insight. Better-informed conversations."
        description="A research prototype exploring how neonatal movement and clinical context might be described and reviewed for infants aged 0–28 postnatal days."
        action={<Simulated>Research prototype</Simulated>}
      />
      <Notice tone="warning">
        This demonstration uses fictional records and synthetic illustrations.
        It does not analyse video, estimate autism risk, diagnose, or replace a
        paediatrician’s assessment.
      </Notice>
      <section className="welcome-hero">
        <div className="welcome-copy">
          <span className="eyebrow">THE RESEARCH QUESTION</span>
          <h2>
            How can early movement evidence be made clearer to clinicians?
          </h2>
          <p>
            Neonatal movement contains complex patterns that can be difficult to
            summarize consistently. This final-year Data Science project
            proposes independent research into pose and kinematics, movement
            visualization, video-based analysis, and perinatal clinical context.
          </p>
          <p>
            The long-term aim is to explore whether understandable evidence
            could support earlier discussion and follow-up planning. Any benefit
            is a research question—not an established outcome.
          </p>
          <div className="welcome-actions">
            <Button asChild size="lg" onClick={startGuidedDemo}>
              <Link href="/patient">
                Start interactive demo <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/overview">
                <ClipboardList /> Open patient workspace
              </Link>
            </Button>
          </div>
          <p className="welcome-population">
            Target population: neonates aged 0–28 days after birth, including
            preterm and term infants.
          </p>
        </div>
        <SystemOverview />
      </section>
      <section
        className="welcome-components"
        aria-labelledby="components-title"
      >
        <div className="section-heading">
          <div>
            <span className="eyebrow">FOUR INDEPENDENT RESEARCH STREAMS</span>
            <h2 id="components-title">
              Separate questions, shared clinical context
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/methodology">Explore research methods</Link>
          </Button>
        </div>
        <div className="component-grid">
          {researchComponents.map((component, index) => {
            const Icon = componentIcons[index];
            return (
              <Link
                href={component.href}
                key={component.id}
                className={`component-card ${component.color}`}
              >
                <div className="component-top">
                  <span className={`component-icon ${component.color}`}>
                    <Icon size={22} />
                  </span>
                  <span className="component-code">{component.id}</span>
                </div>
                <h3>{component.short}</h3>
                <p>{component.plain}</p>
                <span className="component-link">
                  Open research view<span>+</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <Panel
        title="A clinician-centred research platform"
        description="The interface organizes proposed evidence for discussion while preserving independent clinical judgment."
      >
        <div className="welcome-principles">
          <div>
            <strong>Potential benefit to investigate</strong>
            <p>
              Clearer movement summaries, time points for review, transparent
              missingness, and a documented clinician conversation.
            </p>
          </div>
          <div>
            <strong>What this prototype can show</strong>
            <p>
              Navigation, fictional patient profiles, sample charts, and an
              independent doctor-review workflow.
            </p>
          </div>
          <div>
            <strong>What remains unproven</strong>
            <p>
              Data availability, clinical validity, predictive performance,
              benefit to care, and any diagnostic use.
            </p>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function SystemOverview() {
  return (
    <div className="system-overview" aria-label="Conceptual system diagram">
      <div className="system-overview-title">
        <strong>Proposed research map</strong>
        <span>Independent workstreams · shared clinician review</span>
      </div>
      <div className="system-streams">
        {researchComponents.map((component) => (
          <div className="system-stream" key={component.id}>
            <span>{component.id}</span>
            <div>
              <strong>{component.short}</strong>
              <small>
                {component.id === "M1"
                  ? "Pose / movement sequences"
                  : component.id === "M2"
                    ? "Benchmark trajectories"
                    : component.id === "M3"
                      ? "Raw video"
                      : "Clinical records"}
              </small>
            </div>
            <i aria-hidden="true">→</i>
          </div>
        ))}
      </div>
      <div className="system-destination">
        <span>Clinician review</span>
        <small>Independent judgment · no automated risk decision</small>
      </div>
      <p className="chart-caption">
        Conceptual only. M1–M4 are not presented as dependent training stages.
      </p>
    </div>
  );
}
