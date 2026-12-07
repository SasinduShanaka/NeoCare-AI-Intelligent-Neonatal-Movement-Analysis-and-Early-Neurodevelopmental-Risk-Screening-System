"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { emptyReview, type Review } from "@/lib/clinical-review";
export type { Review } from "@/lib/clinical-review";
import {
  assessments,
  patients as samplePatients,
  type Patient,
  type Assessment,
} from "@/lib/data";

interface DemoContextValue {
  patient: Patient;
  patients: Patient[];
  assessment: Assessment;
  selectPatient: (id: string) => void;
  updatePatient: (patch: Partial<Omit<Patient, "id" | "name">>) => void;
  selectAssessment: (id: string) => void;
  setReviewWindow: (window: [number, number]) => void;
  review: Review;
  saveReview: (review: Review) => void;
  completed: boolean;
  completeAnalysis: () => void;
  guideActive: boolean;
  guideStep: number;
  startGuidedDemo: () => void;
  advanceGuide: (step: number) => void;
  finishGuidedDemo: () => void;
  resetDemonstration: () => void;
}
const DemoContext = createContext<DemoContextValue | null>(null);
const initialPatients = samplePatients.map((patient) => ({ ...patient }));
export function DemoProvider({ children }: { children: ReactNode }) {
  const [patientRecords, setPatientRecords] = useState(initialPatients);
  const [patientId, setPatientId] = useState(initialPatients[0].id);
  const [assessmentId, setAssessmentId] = useState(assessments[0].id);
  const [reviews, setReviews] = useState<Record<string, Review>>({});
  const [runs, setRuns] = useState<string[]>([]);
  const [reviewWindows, setReviewWindows] = useState<
    Record<string, [number, number]>
  >({});
  const [guideActive, setGuideActive] = useState(false);
  const [guideStep, setGuideStep] = useState(0);
  const patient =
    patientRecords.find((record) => record.id === patientId) ??
    patientRecords[0];
  const selectedAssessment =
    assessments.find(
      (record) => record.id === assessmentId && record.patientId === patient.id,
    ) ??
    assessments.find((record) => record.patientId === patient.id) ??
    assessments[0];
  const assessment = {
    ...selectedAssessment,
    window: reviewWindows[selectedAssessment.id] ?? selectedAssessment.window,
  };
  function selectPatient(id: string) {
    if (!patientRecords.some((record) => record.id === id)) return;
    setPatientId(id);
    const firstAssessment = assessments.find(
      (record) => record.patientId === id,
    );
    if (firstAssessment) setAssessmentId(firstAssessment.id);
  }
  function updatePatient(patch: Partial<Omit<Patient, "id" | "name">>) {
    setPatientRecords((previous) =>
      previous.map((record) =>
        record.id === patient.id ? { ...record, ...patch } : record,
      ),
    );
  }
  function selectAssessment(id: string) {
    if (
      assessments.some(
        (record) => record.id === id && record.patientId === patient.id,
      )
    ) {
      setAssessmentId(id);
    }
  }
  function setReviewWindow(window: [number, number]) {
    const start = Math.max(0, Math.min(assessment.duration - 2, window[0]));
    const end = Math.max(start + 2, Math.min(assessment.duration, window[1]));
    setReviewWindows((previous) => ({
      ...previous,
      [assessment.id]: [start, end],
    }));
  }
  function resetDemonstration() {
    setPatientRecords(initialPatients.map((record) => ({ ...record })));
    setPatientId(initialPatients[0].id);
    setAssessmentId(assessments[0].id);
    setReviews({});
    setRuns([]);
    setReviewWindows({});
    setGuideActive(true);
    setGuideStep(0);
  }
  return (
    <DemoContext.Provider
      value={{
        patient,
        patients: patientRecords,
        assessment,
        selectPatient,
        updatePatient,
        selectAssessment,
        setReviewWindow,
        review: reviews[assessment.id] ?? emptyReview,
        saveReview: (record) =>
          setReviews((previous) => ({
            ...previous,
            [assessment.id]: record,
          })),
        completed: runs.includes(assessment.id),
        completeAnalysis: () =>
          setRuns((previous) =>
            previous.includes(assessment.id)
              ? previous
              : [...previous, assessment.id],
          ),
        guideActive,
        guideStep,
        startGuidedDemo: () => {
          setGuideActive(true);
          setGuideStep(0);
        },
        advanceGuide: (step) => setGuideStep(Math.max(0, Math.min(9, step))),
        finishGuidedDemo: () => setGuideActive(false),
        resetDemonstration,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}
export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("useDemo requires DemoProvider");
  return value;
}
