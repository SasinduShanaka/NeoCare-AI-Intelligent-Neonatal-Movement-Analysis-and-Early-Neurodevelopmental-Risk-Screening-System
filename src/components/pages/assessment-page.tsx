"use client";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Film,
  LoaderCircle,
  Play,
  ScanLine,
  ShieldCheck,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { PoseView } from "@/components/pose-view";
import { Button } from "@/components/ui/button";
import {
  AssessmentFilter,
  Notice,
  PageHeading,
  Panel,
  Simulated,
} from "@/components/shared";

const stages = [
  "Prepare recording",
  "Joint tracking",
  "Movement features",
  "Video patterns",
  "Prepare results",
];
export function AssessmentPage() {
  const { assessment, patient, completeAnalysis } = useDemo();
  return (
    <AssessmentSession
      key={assessment.id}
      assessmentId={assessment.id}
      patientName={patient.name}
      seed={assessment.seed}
      onComplete={completeAnalysis}
    />
  );
}
function AssessmentSession({
  assessmentId,
  patientName,
  seed,
  onComplete,
}: {
  assessmentId: string;
  patientName: string;
  seed: number;
  onComplete: () => void;
}) {
  const [source, setSource] = useState<"sample" | "local">("sample");
  const [preview, setPreview] = useState<{
    file: File;
    url: string;
  } | null>(null);
  const file = preview?.file ?? null;
  const url = preview?.url ?? "";
  const [error, setError] = useState("");
  const [mediaError, setMediaError] = useState(false);
  const [verified, setVerified] = useState(false);
  const [stage, setStage] = useState(-1);
  const [saliency, setSaliency] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const running = stage >= 0 && stage < stages.length;
  const done = stage === stages.length;
  useEffect(() => {
    if (!preview) return;
    return () => URL.revokeObjectURL(preview.url);
  }, [preview]);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStage((s) => s + 1), 700);
    return () => clearTimeout(timer);
  }, [stage, running]);
  const notifyComplete = useEffectEvent(onComplete);
  useEffect(() => {
    if (done) notifyComplete();
  }, [done]);
  function acceptFile(incoming?: File) {
    if (!incoming || running) return;
    setError("");
    if (!incoming.type.startsWith("video/")) {
      setError("Choose a video file such as MP4 or WebM.");
      return;
    }
    if (incoming.size > 100 * 1024 * 1024) {
      setError("Choose a video smaller than 100 MB for this local preview.");
      return;
    }
    setPreview({ file: incoming, url: URL.createObjectURL(incoming) });
    setSource("local");
    setStage(-1);
    setVerified(false);
    setMediaError(false);
  }
  function removeFile() {
    setPreview(null);
    setSource("sample");
    setStage(-1);
    setVerified(false);
    setMediaError(false);
    if (inputRef.current) inputRef.current.value = "";
  }
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="RECORDING"
        title="Video assessment"
        description={`${patientName} · Select a recording to begin.`}
        action={<AssessmentFilter />}
      />
      <Notice>
        Local preview only. Videos are not uploaded or analysed; results use
        sample data.
      </Notice>
      <div className="two-col assessment-layout">
        <Panel
          title="Recording"
          description="Sample recording or local video"
          action={<Simulated />}
        >
          <div
            className="segmented source-tabs"
            role="group"
            aria-label="Assessment source"
          >
            <button
              disabled={running}
              className={source === "sample" ? "selected" : ""}
              aria-pressed={source === "sample"}
              onClick={() => {
                setSource("sample");
                setStage(-1);
                setVerified(false);
              }}
            >
              <Film size={16} />
              Sample illustration
            </button>
            <button
              disabled={running}
              className={source === "local" ? "selected" : ""}
              aria-pressed={source === "local"}
              onClick={() => {
                setSource("local");
                setStage(-1);
                setVerified(false);
              }}
            >
              <Upload size={16} />
              Local video
            </button>
          </div>
          {source === "sample" ? (
            <>
              <PoseView seed={seed} />
              <p className="chart-caption">
                60-second sample · Synthetic animation
              </p>
            </>
          ) : (
            <>
              <input
                ref={inputRef}
                type="file"
                accept="video/*"
                className="sr-only"
                aria-label="Choose local video"
                disabled={running}
                onChange={(e) => acceptFile(e.target.files?.[0])}
              />
              {file && url ? (
                <div className="local-preview">
                  <video
                    src={url}
                    controls
                    preload="metadata"
                    onError={() => setMediaError(true)}
                    aria-label="Local video preview"
                  />
                  <div>
                    <span>
                      {file.name} · {(file.size / 1024 / 1024).toFixed(1)} MB
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Remove local video"
                      onClick={removeFile}
                      disabled={running}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                  {mediaError && (
                    <Notice tone="warning">
                      This browser cannot play this file. Try an MP4 or WebM
                      with a supported codec.
                    </Notice>
                  )}
                </div>
              ) : (
                <button
                  className="upload-zone"
                  onClick={() => inputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    acceptFile(e.dataTransfer.files?.[0]);
                  }}
                  disabled={running}
                >
                  <span>
                    <Upload size={28} />
                  </span>
                  <strong>Choose a video or drop it here</strong>
                  <p>MP4, WebM, or another browser-supported video</p>
                  <small>
                    Up to 100 MB · use non-identifiable demonstration footage
                  </small>
                </button>
              )}
              {error && (
                <p role="alert" className="form-error">
                  {error}
                </p>
              )}
            </>
          )}
          <div className="privacy-line">
            <ShieldCheck size={16} />
            Local preview · Cleared when you leave this page
          </div>
        </Panel>
        <div className="page-stack">
          <Panel
            title="Recording-state check"
            description="Awake, calm, supine, with limbs visible."
          >
            <label className="check-label">
              <input
                type="checkbox"
                checked={verified}
                disabled={running}
                onChange={(e) => setVerified(e.target.checked)}
              />
              <span>
                {source === "sample"
                  ? "Use the sample recording state."
                  : "I have reviewed the recording state for this demonstration footage."}
              </span>
            </label>
            <Button
              className="w-full"
              disabled={
                !verified ||
                running ||
                (source === "local" && (!file || mediaError))
              }
              onClick={() => setStage(0)}
            >
              {running ? <LoaderCircle className="animate-spin" /> : <Play />}
              {done
                ? "Run simulation again"
                : running
                  ? "Simulation in progress…"
                  : "Run simulated analysis"}
            </Button>
            {running && (
              <Button
                variant="ghost"
                className="w-full mt-2"
                onClick={() => setStage(-1)}
              >
                Cancel simulation
              </Button>
            )}
          </Panel>
          <Panel title="Analysis progress" action={<Simulated />}>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Simulated analysis progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.max(0, stage) * 20}
            >
              <div style={{ width: `${Math.max(0, stage) * 20}%` }} />
            </div>
            <ol className="analysis-stages">
              {stages.map((label, i) => (
                <li
                  key={label}
                  className={stage > i ? "done" : stage === i ? "current" : ""}
                >
                  <span>
                    {stage > i ? (
                      <Check size={13} />
                    ) : stage === i ? (
                      <LoaderCircle size={13} className="animate-spin" />
                    ) : (
                      i + 1
                    )}
                  </span>
                  {label}
                </li>
              ))}
            </ol>
            <div role="status" aria-live="polite">
              {done ? (
                <div className="analysis-success">
                  <CheckCircle2 size={19} />
                  <strong>Simulated assessment ready</strong>
                  <p>{assessmentId} · Simulated results</p>
                  <Button asChild>
                    <Link href="/movement">
                      <ScanLine />
                      Explore movement findings
                    </Link>
                  </Button>
                </div>
              ) : (
                <p className="muted">
                  {running ? stages[stage] : "Ready to start"}
                </p>
              )}
            </div>
          </Panel>
        </div>
      </div>
      <Panel
        title="Video attention"
        description="Illustrative overlay · not computed from the recording"
        action={<Video size={21} />}
      >
        <div className="two-col">
          <div>
            <h3>Attention overlay</h3>
            <Button
              variant="outline"
              onClick={() => setSaliency(!saliency)}
              aria-pressed={saliency}
            >
              {saliency ? "Hide" : "Show"} illustrative attention map
            </Button>
          </div>
          <div className={`attention-demo ${saliency ? "attention-on" : ""}`}>
            <div className="attention-body">
              <BabyFigure />
              {saliency && <div className="attention-glow" />}
            </div>
            <strong>
              {saliency ? "Illustrative attention overlay" : "Body region"}
            </strong>
            <p>
              {saliency
                ? "Illustrative overlay · Not a model output"
                : "Toggle the overlay to inspect the sample body region."}
            </p>
          </div>
        </div>
      </Panel>
      <Panel
        title="Independent M3 video-recognition research"
        description="Inspect proposed frame-sequence, attention-audit, and masking methods."
      >
        <p>
          This demo does not perform video inference. A local preview is never
          uploaded or analysed, and no movement class or performance score is
          generated.
        </p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/video-results">
            <Video />
            Open M3 recognition results
          </Link>
        </Button>
      </Panel>
    </div>
  );
}
function BabyFigure() {
  return (
    <svg
      viewBox="0 0 220 130"
      role="img"
      aria-label="Schematic body region for a proposed attention audit"
    >
      <rect x="10" y="5" width="200" height="120" rx="15" fill="#edf3f6" />
      <circle cx="110" cy="33" r="16" fill="#abc9c9" />
      <path d="M98 53L122 53L126 88L94 88Z" fill="#abc9c9" />
      <path
        d="M97 58L77 74L66 52M123 58L144 74L155 52M101 88L83 110M119 88L137 110"
        stroke="#abc9c9"
        strokeWidth="10"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
