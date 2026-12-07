"use client";
import type { Section } from "@/lib/data";
import { PatientPage } from "@/components/pages/patient-page";
import { AssessmentPage } from "@/components/pages/assessment-page";
import { MovementPage } from "@/components/pages/movement-page";
import { DashboardPage } from "@/components/pages/dashboard-page";
import { ScreeningPage } from "@/components/pages/screening-page";
import { ReportPage } from "@/components/pages/report-page";
import { MethodologyPage } from "@/components/pages/methodology-page";
const pages = {
  patient: PatientPage,
  assessment: AssessmentPage,
  movement: MovementPage,
  dashboard: DashboardPage,
  screening: ScreeningPage,
  report: ReportPage,
  methodology: MethodologyPage,
};
export function WorkspacePage({ section }: { section: Section }) {
  const Page = pages[section];
  return <Page />;
}
