"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Baby,
  BookOpen,
  ChartNoAxesCombined,
  ChevronRight,
  ClipboardList,
  FileText,
  FlaskConical,
  HeartPulse,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  Presentation,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  Video,
  Dna,
  X,
} from "lucide-react";
import { routes, patients } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/components/demo-provider";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const icons = {
  introduction: Presentation,
  overview: LayoutDashboard,
  patient: Baby,
  video: Video,
  videoResults: ScanLine,
  movement: ScanLine,
  dashboard: ChartNoAxesCombined,
  screening: HeartPulse,
  riskAnalysis: Dna,
  report: FileText,
  research: BookOpen,
  collaboration: ClipboardList,
};
const guideSteps = [
  { route: "/patient", title: "Select a fictional neonate" },
  { route: "/patient", title: "Review clinical information" },
  { route: "/assessment", title: "Select a sample recording" },
  { route: "/assessment", title: "Run the simulated assessment" },
  { route: "/movement", title: "Inspect M1 pose and kinematics" },
  { route: "/dashboard", title: "Explore M2 visual analytics" },
  { route: "/video-results", title: "Inspect M3 video methods" },
  { route: "/risk-analysis", title: "Explore M4 risk-factor research" },
  { route: "/screening", title: "Complete independent doctor review" },
  { route: "/report", title: "View the demonstration report" },
];
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!mobileOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sidebarRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
      if (event.key !== "Tab") return;
      const focusable = Array.from(
        sidebarRef.current?.querySelectorAll<HTMLElement>("a, button") ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      previousFocus?.focus();
    };
  }, [mobileOpen]);
  const {
    patient,
    selectPatient,
    guideActive,
    guideStep,
    advanceGuide,
    finishGuidedDemo,
    resetDemonstration,
    completed,
  } = useDemo();
  const current = routes.find((r) => r.href === pathname);
  const guideRoute = guideSteps[guideStep]?.route;
  const canAdvance = guideStep !== 3 || completed;
  function moveGuide(step: number) {
    advanceGuide(step);
    const route = guideSteps[step]?.route;
    if (route && route !== pathname) router.push(route);
  }
  function resetGuide() {
    resetDemonstration();
    router.push("/patient");
  }
  return (
    <div className={cn("app-shell", collapsed && "sidebar-collapsed")}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {mobileOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside
        ref={sidebarRef}
        className={cn("sidebar", mobileOpen && "mobile-open")}
        aria-label="Main navigation"
      >
        <Link href="/" className="brand" aria-label="NeoCare AI home">
          <span className="brand-icon">
            <Activity size={25} />
          </span>
          <span className="brand-text">
            NeoCare <b>AI</b>
            <small>EARLY INSIGHTS. BETTER CARE.</small>
          </span>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        >
          <X />
        </Button>
        <div className="workspace-label">
          <span className="workspace-avatar">
            <FlaskConical size={17} />
          </span>
          <span>
            Clinical workspace<small>Neonatal assessment</small>
          </span>
        </div>
        <nav>
          {(["workspace", "analysis", "research"] as const).map((group) => (
            <div className="nav-group" key={group}>
              <p className="nav-caption">
                {group === "workspace"
                  ? "WORKSPACE"
                  : group === "analysis"
                    ? "ANALYSIS & INSIGHTS"
                    : "REFERENCE"}
              </p>
              {routes
                .filter((r) => r.group === group)
                .map((route) => {
                  const Icon = icons[route.icon];
                  return (
                    <Link
                      key={route.href}
                      href={route.href}
                      title={route.label}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "nav-link",
                        pathname === route.href && "active",
                      )}
                      aria-current={
                        pathname === route.href ? "page" : undefined
                      }
                    >
                      <Icon size={19} />
                      <span>{route.label}</span>
                      {pathname === route.href && <i />}
                    </Link>
                  );
                })}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button
            className="collapse-button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
            <span>Collapse sidebar</span>
          </button>
          <div className="sidebar-footer">
            <span className="avatar">NC</span>
            <div>
              Clinical team<small>NeoCare AI</small>
            </div>
          </div>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu />
            </Button>
            <span className="breadcrumb-home">Workspace</span>
            <ChevronRight size={14} />
            <strong>{current?.label ?? "NeoCare AI"}</strong>
          </div>
          <div className="topbar-right">
            <span className="demo-pill">
              <FlaskConical size={14} />
              Demo mode
            </span>
            <label className="patient-switch">
              <Baby size={17} />
              <span className="sr-only">Active fictional patient</span>
              <select
                aria-label="Active fictional patient"
                value={patient.id}
                onChange={(e) => selectPatient(e.target.value)}
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} · {p.id}
                  </option>
                ))}
              </select>
            </label>
            <span className="avatar top-avatar">DR</span>
          </div>
        </header>
        <main id="main-content" className="main-content" tabIndex={-1}>
          {children}
        </main>
        {guideActive && (
          <section className="guided-demo" aria-label="Guided demonstration">
            <div className="guided-demo-heading">
              <div>
                <span className="eyebrow">GUIDED DEMONSTRATION</span>
                <h2>{guideSteps[guideStep].title}</h2>
                <p>
                  Step {guideStep + 1} of {guideSteps.length} · Four independent
                  research components are presented together for review; they
                  are not a serial model-training pipeline.
                </p>
              </div>
              <Button
                variant="outline"
                onClick={resetGuide}
                aria-label="Reset demonstration"
              >
                <RotateCcw />
                Reset demo
              </Button>
            </div>
            <div
              className="guided-progress"
              role="progressbar"
              aria-label="Guided demonstration progress"
              aria-valuemin={1}
              aria-valuemax={guideSteps.length}
              aria-valuenow={guideStep + 1}
            >
              <span
                style={{
                  width: `${((guideStep + 1) / guideSteps.length) * 100}%`,
                }}
              />
            </div>
            <div className="guided-demo-actions">
              <Button
                variant="outline"
                disabled={guideStep === 0}
                onClick={() => moveGuide(guideStep - 1)}
              >
                Previous
              </Button>
              {guideStep < guideSteps.length - 1 ? (
                <Button
                  disabled={!canAdvance}
                  title={
                    canAdvance
                      ? undefined
                      : "Run the simulated assessment before continuing."
                  }
                  onClick={() => moveGuide(guideStep + 1)}
                >
                  Next
                </Button>
              ) : (
                <Button onClick={finishGuidedDemo}>Finish walkthrough</Button>
              )}
            </div>
            {guideRoute !== pathname && (
              <p className="guided-route-note">
                Use Next to continue to this step.
              </p>
            )}
          </section>
        )}
        <footer className="disclaimer">
          <ShieldCheck size={17} />
          <p>
            <strong>Research prototype.</strong> Not a clinically validated
            diagnostic tool. Sample patients · simulated results.
          </p>
          <span>NeoCare AI · Demo v1.0</span>
        </footer>
      </div>
    </div>
  );
}
