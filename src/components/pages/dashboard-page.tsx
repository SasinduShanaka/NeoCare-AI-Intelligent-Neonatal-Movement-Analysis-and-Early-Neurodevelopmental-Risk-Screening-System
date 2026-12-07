"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Clock3, Pause, Play, ScanLine, Waves } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { Heatmap, PoseView } from "@/components/pose-view";
import {
  MovementChart,
  MovementDistributionChart,
  SampleComparisonChart,
  SymmetryChart,
} from "@/components/charts";
import { Button } from "@/components/ui/button";
import {
  AssessmentFilter,
  Metric,
  PageHeading,
  Panel,
  Simulated,
} from "@/components/shared";
import { ageLabel } from "@/lib/data";
export function DashboardPage() {
  const { assessment } = useDemo();
  return <DashboardContent key={assessment.id} />;
}

function DashboardContent() {
  const { assessment, patient, review, setReviewWindow } = useDemo();
  const [frame, setFrame] = useState(12);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () => setFrame((value) => (value + 1) % (assessment.duration + 1)),
      220,
    );
    return () => clearInterval(timer);
  }, [assessment.duration, playing]);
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
          value="6 views"
          detail="Playback, heatmap, timelines, comparison, distribution, and symmetry"
          icon={<ScanLine size={18} />}
        />
        <Metric
          label="Review window"
          value={`${assessment.window[0]}–${assessment.window[1]} seconds`}
          detail="Preset sample interval"
          icon={<Waves size={18} />}
        />
      </div>
      <Panel
        title="Synchronized movement playback"
        description="Move the playhead to inspect the pose illustration and timeline together."
        action={<Simulated />}
      >
        <div className="synchronized-playback">
          <PoseView
            seed={assessment.seed}
            frameOverride={frame}
            showPlaybackControls={false}
          />
          <div className="playback-controls">
            <Button
              variant="outline"
              onClick={() => setPlaying((value) => !value)}
              aria-label={
                playing
                  ? "Pause synchronized playback"
                  : "Play synchronized playback"
              }
            >
              {playing ? <Pause /> : <Play />}
              {playing ? "Pause" : "Play"}
            </Button>
            <label htmlFor="synchronized-time">
              Synchronized movement time <strong>{frame} seconds</strong>
            </label>
            <input
              id="synchronized-time"
              type="range"
              min={0}
              max={assessment.duration}
              step={1}
              value={frame}
              onChange={(event) => {
                setPlaying(false);
                setFrame(Number(event.target.value));
              }}
            />
          </div>
        </div>
      </Panel>
      <div className="dashboard-visuals">
        <Panel
          title="Spatial movement heatmap"
          description="Where synthetic joint locations appear in the sample."
          action={<Simulated />}
        >
          <Heatmap seed={assessment.seed} />
        </Panel>
        <Panel
          title="Age-aware reference concept"
          description={`Postmenstrual age context · ${ageLabel(patient.gestationDays + patient.age)}`}
          action={<Waves size={18} />}
        >
          <div className="reference-concept">
            <div className="reference-current">
              <span>Current fictional profile</span>
              <strong>{ageLabel(patient.gestationDays + patient.age)}</strong>
            </div>
            <div className="reference-connector" aria-hidden="true">
              →
            </div>
            <div className="reference-future">
              <span>Future age-matched cohort</span>
              <strong>Not available</strong>
            </div>
          </div>
          <p className="chart-caption">
            No normative band or expected value is invented. Age-aware
            comparison would require an appropriate, sufficiently sized,
            clinically validated reference cohort.
          </p>
        </Panel>
      </div>
      <Panel
        title="Movement timeline & kinematics"
        description="Explore intensity, smoothness, speed, acceleration, or jerk."
        action={<Simulated />}
      >
        <div className="review-window-controls">
          <div>
            <label htmlFor="review-window-start">
              Review window start <strong>{assessment.window[0]} s</strong>
            </label>
            <input
              id="review-window-start"
              type="range"
              min={0}
              max={assessment.window[1] - 2}
              step={2}
              value={assessment.window[0]}
              onChange={(event) =>
                setReviewWindow([
                  Number(event.target.value),
                  assessment.window[1],
                ])
              }
            />
          </div>
          <div>
            <label htmlFor="review-window-end">
              Review window end <strong>{assessment.window[1]} s</strong>
            </label>
            <input
              id="review-window-end"
              type="range"
              min={assessment.window[0] + 2}
              max={assessment.duration}
              step={2}
              value={assessment.window[1]}
              onChange={(event) =>
                setReviewWindow([
                  assessment.window[0],
                  Number(event.target.value),
                ])
              }
            />
          </div>
        </div>
        <MovementChart assessment={assessment} currentTime={frame} />
        <p className="chart-caption">
          Playback position: {frame} s · The vertical playhead follows the pose
          illustration above. The shaded interval is a clinician-adjustable
          review aid, not a detected anomaly.
        </p>
      </Panel>
      <div className="two-col">
        <Panel
          title="Bilateral movement comparison"
          description="Limb excursion · arbitrary units"
          action={<Simulated />}
        >
          <SymmetryChart seed={assessment.seed} />
        </Panel>
        <Panel
          title="Sample A/B comparison"
          description="Compare two synthetic samples from this fictional profile."
          action={<Simulated />}
        >
          <SampleComparisonChart assessment={assessment} />
        </Panel>
        <Panel
          title="Movement intensity distribution"
          description="Compare sample counts across intensity bands."
          action={<Simulated />}
        >
          <MovementDistributionChart assessment={assessment} />
        </Panel>
      </div>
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
