"use client";
import type { ReactNode } from "react";
import { Info, FlaskConical, ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { assessments } from "@/lib/data";
import { useDemo } from "@/components/demo-provider";
import { cn } from "@/lib/utils";

export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action && <div className="page-action">{action}</div>}
    </div>
  );
}
export function Simulated({
  children = "Simulated data",
}: {
  children?: ReactNode;
}) {
  return (
    <Badge className="sim-badge">
      <FlaskConical size={12} />
      {children}
    </Badge>
  );
}
export function Notice({
  children,
  tone = "info",
  className,
}: {
  children: ReactNode;
  tone?: "info" | "warning";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "notice",
        tone === "warning" && "notice-warning",
        className,
      )}
    >
      <Info size={18} />
      <div>{children}</div>
    </div>
  );
}
export function Panel({
  title,
  description,
  children,
  action,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("panel", className)}>
      <div className="panel-heading">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </Card>
  );
}
export function SelectField({
  label,
  value,
  onChange,
  children,
  id,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
  id: string;
  disabled?: boolean;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="select-wrap">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
        >
          {children}
        </select>
        <ChevronDown size={16} />
      </div>
    </div>
  );
}
export function AssessmentFilter() {
  const { assessment, patient, selectAssessment } = useDemo();
  return (
    <SelectField
      label="Sample assessment"
      id="assessment-filter"
      value={assessment.id}
      onChange={selectAssessment}
    >
      {assessments
        .filter((a) => a.patientId === patient.id)
        .map((a) => (
          <option key={a.id} value={a.id}>
            {a.title}
          </option>
        ))}
    </SelectField>
  );
}
export function Metric({
  label,
  value,
  detail,
  icon,
}: {
  label: string;
  value: string;
  detail: string;
  icon?: ReactNode;
}) {
  return (
    <Card className="metric">
      <div className="metric-label">
        {label}
        {icon}
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-detail">{detail}</div>
    </Card>
  );
}
