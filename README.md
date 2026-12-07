# NeoCare AI

A complete frontend-only research demonstration for a supervisor and paediatrician meeting. Built with Next.js App Router, TypeScript, Tailwind CSS, locally owned shadcn/ui primitives, Recharts, and Lucide React.

**Research prototype — not a clinically validated diagnostic tool. All records, charts, movement trajectories, feature contributions, and analytical results are synthetic. There are no trained models or clinical predictions.**

## Run locally

Use Node.js 20.19 or newer (Node 22 LTS recommended).

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. No environment variables, database, account, or API keys are required. No external font or image requests are used.

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

The committed lockfile and direct dependency versions are pinned. The static route set is prerendered; there are no API routes, server actions, authentication, database, or application backend.

## Deploy on Vercel

1. Push this repository to your GitHub account.
2. In Vercel, select **Add New → Project** and import the repository.
3. Select the **Next.js** framework preset and the repository root directory.
4. Use `npm ci` for installation and `npm run build` for the build. Leave the output directory at its Next.js default.
5. Select Node.js 22.x or a supported newer LTS release and deploy. No environment variables are needed.

This delivery prepares the application for Vercel; it does not create a Vercel project or publish a URL. See the [Next.js deployment documentation](https://nextjs.org/docs/app/getting-started/deploying).

## Guided supervisor and paediatrician walkthrough

The welcome page at `/` introduces the clinical problem, the neonatal target population (0–28 postnatal days), the four independent research components, the conceptual system map, and the Start Interactive Demo action. The existing patient worklist remains separate at `/overview`.

The guided demo advances through ten steps: select a fictional neonate; review clinical information; select a sample recording; run the simulated assessment; inspect M1 pose and kinematics; explore M2 visual analytics; inspect M3 video methods; explore M4 clinical-record research; complete the independent doctor review; and view the demonstration report. Previous/next controls show progress, and Next remains unavailable until the simulated run is complete. **Reset demo** clears profile edits, sample-specific review windows, simulated completion, clinician drafts/approvals, and returns to the first step. Four research components are presented in one walkthrough for discussion; this does not imply dependent model training.

The `/patient` page edits fictional values in memory, computes postmenstrual age from gestational and postnatal age, validates the 0–28-day neonatal range, and separates unknown from no reported findings. Names and identifiers are not editable. Never enter real identifiable information.

Movement and chart values are deterministic synthetic illustrations. The dashboard can synchronize an illustrative skeleton with the timeline, compare the two preloaded samples, filter time/side/metric, and adjust a review interval. The age-aware reference view is conceptual only—no clinical norms are supplied. M3 shows proposed frame, attention, and masking concepts without inference or predicted labels. M4 describes proposed analysis without a patient-specific score or feature contribution. Data sources and requirements at `/collaboration` are explicitly candidate or unresolved.

The doctor review remains separate and independent. It does not import an automated score or preselect a decision. A report at `/report` separates fictional patient context, simulated movement, proposed video outputs, clinical context, clinician observations/decision, follow-up, and limitations; use **Print / save PDF** for a marked demonstration-only document.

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
| M4        | Perinatal clinical risk-factor analysis; missingness, statistical tests, interpretable ML, calibration, SHAP, subgroup evaluation                                                              | Risk & doctor review, methodology                |

Source mapping: proposal §§8, 11–13 and presentation slides 3–6 for architecture and methods; proposal §8.2 and slide 7 for clinician workflow; proposal §§12, 15 and slide 8 for validation/governance; proposal page 2 and appendices A–C for open clinical decisions.

The scope is neonatal postnatal age 0–28 days, including preterm and term infants. Later fidgety-movement assessment is excluded. Family history is included as requested by the user, but its definition and use as a predictor remain pending clinical agreement. No patient-specific contribution chart is shown.

No unverified literature claims or performance results are presented as established findings. Candidate datasets, algorithms, and contributions are described as proposals. Outcome labels, cohort counts, dataset pairing, recording protocol, and longitudinal follow-up remain open. No age-normalized clinical scores are fabricated.

## Data, privacy, and state

- Three fictional patients and two synthetic sample assessments per patient are in `src/lib/data.ts`.
- Numeric curves and finite-difference kinematic features are deterministic, hand-designed arbitrary-unit fixtures. They are not physiological measurements, normative data, model outputs, or evidence of ASD risk.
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
    page.tsx               Research introduction / welcome
    [section]/page.tsx     Statically generated workspace and research pages
    globals.css            Responsive theme and print layout
  components/
    ui/                    Locally owned shadcn/ui Button, Card, Badge
    pages/                 Welcome, patient workspace, M1–M4, report,
                           methodology, and collaboration pages
    app-shell.tsx          Responsive, collapsible navigation
    demo-provider.tsx      In-memory patient/sample/review state
    charts.tsx             Recharts timelines, comparisons, and distributions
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

Tests cover all routes, runtime errors, guided-demo progression/reset, patient validation, desktop/tablet/mobile layouts, navigation collapse, sample filtering, cancellable simulation, patient/sample-specific review/report propagation, refresh reset, methodology tabs, pose/chart controls, print styling, and local video playback. The upload test uses a checked-in two-second synthetic WebM showing a moving teal square, verifies no outbound upload request, and checks object URL cleanup. It contains no real patient footage. Regenerate this fixture with `node tests/fixtures/generate.mjs` if needed (requires Chrome). Screenshots and a printed sample PDF are generated under the ignored `test-results/` directory.

GitHub Actions runs `npm ci`, type-checking, ESLint, a production build, and the Playwright suite on Node 22. Direct dependencies are pinned to the checked-in compatible versions to avoid floating `latest` or caret upgrades.

Accessible controls include visible labels, focus rings, a skip link, keyboard-operated tabs, screen-reader status updates, reduced-motion support, and tabular alternatives for chart values. Actual clinical accessibility/usability assessment remains future work.

## Doctor decision workflow

The doctor is the clinical decision-maker. The system provides evidence for the doctor to interpret alongside their own knowledge and examination. The doctor assessment form is available on the risk review page; the dashboard and report link to that independent workflow.

A saved draft is never labelled approved. The report distinguishes the doctor-entered conclusion and reasoning from synthetic system findings. Editing requires a fresh confirmation; saving an edited draft removes its previous approval. Unsaved edits leave the last saved report version intact. “No concern identified at this review” is a scoped doctor assessment, not a claim that autism has been ruled out. Decisions are specific to a fictional patient and sample; they clear on refresh. Approval is a frontend demonstration and does not authenticate a doctor or establish a real clinical diagnosis.
