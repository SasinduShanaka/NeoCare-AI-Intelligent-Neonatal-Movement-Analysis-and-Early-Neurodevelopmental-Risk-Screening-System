"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ChartNoAxesCombined,
  Gauge,
  MoveHorizontal,
  Video,
  Waves,
} from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { PoseView } from "@/components/pose-view";
import {
  JointTrajectoryChart,
  MovementChart,
  SymmetryChart,
} from "@/components/charts";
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
  const [selectedJoint, setSelectedJoint] = useState("Head");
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
          <PoseView
            seed={assessment.seed}
            selectedJoint={selectedJoint}
            onJointChange={setSelectedJoint}
          />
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
                  title: "Acceleration & jerk",
                  text: "Proposed changes in speed and acceleration; sensitive to tracking noise.",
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
      <Panel
        title="Illustrative raw and smoothed joint trajectory"
        description="Select a joint in the pose view to update this comparison."
        action={<Simulated />}
      >
        <JointTrajectoryChart seed={assessment.seed} joint={selectedJoint} />
      </Panel>
      <div className="notice">
        <div>
          <strong>How to read these proposed features</strong>
          <p>
            Velocity describes change in position over time; acceleration
            describes change in velocity. Symmetry compares left and right
            movement, while variability describes how much a feature changes
            over a window. Pose jitter, occlusion, and smoothing choices can
            affect every measure. All values here are synthetic illustrations.
          </p>
        </div>
      </div>
      <div className="page-bottom-action">
        <Button asChild>
          <Link href="/dashboard">
            <ChartNoAxesCombined />
            Open the visual dashboard
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/video-results">
            <Video />
            View independent M3 research
          </Link>
        </Button>
      </div>
    </div>
  );
}
