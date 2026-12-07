"use client";
import { useEffect, useId, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const jointNames = [
  "Head",
  "Neck",
  "Right shoulder",
  "Left shoulder",
  "Right elbow",
  "Left elbow",
  "Right wrist",
  "Left wrist",
  "Right hip",
  "Left hip",
  "Right knee",
  "Left knee",
  "Right ankle",
  "Left ankle",
];

export function PoseView({
  compact = false,
  dark = false,
  seed = 1,
  selectedJoint,
  onJointChange,
  frameOverride,
  showPlaybackControls = true,
}: {
  compact?: boolean;
  dark?: boolean;
  seed?: number;
  selectedJoint?: string;
  onJointChange?: (joint: string) => void;
  frameOverride?: number;
  showPlaybackControls?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [localFrame, setLocalFrame] = useState(12);
  const [trails, setTrails] = useState(true);
  const [skeleton, setSkeleton] = useState(true);
  const [limb, setLimb] = useState("all");
  const [localJoint, setLocalJoint] = useState("Head");
  const joint = selectedJoint ?? localJoint;
  const frame = frameOverride ?? localFrame;
  const gridId = useId();
  useEffect(() => {
    if (!playing || frameOverride !== undefined) return;
    const timer = setInterval(
      () => setLocalFrame((value) => (value + 1) % 61),
      120,
    );
    return () => clearInterval(timer);
  }, [frameOverride, playing]);
  const swing = Math.sin(frame * 0.16 + seed) * 15;
  const points = [
    [200, 82],
    [175, 130],
    [225, 130],
    [143 - swing, 161],
    [255 + swing, 158],
    [130 - swing, 113 + swing],
    [275 + swing, 112 - swing],
    [181, 217],
    [219, 217],
    [155 - swing, 261],
    [241 + swing, 254],
    [137 - swing, 300],
    [269 + swing, 291],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 2],
    [1, 3],
    [3, 5],
    [2, 4],
    [4, 6],
    [1, 7],
    [2, 8],
    [7, 8],
    [7, 9],
    [9, 11],
    [8, 10],
    [10, 12],
  ];
  const hiddenJoint = (index: number) =>
    limb === "arms"
      ? [9, 10, 11, 12].includes(index)
      : limb === "legs"
        ? [3, 4, 5, 6].includes(index)
        : false;
  return (
    <div
      className={cn(
        "pose-view",
        dark && "pose-dark",
        compact && "pose-compact",
      )}
    >
      <div className="pose-meta">
        <span>
          <span className="live-dot" />
          ILLUSTRATIVE POSE
        </span>
        <span>{String(frame).padStart(2, "0")} / 60 s</span>
      </div>
      <svg
        viewBox="0 0 400 340"
        role="img"
        aria-label="Animated synthetic skeleton showing joint positions and movement trails, not a real infant recording"
      >
        <defs>
          <pattern
            id={gridId}
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 25 0 L 0 0 0 25"
              fill="none"
              stroke="currentColor"
              strokeWidth=".5"
              opacity=".15"
            />
          </pattern>
        </defs>
        <rect width="400" height="340" fill={`url(#${gridId})`} />
        <ellipse
          cx="200"
          cy="180"
          rx="125"
          ry="150"
          fill="none"
          stroke="currentColor"
          opacity=".09"
          strokeDasharray="4 7"
        />
        <path
          d="M174 121 Q150 135 164 185 L174 221 Q197 239 227 219 L239 161 Q241 125 224 121Z"
          fill={dark ? "#63d9c91a" : "#d6eee9"}
        />
        <circle
          cx="200"
          cy="80"
          r="35"
          fill={dark ? "#63d9c910" : "#eaf5f2"}
          stroke="currentColor"
          strokeOpacity=".2"
        />
        {trails &&
          [5, 6, 11, 12]
            .filter((index) => !hiddenJoint(index))
            .map((index, i) => (
              <g key={index}>
                {[1, 2, 3, 4].map((j) => (
                  <ellipse
                    key={j}
                    cx={points[index][0] + (i % 2 ? -1 : 1) * j * 5}
                    cy={points[index][1] + j * 2}
                    rx={12 + j * 5}
                    ry={8 + j * 4}
                    transform={`rotate(${i % 2 ? -35 : 35} ${points[index][0]} ${points[index][1]})`}
                    fill="none"
                    stroke={i % 2 ? "#54a4e8" : "#2dc5b4"}
                    opacity={0.34 - j * 0.055}
                    strokeWidth="1.5"
                  />
                ))}
              </g>
            ))}
        {skeleton &&
          edges.map(([a, b], i) =>
            hiddenJoint(a) || hiddenJoint(b) ? null : (
              <line
                key={i}
                x1={points[a][0]}
                y1={points[a][1]}
                x2={points[b][0]}
                y2={points[b][1]}
                stroke={i % 2 ? "#53a6e7" : "#25baa8"}
                strokeWidth="4"
                strokeLinecap="round"
              />
            ),
          )}
        {points.map(([x, y], i) =>
          hiddenJoint(i) ? null : (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={joint === jointNames[i] ? 7 : i === 0 ? 5 : 4.5}
              fill={
                joint === jointNames[i] ? "#f2c66d" : dark ? "#b1f3e9" : "#fff"
              }
              stroke={i % 2 ? "#338dcf" : "#159f90"}
              strokeWidth="2"
            />
          ),
        )}
        <text x="38" y="166" fill="currentColor" fontSize="11" opacity=".6">
          RIGHT
        </text>
        <text x="320" y="166" fill="currentColor" fontSize="11" opacity=".6">
          LEFT
        </text>
      </svg>
      {!compact && showPlaybackControls && (
        <div className="pose-controls">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? "Pause illustration" : "Play illustration"}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
          <input
            type="range"
            min="0"
            max="60"
            value={frame}
            onChange={(e) => {
              setPlaying(false);
              setLocalFrame(Number(e.target.value));
            }}
            aria-label="Illustration time"
          />
          <Button
            variant="ghost"
            size="icon"
            aria-label="Reset illustration"
            onClick={() => {
              setLocalFrame(0);
              setPlaying(false);
            }}
          >
            <RotateCcw />
          </Button>
          <label>
            <input
              type="checkbox"
              checked={trails}
              onChange={(e) => setTrails(e.target.checked)}
            />
            Trails
          </label>
          <label>
            <input
              type="checkbox"
              checked={skeleton}
              onChange={(e) => setSkeleton(e.target.checked)}
            />
            Skeleton
          </label>
          <label className="pose-select">
            Limb
            <select
              aria-label="Pose limb selection"
              value={limb}
              onChange={(e) => setLimb(e.target.value)}
            >
              <option value="all">All limbs</option>
              <option value="arms">Arms</option>
              <option value="legs">Legs</option>
            </select>
          </label>
          <label className="pose-select">
            Joint
            <select
              aria-label="Pose joint selection"
              value={joint}
              onChange={(e) => {
                setLocalJoint(e.target.value);
                onJointChange?.(e.target.value);
              }}
            >
              {jointNames.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        </div>
      )}
      <div className="pose-legend">
        <span>
          <i />
          Joint tracking
        </span>
        <span>
          <i />
          Movement trails
        </span>
        <span>Simulated · no video inference</span>
      </div>
    </div>
  );
}

export function Heatmap({ seed = 1 }: { seed?: number }) {
  const [limb, setLimb] = useState("arms");
  return (
    <div>
      <div className="segmented" role="group" aria-label="Heatmap body region">
        <button
          aria-pressed={limb === "arms"}
          className={limb === "arms" ? "selected" : ""}
          onClick={() => setLimb("arms")}
        >
          Arms
        </button>
        <button
          aria-pressed={limb === "legs"}
          className={limb === "legs" ? "selected" : ""}
          onClick={() => setLimb("legs")}
        >
          Legs
        </button>
      </div>
      <svg
        viewBox="0 0 320 180"
        className="heatmap"
        role="img"
        aria-label={`Simulated ${limb} spatial occupancy heatmap. Warmer cells show greater synthetic occupancy.`}
      >
        {Array.from({ length: 180 }, (_, i) => {
          const x = i % 18;
          const y = Math.floor(i / 18);
          const center = limb === "arms" ? 5 + seed * 0.3 : 10 - seed * 0.2;
          const value =
            Math.exp(-((x - center) ** 2 / 13 + (y - 4) ** 2 / 5)) +
            0.65 * Math.exp(-((x - 12) ** 2 / 8 + (y - 6) ** 2 / 6));
          return (
            <rect
              key={i}
              x={x * 17 + 7}
              y={y * 17 + 4}
              width="15"
              height="15"
              rx="2"
              fill={
                value > 0.75
                  ? "#eac567"
                  : value > 0.45
                    ? "#75d5bc"
                    : value > 0.18
                      ? "#3ba99b"
                      : "#e4f2ef"
              }
            >
              <title>{`Synthetic cell occupancy: ${Math.round(value * 60)} a.u.`}</title>
            </rect>
          );
        })}
      </svg>
      <div className="heatmap-legend">
        <span>Less occupancy</span>
        <div />
        <span>More occupancy</span>
      </div>
      <p className="chart-caption">
        Simulated occupancy · No clinical reference range
      </p>
    </div>
  );
}
