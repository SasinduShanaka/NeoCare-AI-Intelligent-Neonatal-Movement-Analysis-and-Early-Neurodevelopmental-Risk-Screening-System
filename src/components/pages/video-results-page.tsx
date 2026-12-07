"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, Layers, ShieldCheck, Video } from "lucide-react";
import { useDemo } from "@/components/demo-provider";
import { Button } from "@/components/ui/button";
import { Notice, PageHeading, Panel, Simulated } from "@/components/shared";

export function VideoResultsPage() {
  const { assessment } = useDemo();
  const [frame, setFrame] = useState(1);
  const [maskBackground, setMaskBackground] = useState(false);
  const [showAttention, setShowAttention] = useState(false);
  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="M3 · INDEPENDENT VIDEO RESEARCH"
        title="Video recognition results"
        description="A proposed raw-video research workflow, shown with synthetic frame illustrations only."
        action={<Simulated />}
      />
      <Notice tone="warning">
        No trained model runs here. No video is classified, no validated
        movement category is generated, and no performance score is available. A
        local video preview from the assessment page is not analysed.
      </Notice>
      <div className="two-col">
        <Panel
          title="Illustrative frame sequence"
          description="Conceptual temporal sampling · not extracted from a recording."
          action={<Video size={20} />}
        >
          <div
            className={`video-sequence ${maskBackground ? "background-masked" : ""}`}
          >
            {[0, 1, 2].map((index) => (
              <button
                className={`sequence-frame ${frame === index ? "selected" : ""}`}
                key={index}
                onClick={() => setFrame(index)}
                aria-pressed={frame === index}
                aria-label={`Select illustrative frame ${index + 1}`}
              >
                <FrameIllustration index={index} attention={showAttention} />
                <span>Frame {String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
          <div className="chart-toolbar video-controls">
            <label>
              <input
                type="checkbox"
                checked={maskBackground}
                onChange={(event) => setMaskBackground(event.target.checked)}
              />
              Illustrate background masking
            </label>
            <Button
              variant="outline"
              aria-pressed={showAttention}
              onClick={() => setShowAttention((value) => !value)}
            >
              <Eye />
              {showAttention ? "Hide" : "Show"} illustrative attention
            </Button>
          </div>
          <div className="field">
            <label htmlFor="sequence-frame">Sequence position</label>
            <input
              id="sequence-frame"
              type="range"
              min={0}
              max={2}
              step={1}
              value={frame}
              onChange={(event) => setFrame(Number(event.target.value))}
            />
          </div>
          <p className="chart-caption">
            Assessment {assessment.id} is a demo context only. The figures above
            are original schematics; no uploaded or sample video frames are
            shown.
          </p>
        </Panel>
        <div className="page-stack">
          <Panel
            title="Proposed temporal feature workflow"
            description="Research stages to validate—not results from this demonstration."
          >
            <ol className="research-steps">
              <li>
                <span>1</span>
                <div>
                  <strong>Standardize clips</strong>
                  <p>
                    Agree frame rate, clip length, orientation, and visibility
                    rules.
                  </p>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>Represent short sequences</strong>
                  <p>
                    Compare candidate 2D and temporal video models on
                    independent partitions.
                  </p>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <strong>Audit attention and background</strong>
                  <p>
                    Compare unmasked and masked views; inspect whether context
                    dominates.
                  </p>
                </div>
              </li>
              <li>
                <span>4</span>
                <div>
                  <strong>Validate with agreed labels</strong>
                  <p>
                    Only report outputs after label definitions, expert review,
                    and held-out evaluation.
                  </p>
                </div>
              </li>
            </ol>
          </Panel>
          <Panel title="Recognition output">
            <div className="output-placeholder">
              <ShieldCheck size={24} />
              <strong>No classification generated</strong>
              <p>
                Movement labels and their clinical meaning remain to be agreed.
                This frontend intentionally displays no predicted class,
                confidence, or model performance.
              </p>
            </div>
          </Panel>
        </div>
      </div>
      <Panel title="Independent research component">
        <div className="research-link-row">
          <Layers />
          <p>
            M3 studies raw video independently from pose estimation (M1),
            benchmark movement analytics (M2), and clinical-record analysis
            (M4). Shared clinician review does not imply shared model training.
          </p>
          <Button asChild variant="outline">
            <Link href="/methodology">
              M3 methodology <ArrowRight />
            </Link>
          </Button>
        </div>
      </Panel>
    </div>
  );
}

function FrameIllustration({
  index,
  attention,
}: {
  index: number;
  attention: boolean;
}) {
  const shift = index * 6;
  return (
    <svg
      viewBox="0 0 240 150"
      role="img"
      aria-label={`Synthetic schematic frame ${index + 1}`}
    >
      <rect x="4" y="4" width="232" height="142" rx="12" fill="#eef3f6" />
      <rect x="18" y="18" width="54" height="8" rx="4" fill="#d8e2e8" />
      <circle cx="119" cy="48" r="18" fill="#99b8bd" />
      <path d="M101 68L137 68L147 104L92 104Z" fill="#80abae" />
      <path
        d={`M102 74L${76 - shift} ${97 + shift}L${63 - shift} 87M136 74L${164 + shift} 99L178 84M105 102L${91 - shift} 132M133 102L${151 + shift} 130`}
        stroke="#80abae"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      {attention && (
        <ellipse
          cx="119"
          cy="91"
          rx="49"
          ry="35"
          fill="#efb95b"
          opacity=".32"
        />
      )}
      <rect
        x="4"
        y="4"
        width="232"
        height="142"
        rx="12"
        fill="none"
        stroke="#b8cbd2"
      />
    </svg>
  );
}
