export const routes = [
  {
    href: "/",
    label: "Research introduction",
    icon: "introduction",
    group: "workspace",
  },
  {
    href: "/overview",
    label: "Patient overview",
    icon: "overview",
    group: "workspace",
  },
  {
    href: "/patient",
    label: "Patient profile",
    icon: "patient",
    group: "workspace",
  },
  {
    href: "/assessment",
    label: "Video assessment",
    icon: "video",
    group: "workspace",
  },
  {
    href: "/movement",
    label: "Movement analysis",
    icon: "movement",
    group: "analysis",
  },
  {
    href: "/dashboard",
    label: "Visual dashboard",
    icon: "dashboard",
    group: "analysis",
  },
  {
    href: "/screening",
    label: "Risk & doctor review",
    icon: "screening",
    group: "analysis",
  },
  {
    href: "/video-results",
    label: "Video recognition results",
    icon: "videoResults",
    group: "analysis",
  },
  {
    href: "/risk-analysis",
    label: "Clinical risk-factor analysis",
    icon: "riskAnalysis",
    group: "analysis",
  },
  {
    href: "/report",
    label: "Clinical report",
    icon: "report",
    group: "analysis",
  },
  {
    href: "/methodology",
    label: "Research methodology",
    icon: "research",
    group: "research",
  },
  {
    href: "/collaboration",
    label: "Data & clinical collaboration",
    icon: "collaboration",
    group: "research",
  },
] as const;
export type Section =
  | "overview"
  | "patient"
  | "assessment"
  | "movement"
  | "dashboard"
  | "screening"
  | "video-results"
  | "risk-analysis"
  | "report"
  | "methodology"
  | "collaboration";
export interface Patient {
  id: string;
  name: string;
  sex: string;
  age: number;
  gestationDays: number;
  weight: number;
  delivery: string;
  complications: string;
  familyHistory: string;
  apgar: string;
  nicu: string;
  state: string;
  note: string;
}
export const patients: Patient[] = [
  {
    id: "NC-001",
    name: "Baby A",
    sex: "Female",
    age: 12,
    gestationDays: 274,
    weight: 3150,
    delivery: "Vaginal delivery",
    complications: "None documented",
    familyHistory: "No known family history",
    apgar: "8 / 9",
    nicu: "No admission",
    state: "Awake, calm, supine",
    note: "Fictional term-born neonate for demonstrating the complete assessment workflow.",
  },
  {
    id: "NC-002",
    name: "Baby B",
    sex: "Male",
    age: 18,
    gestationDays: 231,
    weight: 1820,
    delivery: "Caesarean delivery",
    complications: "Prematurity; transient respiratory support",
    familyHistory: "Reported in a sibling",
    apgar: "6 / 8",
    nicu: "12 days",
    state: "Awake, calm, supine",
    note: "Fictional preterm-born neonate to discuss maturity differences. Movement comparisons are not age-adjusted clinical norms.",
  },
  {
    id: "NC-003",
    name: "Baby C",
    sex: "Female",
    age: 7,
    gestationDays: 266,
    weight: 2780,
    delivery: "Assisted vaginal delivery",
    complications: "Jaundice treated with phototherapy",
    familyHistory: "Unknown / not documented",
    apgar: "8 / 9",
    nicu: "2 days",
    state: "State to be verified",
    note: "Fictional record with missing family-history information. Unknown does not mean absent.",
  },
];
export function ageLabel(days: number) {
  return `${Math.floor(days / 7)} weeks ${days % 7} days`;
}
export interface Assessment {
  id: string;
  patientId: string;
  title: string;
  date: string;
  seed: number;
  duration: number;
  window: [number, number];
}
export const assessments: Assessment[] = patients.flatMap((p, i) => [
  {
    id: `${p.id}-A`,
    patientId: p.id,
    title: "Sample A · morning observation",
    date: "08 Dec 2026",
    seed: i + 1,
    duration: 60,
    window: [20, 30] as [number, number],
  },
  {
    id: `${p.id}-B`,
    patientId: p.id,
    title: "Sample B · repeat observation",
    date: "08 Dec 2026",
    seed: i + 5,
    duration: 60,
    window: [40, 50] as [number, number],
  },
]);
// Deterministic, hand-designed demonstration curves. These are not physiological measurements.
export function movementData(seed: number) {
  const intensityRows = Array.from({ length: 31 }, (_, i) => ({
    time: i * 2,
    left: Math.round(
      43 + 17 * Math.sin(i * 0.48 + seed) + 8 * Math.cos(i * 0.92),
    ),
    right: Math.round(
      44 + 14 * Math.sin(i * 0.48 + seed + 0.4) + 6 * Math.cos(i * 0.8),
    ),
    smoothness: Math.round(
      60 + 16 * Math.sin(i * 0.31 + seed) - (i > 9 && i < 15 ? 17 : 0),
    ),
  }));
  const velocityLeft = intensityRows.map((row, index) =>
    index === 0 ? 0 : Math.abs(row.left - intensityRows[index - 1].left) / 2,
  );
  const velocityRight = intensityRows.map((row, index) =>
    index === 0 ? 0 : Math.abs(row.right - intensityRows[index - 1].right) / 2,
  );
  const accelerationLeft = velocityLeft.map((value, index) =>
    index === 0 ? 0 : Math.abs(value - velocityLeft[index - 1]) / 2,
  );
  const accelerationRight = velocityRight.map((value, index) =>
    index === 0 ? 0 : Math.abs(value - velocityRight[index - 1]) / 2,
  );
  return intensityRows.map((row, index) => {
    const jerkLeft =
      index === 0
        ? 0
        : Math.abs(accelerationLeft[index] - accelerationLeft[index - 1]) / 2;
    const jerkRight =
      index === 0
        ? 0
        : Math.abs(accelerationRight[index] - accelerationRight[index - 1]) / 2;

    return {
      ...row,
      velocityLeft: Math.round(velocityLeft[index] * 100) / 100,
      velocityRight: Math.round(velocityRight[index] * 100) / 100,
      accelerationLeft: Math.round(accelerationLeft[index] * 100) / 100,
      accelerationRight: Math.round(accelerationRight[index] * 100) / 100,
      jerkLeft: Math.round(jerkLeft * 100) / 100,
      jerkRight: Math.round(jerkRight * 100) / 100,
    };
  });
}
export function limbData(seed: number) {
  return [
    { limb: "Arms", left: 45 + seed * 2, right: 50 + seed },
    { limb: "Legs", left: 57 - seed, right: 49 + seed * 2 },
  ];
}
export const researchComponents = [
  {
    id: "M1",
    short: "Pose & kinematics",
    title: "Neonatal Pose Estimation & Kinematic Feature Extraction",
    plain: "Where and how does each limb move?",
    description:
      "Track joint positions and describe movement speed, smoothness, complexity, and symmetry.",
    href: "/movement",
    color: "teal",
    input: "Neonatal images and videos with keypoint annotations",
    approaches:
      "HRNet-W32 or ViTPose; torso-centered normalization; Kalman or Savitzky–Golay filtering. Proposed 5-second windows with 50% overlap for velocity, acceleration, dimensionless jerk, entropy, FFT power, cross-correlation, and spatial excursion.",
    evaluation:
      "PCK, OKS, MPJPE, temporal jitter, and kinematic feature stability.",
    gap: "Adult pose models and detection jitter may distort measurements in supine neonates.",
    novelty:
      "Investigate neonatal adaptation combined with reliable, interpretable kinematic measurements.",
  },
  {
    id: "M2",
    short: "Visual analytics",
    title:
      "Interactive Neonatal Movement Pattern Analysis & Visualization Dashboard",
    plain: "Which movements deserve a closer look?",
    description:
      "Translate trajectories into visual evidence that a clinician can explore and review.",
    href: "/dashboard",
    color: "blue",
    input:
      "Independent benchmark skeleton trajectories; later, compatible M1 outputs",
    approaches:
      "Postmenstrual-age reference distributions; Mann–Whitney U with FDR correction and Cliff’s delta; feature selection within training folds; Isolation Forest, One-Class SVM, or Gaussian Mixture Models for temporal anomaly localization.",
    evaluation:
      "Effect sizes, window-level AUROC/PR-AUC, reference-distribution calibration, and specialist usability.",
    gap: "A video-level label does not explain which limb, time window, or age reference matters.",
    novelty:
      "Investigate age-aware statistical profiling and timestamp localization alongside trails, heatmaps, and symmetry views.",
  },
  {
    id: "M3",
    short: "Video recognition",
    title: "Video-Based Movement Recognition",
    plain: "What patterns appear across video frames?",
    description:
      "Study movement sequences directly from video, independently of the pose pipeline.",
    href: "/video-results",
    color: "purple",
    input: "Raw neonatal video clips with clinically defined movement labels",
    approaches:
      "Standardize frame rate, size, orientation, and clip length. Compare a 2D CNN baseline with 3D CNN, CNN-LSTM, and Video Transformer models. Audit Grad-CAM/saliency and background-masking ablations.",
    evaluation:
      "Neonate-independent macro F1, AUROC, PR-AUC, confusion matrices, and background-confounding checks.",
    gap: "A model may learn cot surroundings or medical equipment instead of movement.",
    novelty:
      "Investigate temporal-model performance and explicit background-confounding audits in the neonatal cohort.",
  },
  {
    id: "M4",
    short: "Clinical risk factors",
    title: "Clinical Risk-Factor Analysis",
    plain: "How does the birth history add context?",
    description:
      "Investigate perinatal factors using interpretable statistical and machine learning methods.",
    href: "/risk-analysis",
    color: "amber",
    input: "De-identified perinatal and neonatal clinical records",
    approaches:
      "Missingness analysis and statistical association tests; Logistic Regression/regularized GLM, Random Forest, XGBoost, or LightGBM. Examine calibration, SHAP attributions, and regression odds ratios.",
    evaluation:
      "Subject-level AUROC/PR-AUC, F1, Brier score, confidence intervals, and preterm/term subgroup reliability.",
    gap: "Prematurity, missing clinical data, and uncalibrated predictions can undermine interpretation.",
    novelty:
      "Investigate transparent perinatal modeling with calibration and subgroup evaluation. Association is not causation.",
  },
] as const;
export const limitations =
  "Synthetic demonstration only. No trained model, clinical reference ranges, validated thresholds, or diagnostic probabilities are implemented. Neonatal movement categories and unusual movement scores are not ASD diagnoses. Outcome labels, longitudinal follow-up, data availability, and clinical validation remain to be agreed.";
