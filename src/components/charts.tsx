"use client";
import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { limbData, movementData, type Assessment } from "@/lib/data";

export function MovementChart({
  assessment,
  simple = false,
}: {
  assessment: Assessment;
  simple?: boolean;
}) {
  const [mode, setMode] = useState("intensity");
  const [window, setWindow] = useState("all");
  const rows = movementData(assessment.seed).filter(
    (r) =>
      window === "all" || (window === "first" ? r.time <= 30 : r.time >= 30),
  );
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
          </div>
          <select
            aria-label="Timeline range"
            value={window}
            onChange={(e) => setWindow(e.target.value)}
          >
            <option value="all">Full 60 seconds</option>
            <option value="first">0–30 seconds</option>
            <option value="second">30–60 seconds</option>
          </select>
        </div>
      )}
      <p className="axis-caption">
        {mode === "intensity"
          ? "Movement intensity"
          : "Smoothness illustration"}{" "}
        · arbitrary units (a.u.)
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
              domain={[0, 100]}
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
              formatter={(v, name) => [`${v} a.u.`, name]}
            />
            <ReferenceArea
              x1={assessment.window[0]}
              x2={assessment.window[1]}
              fill="#eec66f"
              fillOpacity={0.18}
            />
            {mode === "intensity" ? (
              <>
                <Area
                  type="monotone"
                  dataKey="left"
                  name="Left side"
                  stroke="#07988a"
                  strokeWidth={2.5}
                  fill={`url(#left-${assessment.id}-${simple})`}
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey="right"
                  name="Right side"
                  stroke="#5d90d5"
                  strokeWidth={2}
                  fill="transparent"
                  isAnimationActive={false}
                />
              </>
            ) : (
              <Area
                type="monotone"
                dataKey="smoothness"
                name="Smoothness"
                stroke="#8971bf"
                strokeWidth={2.5}
                fill="#8971bf15"
                isAnimationActive={false}
              />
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
        window, not a detected anomaly.
      </p>
      <details className="chart-data">
        <summary>View accessible data table</summary>
        <div className="table-scroll">
          <table>
            <caption>Synthetic timeline values (arbitrary units)</caption>
            <thead>
              <tr>
                <th>Time (s)</th>
                <th>Left</th>
                <th>Right</th>
                <th>Smoothness</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.time}>
                  <td>{r.time}</td>
                  <td>{r.left}</td>
                  <td>{r.right}</td>
                  <td>{r.smoothness}</td>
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
export function ContributionChart({ seed }: { seed: number }) {
  const data = [
    { name: "Gestational age", contribution: 18 + seed },
    { name: "Birth weight", contribution: 12 + seed },
    { name: "NICU history", contribution: 8 },
    { name: "APGAR scores", contribution: -10 },
    { name: "Postnatal age", contribution: -6 },
  ];
  return (
    <>
      <div className="chart-container contributions">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ left: 0, right: 20, top: 12, bottom: 8 }}
          >
            <CartesianGrid strokeDasharray="3 4" horizontal={false} />
            <XAxis
              type="number"
              domain={[-20, 30]}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={115}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(v) => [
                `${v} arbitrary units`,
                "Illustrative contribution",
              ]}
            />
            <ReferenceLine x={0} stroke="#8b9aae" />
            <Bar
              dataKey="contribution"
              name="Illustrative contribution"
              fill="#609eac"
              radius={3}
              barSize={18}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="chart-caption">
        Illustrative contributions · Not calculated SHAP values or ASD risk
      </p>
      <details className="chart-data">
        <summary>View illustrative contribution values</summary>
        <ul>
          {data.map((d) => (
            <li key={d.name}>
              {d.name}: {d.contribution} arbitrary units
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
