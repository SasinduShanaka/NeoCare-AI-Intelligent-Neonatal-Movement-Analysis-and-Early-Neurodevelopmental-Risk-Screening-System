"use client";
import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  assessments,
  limbData,
  movementData,
  type Assessment,
} from "@/lib/data";

export function MovementChart({
  assessment,
  simple = false,
  currentTime,
}: {
  assessment: Assessment;
  simple?: boolean;
  currentTime?: number;
}) {
  const [mode, setMode] = useState<"intensity" | "smoothness" | "kinematics">(
    "intensity",
  );
  const [kinematicMetric, setKinematicMetric] = useState<
    "velocity" | "acceleration" | "jerk"
  >("velocity");
  const [window, setWindow] = useState("all");
  const [side, setSide] = useState<"both" | "left" | "right">("both");
  const rows = movementData(assessment.seed).filter(
    (r) =>
      window === "all" ||
      (window === "first"
        ? r.time <= 30
        : window === "second"
          ? r.time >= 30
          : r.time >= assessment.window[0] && r.time <= assessment.window[1]),
  );
  const kinematicSeries = {
    velocity: ["velocityLeft", "velocityRight"],
    acceleration: ["accelerationLeft", "accelerationRight"],
    jerk: ["jerkLeft", "jerkRight"],
  } as const;
  const units =
    mode === "intensity"
      ? "a.u."
      : mode === "smoothness"
        ? "a.u."
        : kinematicMetric === "velocity"
          ? "a.u./s"
          : kinematicMetric === "acceleration"
            ? "a.u./s²"
            : "a.u./s³";
  return (
    <div className="chart-block">
      {!simple && (
        <div className="chart-toolbar">
          <div className="segmented" role="group" aria-label="Movement metric">
            <button
              className={mode === "intensity" ? "selected" : ""}
              aria-pressed={mode === "intensity"}
              onClick={() => setMode("intensity")}
            >
              Limb intensity
            </button>
            <button
              className={mode === "smoothness" ? "selected" : ""}
              aria-pressed={mode === "smoothness"}
              onClick={() => setMode("smoothness")}
            >
              Smoothness
            </button>
            <button
              className={mode === "kinematics" ? "selected" : ""}
              aria-pressed={mode === "kinematics"}
              onClick={() => setMode("kinematics")}
            >
              Kinematics
            </button>
          </div>
          <div className="chart-filters">
            {(mode === "intensity" || mode === "kinematics") && (
              <select
                aria-label="Movement side"
                value={side}
                onChange={(event) =>
                  setSide(event.target.value as "both" | "left" | "right")
                }
              >
                <option value="both">Both sides</option>
                <option value="left">Left side</option>
                <option value="right">Right side</option>
              </select>
            )}
            {mode === "kinematics" && (
              <select
                aria-label="Kinematic feature"
                value={kinematicMetric}
                onChange={(e) =>
                  setKinematicMetric(
                    e.target.value as "velocity" | "acceleration" | "jerk",
                  )
                }
              >
                <option value="velocity">Speed</option>
                <option value="acceleration">Acceleration</option>
                <option value="jerk">Jerk</option>
              </select>
            )}
            <select
              aria-label="Timeline range"
              value={window}
              onChange={(e) => setWindow(e.target.value)}
            >
              <option value="all">Full 60 seconds</option>
              <option value="first">0–30 seconds</option>
              <option value="second">30–60 seconds</option>
              <option value="review">
                Review window ({assessment.window[0]}–{assessment.window[1]}s)
              </option>
            </select>
          </div>
        </div>
      )}
      <p className="axis-caption">
        {mode === "intensity"
          ? "Movement intensity"
          : mode === "smoothness"
            ? "Smoothness illustration"
            : `${kinematicMetric === "velocity" ? "Speed" : kinematicMetric} magnitude`}{" "}
        · synthetic {units}
      </p>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart
            data={rows}
            margin={{ top: 12, right: 16, left: -15, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id={`left-${assessment.id}-${simple}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#149b91" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#149b91" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 4"
              vertical={false}
              stroke="#e6edf1"
            />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "#66768b" }}
              tickFormatter={(v) => `${v}s`}
            />
            <YAxis
              domain={mode === "kinematics" ? [0, "auto"] : [0, 100]}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "#66768b" }}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #e1e8ef",
                fontSize: 13,
              }}
              labelFormatter={(v) => `Simulated · ${v} seconds`}
              formatter={(v, name) => [`${v} ${units}`, name]}
            />
            <ReferenceArea
              x1={assessment.window[0]}
              x2={assessment.window[1]}
              fill="#eec66f"
              fillOpacity={0.18}
            />
            {currentTime !== undefined && (
              <ReferenceLine
                x={currentTime}
                stroke="#d39a33"
                strokeWidth={2}
                label={{ value: "Playback", fill: "#9b6f1f", fontSize: 10 }}
              />
            )}
            {mode === "intensity" ? (
              <>
                {(side === "both" || side === "left") && (
                  <Area
                    type="monotone"
                    dataKey="left"
                    name="Left side"
                    stroke="#07988a"
                    strokeWidth={2.5}
                    fill={`url(#left-${assessment.id}-${simple})`}
                    isAnimationActive={false}
                  />
                )}
                {(side === "both" || side === "right") && (
                  <Area
                    type="monotone"
                    dataKey="right"
                    name="Right side"
                    stroke="#5d90d5"
                    strokeWidth={2}
                    fill="transparent"
                    isAnimationActive={false}
                  />
                )}
              </>
            ) : mode === "smoothness" ? (
              <Area
                type="monotone"
                dataKey="smoothness"
                name="Smoothness"
                stroke="#8971bf"
                strokeWidth={2.5}
                fill="#8971bf15"
                isAnimationActive={false}
              />
            ) : (
              <>
                {(side === "both" || side === "left") && (
                  <Area
                    type="monotone"
                    dataKey={kinematicSeries[kinematicMetric][0]}
                    name="Left side"
                    stroke="#07988a"
                    strokeWidth={2.5}
                    fill={`url(#left-${assessment.id}-${simple})`}
                    isAnimationActive={false}
                  />
                )}
                {(side === "both" || side === "right") && (
                  <Area
                    type="monotone"
                    dataKey={kinematicSeries[kinematicMetric][1]}
                    name="Right side"
                    stroke="#5d90d5"
                    strokeWidth={2}
                    fill="transparent"
                    isAnimationActive={false}
                  />
                )}
              </>
            )}
            <Legend
              iconType="circle"
              iconSize={7}
              wrapperStyle={{ fontSize: 13, paddingTop: 12 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="chart-caption">
        Shaded {assessment.window[0]}–{assessment.window[1]}s · Preset review
        window, not a detected anomaly. Kinematic magnitudes are finite
        differences from synthetic intensity samples, not measured motion.
      </p>
      <details className="chart-data">
        <summary>View accessible data table</summary>
        <div className="table-scroll">
          <table>
            <caption>
              Synthetic timeline intensity and finite-difference features;
              derivative units vary by feature
            </caption>
            <thead>
              <tr>
                <th>Time (s)</th>
                <th>Left</th>
                <th>Right</th>
                <th>Smoothness</th>
                <th>Speed L</th>
                <th>Speed R</th>
                <th>Acceleration L</th>
                <th>Acceleration R</th>
                <th>Jerk L</th>
                <th>Jerk R</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.time}>
                  <td>{r.time}</td>
                  <td>{r.left}</td>
                  <td>{r.right}</td>
                  <td>{r.smoothness}</td>
                  <td>{r.velocityLeft}</td>
                  <td>{r.velocityRight}</td>
                  <td>{r.accelerationLeft}</td>
                  <td>{r.accelerationRight}</td>
                  <td>{r.jerkLeft}</td>
                  <td>{r.jerkRight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
export function JointTrajectoryChart({
  seed,
  joint,
}: {
  seed: number;
  joint: string;
}) {
  const raw = Array.from({ length: 21 }, (_, index) =>
    Math.round(
      50 +
        22 * Math.sin(index * 0.42 + seed) +
        9 * Math.sin(index * 1.24 + seed * 0.7),
    ),
  );
  const data = raw.map((value, index) => {
    const values = raw.slice(
      Math.max(0, index - 1),
      Math.min(raw.length, index + 2),
    );
    return {
      frame: index,
      raw: value,
      smoothed: Math.round(
        values.reduce((sum, item) => sum + item, 0) / values.length,
      ),
    };
  });
  return (
    <div className="chart-block">
      <p className="axis-caption">
        Selected joint: {joint} · Synthetic normalized position (a.u.)
      </p>
      <div className="chart-container small-chart">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <LineChart data={data} margin={{ top: 12, right: 12, left: -18 }}>
            <CartesianGrid
              strokeDasharray="3 4"
              vertical={false}
              stroke="#e6edf1"
            />
            <XAxis
              dataKey="frame"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "#66768b" }}
              label={{
                value: "Illustrative frame",
                position: "insideBottom",
                offset: -3,
                fontSize: 10,
                fill: "#8b9cac",
              }}
            />
            <YAxis
              domain={[0, 100]}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "#66768b" }}
            />
            <Tooltip
              formatter={(value, name) => [`${value} a.u.`, name]}
              labelFormatter={(value) => `Illustrative frame ${value}`}
            />
            <Legend
              iconType="circle"
              iconSize={7}
              wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
            />
            <Line
              type="linear"
              dataKey="raw"
              name="Illustrative raw"
              stroke="#8da0af"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={false}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="smoothed"
              name="Illustrative smoothed"
              stroke="#07988a"
              strokeWidth={2.5}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="chart-caption">
        The smoothed trace is a simple illustrative moving average applied to
        synthetic positions. It is not pose-model output or a clinical
        measurement.
      </p>
      <details className="chart-data">
        <summary>View raw and smoothed trajectory values</summary>
        <div className="table-scroll">
          <table>
            <caption>Illustrative synthetic joint positions</caption>
            <thead>
              <tr>
                <th>Frame</th>
                <th>Raw (a.u.)</th>
                <th>Smoothed (a.u.)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.frame}>
                  <td>{row.frame}</td>
                  <td>{row.raw}</td>
                  <td>{row.smoothed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
export function SymmetryChart({ seed }: { seed: number }) {
  const data = limbData(seed);
  return (
    <>
      <div className="chart-container small-chart">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ left: 0, right: 20, top: 10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 4" horizontal={false} />
            <XAxis
              type="number"
              domain={[0, 100]}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              type="category"
              dataKey="limb"
              tickLine={false}
              axisLine={false}
              width={48}
              tick={{ fontSize: 13 }}
            />
            <Tooltip
              labelFormatter={(v) => `Simulated ${v}`}
              formatter={(v, n) => [`${v} a.u.`, n]}
            />
            <Legend
              iconType="circle"
              iconSize={7}
              wrapperStyle={{ fontSize: 13 }}
            />
            <Bar
              dataKey="left"
              name="Left"
              fill="#26a99b"
              radius={[0, 4, 4, 0]}
              barSize={13}
              isAnimationActive={false}
            />
            <Bar
              dataKey="right"
              name="Right"
              fill="#6e9edb"
              radius={[0, 4, 4, 0]}
              barSize={13}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="chart-caption">
        Simulated excursion · Arbitrary units · No clinical reference range
      </p>
      <div className="sr-only">
        {data.map((d) => (
          <p key={d.limb}>
            {d.limb}: left {d.left}, right {d.right} arbitrary units.
          </p>
        ))}
      </div>
    </>
  );
}
export function SampleComparisonChart({
  assessment,
}: {
  assessment: Assessment;
}) {
  const other = assessments.find(
    (record) =>
      record.patientId === assessment.patientId && record.id !== assessment.id,
  );
  if (!other) {
    return (
      <p className="chart-caption">
        No second sample is available for this fictional profile.
      </p>
    );
  }
  const currentFeatures = limbData(assessment.seed);
  const otherFeatures = limbData(other.seed);
  const data = currentFeatures.map((row, index) => ({
    limb: row.limb,
    current: Math.round((row.left + row.right) / 2),
    comparison: Math.round(
      (otherFeatures[index].left + otherFeatures[index].right) / 2,
    ),
  }));
  return (
    <>
      <div className="chart-container small-chart">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <BarChart data={data} margin={{ top: 10, right: 12, left: -18 }}>
            <CartesianGrid
              strokeDasharray="3 4"
              vertical={false}
              stroke="#e6edf1"
            />
            <XAxis
              dataKey="limb"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "#66768b" }}
            />
            <YAxis
              domain={[0, 100]}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "#66768b" }}
            />
            <Tooltip
              formatter={(value) => [`${value} a.u.`, "Mean excursion"]}
            />
            <Legend
              formatter={(name) =>
                name === "current"
                  ? `Current · ${assessment.id}`
                  : `Other sample · ${other.id}`
              }
              iconType="circle"
              iconSize={7}
              wrapperStyle={{ fontSize: 11 }}
            />
            <Bar
              dataKey="current"
              name="current"
              fill="#159b8d"
              radius={[4, 4, 0, 0]}
              isAnimationActive={false}
            />
            <Bar
              dataKey="comparison"
              name="comparison"
              fill="#729bd0"
              radius={[4, 4, 0, 0]}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="chart-caption">
        Illustrative sample-to-sample comparison for the same fictional profile.
        Values are synthetic and are not age norms, clinical thresholds, or
        evidence of change.
      </p>
      <details className="chart-data">
        <summary>View sample comparison table</summary>
        <table>
          <caption>Synthetic mean limb excursion</caption>
          <thead>
            <tr>
              <th>Limb</th>
              <th>{assessment.id}</th>
              <th>{other.id}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.limb}>
                <th scope="row">{row.limb}</th>
                <td>{row.current} a.u.</td>
                <td>{row.comparison} a.u.</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}
export function MovementDistributionChart({
  assessment,
}: {
  assessment: Assessment;
}) {
  const [side, setSide] = useState<"both" | "left" | "right">("both");
  const [window, setWindow] = useState("all");
  const rows = movementData(assessment.seed).filter(
    (row) =>
      window === "all" ||
      (window === "first"
        ? row.time <= 30
        : window === "second"
          ? row.time >= 30
          : row.time >= assessment.window[0] &&
            row.time <= assessment.window[1]),
  );
  const data = Array.from({ length: 5 }, (_, index) => {
    const start = index * 20;
    const end = start + 20;
    const count = rows.filter((row) => {
      const value =
        side === "both"
          ? (row.left + row.right) / 2
          : side === "left"
            ? row.left
            : row.right;
      return value >= start && (index === 4 ? value <= end : value < end);
    }).length;
    return { band: `${start}–${end}`, count };
  });
  const sideLabel = side === "both" ? "Both sides (mean)" : `${side} side`;
  return (
    <div className="chart-block">
      <div className="chart-toolbar">
        <div className="chart-filters">
          <select
            aria-label="Distribution side"
            value={side}
            onChange={(event) =>
              setSide(event.target.value as "both" | "left" | "right")
            }
          >
            <option value="both">Both sides (mean)</option>
            <option value="left">Left side</option>
            <option value="right">Right side</option>
          </select>
          <select
            aria-label="Distribution time range"
            value={window}
            onChange={(event) => setWindow(event.target.value)}
          >
            <option value="all">Full 60 seconds</option>
            <option value="first">0–30 seconds</option>
            <option value="second">30–60 seconds</option>
            <option value="review">
              Review window ({assessment.window[0]}–{assessment.window[1]}s)
            </option>
          </select>
        </div>
      </div>
      <p className="axis-caption">
        Synthetic intensity samples · {sideLabel} · Count per band
      </p>
      <div className="chart-container small-chart">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <BarChart data={data} margin={{ top: 12, right: 12, left: -18 }}>
            <CartesianGrid
              strokeDasharray="3 4"
              vertical={false}
              stroke="#e6edf1"
            />
            <XAxis
              dataKey="band"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "#66768b" }}
              label={{
                value: "Intensity band (a.u.)",
                position: "insideBottom",
                offset: -3,
                fontSize: 10,
                fill: "#8b9cac",
              }}
            />
            <YAxis
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "#66768b" }}
              label={{
                value: "Samples",
                angle: -90,
                position: "insideLeft",
                fontSize: 10,
                fill: "#8b9cac",
              }}
            />
            <Tooltip
              formatter={(value) => [`${value} samples`, "Count"]}
              labelFormatter={(label) => `${label} a.u.`}
            />
            <Bar
              dataKey="count"
              name="Samples"
              fill="#5d90d5"
              radius={[4, 4, 0, 0]}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="chart-caption">
        Synthetic distribution only; not a reference range or clinical
        threshold.
      </p>
      <details className="chart-data">
        <summary>View distribution data table</summary>
        <div className="table-scroll">
          <table>
            <caption>Synthetic movement intensity sample counts</caption>
            <thead>
              <tr>
                <th>Intensity band (a.u.)</th>
                <th>Sample count</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.band}>
                  <td>{row.band}</td>
                  <td>{row.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
