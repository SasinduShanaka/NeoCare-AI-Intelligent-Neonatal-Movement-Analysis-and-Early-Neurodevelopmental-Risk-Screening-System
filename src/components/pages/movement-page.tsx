"use client";
import Link from "next/link";
import {
  Activity,
  ChartNoAxesCombined,
  Gauge,
  MoveHorizontal,
  Waves,
} from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { PoseView } from "@/components/pose-view";
import { MovementChart, SymmetryChart } from "@/components/charts";
import { Button } from "@/components/ui/button";
import {
  AssessmentFilter,
  Notice,
  PageHeading,
  Panel,
  Simulated,
} from "@/components/shared";
export function MovementPage() {
  const { assessment, completed } = useDemo();
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="MOVEMENT ASSESSMENT"
        title="Movement analysis"
        description={`${assessment.patientId} · Joint tracking and limb movement.`}
        action={<AssessmentFilter />}
      />
      <Notice>
        {completed
          ? "Analysis complete · Simulated results"
          : "Sample assessment · Simulated results"}
      </Notice>
      <div className="two-col">
        <Panel
          title="Joint tracking & movement trails"
          description="Playback and joint trails"
          action={<Simulated />}
        >
          <PoseView seed={assessment.seed} />
        </Panel>
        <div className="page-stack">
          <Panel
            title="Left–right movement comparison"
            description="Limb excursion · arbitrary units"
            action={<Simulated />}
          >
            <SymmetryChart seed={assessment.seed} />
          </Panel>
          <Panel title="Movement features">
            <div className="feature-list">
              {[
                {
                  icon: MoveHorizontal,
                  title: "Symmetry",
                  text: "Left–right timing and movement extent.",
                },
                {
                  icon: Waves,
                  title: "Variability & complexity",
                  text: "Variation in movement over time.",
                },
                {
                  icon: Gauge,
                  title: "Speed & smoothness",
                  text: "Changes in movement speed.",
                },
                {
                  icon: Activity,
                  title: "Temporal patterns",
                  text: "Movement patterns across the recording.",
                },
              ].map((f) => (
                <div key={f.title}>
                  <span>
                    <f.icon size={18} />
                  </span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
      <Panel
        title="Movement over time"
        description="Select a metric or time range."
        action={<Simulated />}
      >
        <MovementChart assessment={assessment} />
      </Panel>
      <div className="page-bottom-action">
        <Button asChild>
          <Link href="/dashboard">
            <ChartNoAxesCombined />
            Open the visual dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}
