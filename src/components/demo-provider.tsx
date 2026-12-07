"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { emptyReview, type Review } from "@/lib/clinical-review";
export type { Review } from "@/lib/clinical-review";
import {
  assessments,
  patients,
  type Patient,
  type Assessment,
} from "@/lib/data";

interface DemoContextValue {
  patient: Patient;
  assessment: Assessment;
  selectPatient: (id: string) => void;
  selectAssessment: (id: string) => void;
  review: Review;
  saveReview: (review: Review) => void;
  completed: boolean;
  completeAnalysis: () => void;
}
const DemoContext = createContext<DemoContextValue | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const [patientId, setPatientId] = useState(patients[0].id);
  const [assessmentId, setAssessmentId] = useState(assessments[0].id);
  const [reviews, setReviews] = useState<Record<string, Review>>({});
  const [runs, setRuns] = useState<string[]>([]);
  const patient = patients.find((p) => p.id === patientId)!;
  const assessment = assessments.find((a) => a.id === assessmentId)!;
  function selectPatient(id: string) {
    if (!patients.some((p) => p.id === id)) return;
    setPatientId(id);
    setAssessmentId(`${id}-A`);
  }
  function selectAssessment(id: string) {
    if (assessments.some((a) => a.id === id && a.patientId === patientId))
      setAssessmentId(id);
  }
  return (
    <DemoContext.Provider
      value={{
        patient,
        assessment,
        selectPatient,
        selectAssessment,
        review: reviews[assessmentId] ?? emptyReview,
        saveReview: (r) =>
          setReviews((prev) => ({ ...prev, [assessmentId]: r })),
        completed: runs.includes(assessmentId),
        completeAnalysis: () =>
          setRuns((prev) => [...new Set([...prev, assessmentId])]),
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
