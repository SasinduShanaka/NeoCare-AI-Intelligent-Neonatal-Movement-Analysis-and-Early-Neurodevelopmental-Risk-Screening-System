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
  FileText,
  FlaskConical,
  HeartPulse,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  ScanLine,
  ShieldCheck,
  Video,
  X,
} from "lucide-react";
import { routes, patients } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/components/demo-provider";
import { cn } from "@/lib/utils";

const icons = {
  overview: LayoutDashboard,
  patient: Baby,
  video: Video,
  movement: ScanLine,
  dashboard: ChartNoAxesCombined,
  screening: HeartPulse,
  report: FileText,
  research: BookOpen,
};
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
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
  const { patient, selectPatient } = useDemo();
  const current = routes.find((r) => r.href === pathname);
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
