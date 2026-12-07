"use client";
import Link from "next/link";
import { FileText, Clock3, ScanLine, Waves } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { Heatmap, PoseView } from "@/components/pose-view";
import { MovementChart, SymmetryChart } from "@/components/charts";
import { Button } from "@/components/ui/button";
import {
  AssessmentFilter,
  Metric,
  PageHeading,
  Panel,
  Simulated,
} from "@/components/shared";
export function DashboardPage() {
  const { assessment, patient, review } = useDemo();
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="ASSESSMENT RESULTS"
        title="Visual dashboard"
        description={`${patient.name} · ${patient.id} · Movement overview`}
        action={<AssessmentFilter />}
      />
      <div className="dashboard-summary">
        <Metric
          label="Sample duration"
          value="60 seconds"
          detail="Simulated recording"
          icon={<Clock3 size={18} />}
        />
        <Metric
          label="Movement views"
          value="4 views"
          detail="Trails, occupancy, timeline, and symmetry"
          icon={<ScanLine size={18} />}
        />
        <Metric
          label="Review window"
          value={`${assessment.window[0]}–${assessment.window[1]} seconds`}
          detail="Preset sample interval"
          icon={<Waves size={18} />}
        />
      </div>
      <div className="dashboard-visuals">
        <Panel
          title="Skeleton movement trails"
          description="Joint paths over time"
          action={<Simulated />}
        >
          <PoseView seed={assessment.seed} />
        </Panel>
        <Panel
          title="Spatial movement heatmap"
          description="Joint occupancy by region"
          action={<Simulated />}
        >
          <Heatmap seed={assessment.seed} />
        </Panel>
      </div>
      <Panel
        title="Movement intensity & smoothness"
        description="Select a metric or time range."
        action={<Simulated />}
      >
        <MovementChart assessment={assessment} />
      </Panel>
      <div className="two-col">
        <Panel
          title="Bilateral movement comparison"
          description="Limb excursion · arbitrary units"
          action={<Simulated />}
        >
          <SymmetryChart seed={assessment.seed} />
        </Panel>
        <Panel title="Clinical review">
          <p>
            {review.approved
              ? `Approved by ${review.initials}`
              : "Awaiting doctor assessment"}
          </p>
          <Button asChild className="mt-4">
            <Link href="/screening">Open doctor review</Link>
          </Button>
        </Panel>
      </div>
      <div className="page-bottom-action">
        <Button asChild>
          <Link href="/report">
            <FileText />
            View the assessment report
          </Link>
        </Button>
      </div>
    </div>
  );
}
