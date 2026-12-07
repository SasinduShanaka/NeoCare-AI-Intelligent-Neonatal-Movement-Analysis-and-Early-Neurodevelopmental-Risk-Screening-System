"use client";
import type { Section } from "@/lib/data";
import { PatientPage } from "@/components/pages/patient-page";
import { AssessmentPage } from "@/components/pages/assessment-page";
import { MovementPage } from "@/components/pages/movement-page";
import { DashboardPage } from "@/components/pages/dashboard-page";
import { ScreeningPage } from "@/components/pages/screening-page";
import { ReportPage } from "@/components/pages/report-page";
import { MethodologyPage } from "@/components/pages/methodology-page";
import { VideoResultsPage } from "@/components/pages/video-results-page";
import { RiskAnalysisPage } from "@/components/pages/risk-analysis-page";
import { CollaborationPage } from "@/components/pages/collaboration-page";
import { Overview } from "@/components/overview";
const pages = {
  overview: Overview,
  patient: PatientPage,
  assessment: AssessmentPage,
  movement: MovementPage,
  dashboard: DashboardPage,
  screening: ScreeningPage,
  "video-results": VideoResultsPage,
  "risk-analysis": RiskAnalysisPage,
  report: ReportPage,
  methodology: MethodologyPage,
  collaboration: CollaborationPage,
};
export function WorkspacePage({ section }: { section: Section }) {
  const Page = pages[section];
  return <Page />;
}
