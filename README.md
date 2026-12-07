# NeoCare AI

A complete frontend-only research demonstration for a supervisor and paediatrician meeting. Built with Next.js App Router, TypeScript, Tailwind CSS, locally owned shadcn/ui primitives, Recharts, and Lucide React.

**Research prototype — not a clinically validated diagnostic tool. All records, charts, movement trajectories, feature contributions, and analytical results are synthetic. There are no trained models or clinical predictions.**

## Run locally

Use Node.js 20.9 or newer (Node 22 LTS recommended).

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. No environment variables, database, account, or API keys are required. No external font or image requests are used.

```bash
npm run typecheck
npm run build
npm start
```

The committed `package-lock.json` records the tested dependency versions. All eight pages are prerendered; there are no API routes, server actions, authentication, or application backend.

## Deploy on Vercel

1. Push this repository to your GitHub account.
2. In Vercel, select **Add New → Project** and import the repository.
3. Select the **Next.js** framework preset and the repository root directory.
4. Use `npm ci` for installation and `npm run build` for the build. Leave the output directory at its Next.js default.
5. Select Node.js 22.x or a supported newer LTS release and deploy. No environment variables are needed.

This delivery prepares the application for Vercel; it does not create a Vercel project or publish a URL. See the [Next.js deployment documentation](https://nextjs.org/docs/app/getting-started/deploying).

## Suggested meeting walkthrough

1. **System overview** (`/`): introduce the clinical research question and four independent streams.
2. **Patient profile** (`/patient`): select Baby A, B, or C. All are fictional. Compare gestational, postnatal, and postmenstrual age.
3. **Video assessment** (`/assessment`): use the sample skeleton animation or select a non-identifiable local demonstration video. Acknowledge the proposed state checklist and run the approximately 3.5-second simulation. The progress can be cancelled.
4. **Movement analysis** (`/movement`): play/pause/scrub the illustrative joint animation, toggle trails, and compare left/right features. Explain the M1 measurements.
5. **Visual dashboard** (`/dashboard`): change sample A/B, switch intensity/smoothness, change time ranges, inspect the accessible data table, and select arm/leg heatmaps. Discuss the preselected review window.
6. **Risk & doctor review** (`/screening`): review M4 clinical factors and the illustrative explanation chart, then open **Doctor?s assessment & decision**. The doctor selects evidence sources, records observations, chooses concern / no current concern / unable to determine, and enters clinical reasoning and a follow-up plan. No risk decision is generated or preselected by the system.
7. **Clinical report** (`/report`): save a draft or explicitly approve the doctor?s fictional decision. Approval requires an evidence source, observations, risk selection, reasoning, follow-up plan, reviewer initials, and confirmation. Optional motor impressions and responses to system evidence remain available. Use **Print / save PDF** to invoke the browser print dialog. Saved notes are specific to the current patient and sample.
8. **Research methodology** (`/methodology`): explore M1–M4 tabs, validation requirements, and questions that require the doctor’s input.

The top-bar patient selector is available throughout. Sample assessments are preloaded, so pages can also be explored independently before running the simulation.

## Four-component source alignment

Primary supplied sources:

- _Comprehensive Neonatal Research Proposal (Supervisor-Revised)_, version 2.0, 4 December 2026.
- _Revised Neonatal AI System_ presentation.
- The supplied visualization screenshot (trails, heatmaps, timelines, bilateral comparison, and clinician review).
- The supplied frontend technology-stack screenshot and the explicit implementation request.

The supplied documents define research content, not executable implementation instructions. The user’s frontend-only requirements take precedence over the proposal’s future FastAPI backend.

| Component | Faithfully represented research scope                                                                                                                                                          | Demo location                                    |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| M1        | Neonatal pose estimation **and** kinematic feature extraction; neonatal pose adaptation, smoothing, velocity/acceleration, jerk, entropy, spectral and bilateral features                      | Movement analysis, video assessment, methodology |
| M2        | Independent statistical profiling, postmenstrual-age references, temporal anomaly localization, and interactive visual analytics; can start from benchmark trajectories without waiting for M1 | Visual dashboard, methodology                    |
| M3        | Raw-video movement recognition; 2D baseline versus 3D CNN/CNN-LSTM/Video Transformer, saliency and background-confounding audits                                                               | Video assessment, methodology                    |
| M4        | Perinatal clinical risk-factor analysis; missingness, statistical tests, interpretable ML, calibration, SHAP, subgroup evaluation                                                              | Risk & doctor review, methodology                    |

Source mapping: proposal §§8, 11–13 and presentation slides 3–6 for architecture and methods; proposal §8.2 and slide 7 for clinician workflow; proposal §§12, 15 and slide 8 for validation/governance; proposal page 2 and appendices A–C for open clinical decisions.

The scope is neonatal postnatal age 0–28 days, including preterm and term infants. Later fidgety-movement assessment is excluded. Family history is included as requested by the user, but its definition and use as a predictor remain pending clinical agreement. It has no assigned contribution in the mock attribution chart.

No unverified literature claims or performance results are presented as established findings. Candidate datasets, algorithms, and contributions are described as proposals. Outcome labels, cohort counts, dataset pairing, recording protocol, and longitudinal follow-up remain open. No age-normalized clinical scores are fabricated.

## Data, privacy, and state

- Three fictional patients and two synthetic sample assessments per patient are in `src/lib/data.ts`.
- Numeric curves are deterministic, hand-designed arbitrary-unit fixtures. They are not physiological measurements, normative data, model outputs, or evidence of ASD risk.
- All results are independent of uploaded video contents. A local video is only previewed.
- File previews use `URL.createObjectURL`. URLs are revoked when files are removed/replaced or the assessment page unmounts, including patient/sample changes.
- Videos are never uploaded, analysed, written to a database, or persisted by the application. Only browser-supported video codecs can be previewed; a readable error is shown otherwise. Files are limited to 100 MB for this demo.
- Patient selection, completed demo runs, and saved reviews live in React memory. A refresh clears them. No localStorage, sessionStorage, cookies, analytics, or third-party AI services are used.
- An intentional browser print/download creates a report on the user’s device. Any entered demo notes appear in that report. Use fictional information only.
- The proposed real study’s consent, ethics, access control, storage, auditing, and model services are not implemented in this prototype.

## Structure

```text
src/
  app/
    layout.tsx             Global provider, navigation, and disclaimer
    page.tsx               System overview
    [section]/page.tsx     Seven statically generated App Router pages
    globals.css            Responsive theme and print layout
  components/
    ui/                    Locally owned shadcn/ui Button, Card, Badge
    pages/                 Patient, assessment, movement, dashboard,
                           screening, report, and methodology pages
    app-shell.tsx          Responsive, collapsible navigation
    demo-provider.tsx      In-memory patient/sample/review state
    charts.tsx             Recharts timelines, comparisons, contributions
    pose-view.tsx          Interactive SVG skeleton and occupancy illustration
    clinical-review.tsx    Reusable clinician review form
    shared.tsx             Headings, notices, filters, panels, metrics
  lib/
    data.ts                Typed mock datasets and research descriptions
    utils.ts               shadcn/ui class composition helper
tests/demo.spec.ts          End-to-end workflow and privacy tests
playwright.config.ts       Headless browser test configuration
components.json            shadcn/ui component configuration
```

The UI primitives use the shadcn/ui ownership model: source lives in this repository and can be adapted with the project theme. Button uses Radix Slot and class-variance-authority. See [shadcn/ui Next.js setup](https://ui.shadcn.com/docs/installation/next).

## Browser verification

The test suite uses installed Google Chrome by default. It starts a fresh production server on port 3100, separate from your development preview on port 3000. Keep port 3100 free when running the tests.

```bash
npm run build
npm run test:e2e
```

If Chrome is unavailable, install Playwright Chromium and run with `PLAYWRIGHT_CHANNEL=chromium`:

```bash
npx playwright install chromium
# macOS / Linux
PLAYWRIGHT_CHANNEL=chromium npm run test:e2e
```

```powershell
# Windows PowerShell
$env:PLAYWRIGHT_CHANNEL = 'chromium'
npm run test:e2e
```

Tests cover all eight routes, runtime errors, desktop/mobile overflow, navigation collapse, sample filtering, cancellable simulation, patient-specific review/report propagation, refresh reset, methodology tabs, pose controls, print styling, and local video playback. The upload test uses a checked-in two-second synthetic WebM showing a moving teal square, verifies no outbound upload request, and checks object URL cleanup. It contains no real patient footage. Regenerate this fixture with `node tests/fixtures/generate.mjs` if needed (requires Chrome). Screenshots and a printed sample PDF are generated under the ignored `test-results/` directory.

Accessible controls include visible labels, focus rings, a skip link, keyboard-operated tabs, screen-reader status updates, reduced-motion support, and tabular alternatives for chart values. Actual clinical accessibility/usability assessment remains future work.

## Doctor decision workflow

The doctor is the clinical decision-maker. The system provides evidence for the doctor to interpret alongside their own knowledge and examination. The shared doctor assessment form is available on the visual dashboard, risk review page, and report.

A saved draft is never labelled approved. The report distinguishes the doctor-entered conclusion and reasoning from synthetic system findings. Editing requires a fresh confirmation; saving an edited draft removes its previous approval. Unsaved edits leave the last saved report version intact. ?No concern identified at this review? is a scoped doctor assessment, not a claim that autism has been ruled out. Decisions are specific to a fictional patient and sample; they clear on refresh. Approval is a frontend demonstration and does not authenticate a doctor or establish a real clinical diagnosis.
