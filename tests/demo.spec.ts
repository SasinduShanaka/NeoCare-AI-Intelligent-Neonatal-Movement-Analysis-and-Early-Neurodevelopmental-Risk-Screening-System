import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

test("all research and workspace pages render without runtime errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) =>
    errors.push(`${page.url()}: ${error.message}`),
  );
  for (const route of [
    "/",
    "/overview",
    "/patient",
    "/assessment",
    "/movement",
    "/dashboard",
    "/screening",
    "/video-results",
    "/risk-analysis",
    "/report",
    "/methodology",
    "/collaboration",
  ]) {
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("footer.disclaimer")).toContainText(
      "Not a clinically validated diagnostic tool",
    );
    await expect(page.locator("nav a[aria-current=page]")).toHaveCount(1);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("dashboard filters kinematic timelines and movement distributions", async ({
  page,
}) => {
  await page.goto("/dashboard");
  await page.getByRole("button", { name: "Kinematics", exact: true }).click();
  await page.getByLabel("Kinematic feature").selectOption("jerk");
  await page
    .getByRole("combobox", { name: "Timeline range" })
    .selectOption("review");
  await page.getByText("View accessible data table").click();
  await expect(
    page.locator(".chart-data").nth(0).locator("tbody tr"),
  ).toHaveCount(6);

  await page
    .getByRole("combobox", { name: "Distribution side" })
    .selectOption("right");
  await page
    .getByRole("combobox", { name: "Distribution time range" })
    .selectOption("review");
  await page.getByText("View distribution data table").click();
  await expect(
    page
      .locator(".chart-data")
      .filter({ hasText: "View distribution data table" })
      .locator("tbody tr"),
  ).toHaveCount(5);
  await page.getByLabel("Synchronized movement time").fill("18");
  await expect(page.locator(".pose-meta")).toContainText("18 / 60 s");
  await page.getByLabel("Review window start").fill("22");
  await expect(page.getByText("Review window start 22 s")).toBeVisible();
  await page.getByText("View sample comparison table").click();
  await expect(
    page
      .locator(".chart-data")
      .filter({ hasText: "View sample comparison table" })
      .locator("tbody tr"),
  ).toHaveCount(2);
});

test("patient, simulation, analytics, clinician review, report, and reset form one coherent flow", async ({
  page,
}) => {
  await page.goto("/overview");
  await page.getByRole("link", { name: "New assessment" }).click();
  await page.getByRole("button", { name: /Baby B/ }).click();
  await expect(
    page.getByText("35 weeks 4 days", { exact: true }).first(),
  ).toBeVisible();
  await page.getByRole("link", { name: "Continue to assessment" }).click();
  const run = page.getByRole("button", {
    name: "Run simulated analysis",
    exact: true,
  });
  await expect(run).toBeDisabled();
  await page.getByRole("checkbox", { name: /sample recording state/ }).check();
  await run.click();
  await expect(page.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "100",
  );
  await expect(page.getByText("Simulated assessment ready")).toBeVisible();
  await page.getByRole("link", { name: "Explore movement findings" }).click();
  await expect(page.getByText(/Analysis complete/)).toBeVisible();
  await page.getByRole("link", { name: "Open the visual dashboard" }).click();
  await page.getByRole("button", { name: "Smoothness", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Smoothness", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Kinematics", exact: true }).click();
  await page.getByLabel("Kinematic feature").selectOption("acceleration");
  await expect(page.getByLabel("Kinematic feature")).toHaveValue(
    "acceleration",
  );
  await page
    .getByRole("combobox", { name: "Timeline range" })
    .selectOption("second");
  await page.getByText("View accessible data table").click();
  await expect(
    page.locator(".chart-data").nth(0).locator("tbody tr"),
  ).toHaveCount(16);
  await page
    .getByRole("combobox", { name: "Timeline range" })
    .selectOption("review");
  await expect(
    page.locator(".chart-data").nth(0).locator("tbody tr"),
  ).toHaveCount(6);
  await page
    .getByRole("combobox", { name: "Distribution side" })
    .selectOption("left");
  await page
    .getByRole("combobox", { name: "Distribution time range" })
    .selectOption("review");
  await page.getByText("View distribution data table").click();
  await expect(
    page
      .locator(".chart-data")
      .filter({ hasText: "View distribution data table" })
      .locator("tbody tr"),
  ).toHaveCount(5);
  await page.getByRole("button", { name: "Legs", exact: true }).click();
  await expect(
    page.getByRole("img", { name: /Simulated legs spatial/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Open doctor review" }).click();
  await page.getByText("Movement review (optional)").click();
  await page
    .getByLabel("Response to review window")
    .selectOption("Illustrative flag overridden");
  await page
    .getByLabel("Motor impression")
    .selectOption("Inconclusive — demonstration only");
  await page
    .getByLabel("Additional notes")
    .fill("Fictional review: discuss recording quality and follow-up labels.");
  await page.getByLabel("Clinician initials").fill("DR");
  await page.getByLabel("Clinical examination", { exact: true }).check();
  await page
    .getByLabel("Doctor’s observations *", { exact: true })
    .fill("Fictional examination findings supplied by the doctor.");
  await page.getByRole("radio", { name: /^Concern identified/ }).check();
  await page
    .getByLabel("Reasoning for the doctor’s decision *")
    .fill(
      "Fictional clinical reasoning independent of the synthetic system values.",
    );
  await page
    .getByLabel("Doctor’s follow-up plan *")
    .fill("Discuss a suitable follow-up pathway with the specialist.");
  await page
    .getByRole("checkbox", { name: /I confirm this decision reflects/ })
    .check();
  await page
    .getByRole("button", { name: "Approve doctor’s decision (demo)" })
    .click();
  await expect(page.getByRole("status")).toContainText(
    "Doctor’s decision approved",
  );
  await page.getByRole("link", { name: "View report", exact: true }).click();
  await expect(page.locator(".report-paper")).toContainText("NC-002-A");
  await expect(page.locator(".report-paper")).toContainText(
    "Fictional review: discuss recording quality and follow-up labels.",
  );
  await expect(page.locator(".report-paper")).toContainText(
    "Simulation complete.",
  );
  await expect(page.locator(".report-paper")).toContainText(
    "Doctor-approved decision · demo",
  );
  await expect(page.locator(".report-paper")).toContainText(
    "Concern identified",
  );
  await expect(page.locator(".report-paper")).toContainText(
    "Fictional clinical reasoning independent of the synthetic system values.",
  );
  await page.getByLabel("Sample assessment").selectOption("NC-002-B");
  await expect(page.locator(".report-paper")).toContainText(
    "No clinical review saved",
  );
  await page.getByLabel("Sample assessment").selectOption("NC-002-A");
  await expect(page.locator(".report-paper")).toContainText(
    "Illustrative flag overridden",
  );
  await page.getByLabel("Active fictional patient").selectOption("NC-003");
  await expect(page.locator(".report-paper")).toContainText("NC-003-A");
  await expect(page.locator(".report-paper")).toContainText(
    "No clinical review saved",
  );
  await page.reload();
  await expect(page.getByLabel("Active fictional patient")).toHaveValue(
    "NC-001",
  );
  expect(
    await page.evaluate(() => ({
      local: localStorage.length,
      session: sessionStorage.length,
    })),
  ).toEqual({ local: 0, session: 0 });
});

test("guided demonstration advances through ten steps and resets session state", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Earlier insight/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: /Start interactive demo/ }).click();
  await expect(
    page.getByRole("heading", { name: "Select a fictional neonate" }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Baby B/ }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Review clinical information" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page).toHaveURL(/\/assessment$/);
  await page.getByLabel("Sample assessment").selectOption("NC-002-B");
  await expect(
    page.getByRole("heading", { name: "Select a sample recording" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Run the simulated assessment" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Next", exact: true }),
  ).toBeDisabled();
  await page.getByRole("checkbox", { name: /sample recording state/ }).check();
  await page
    .getByRole("button", { name: "Run simulated analysis", exact: true })
    .click();
  await expect(page.getByText("Simulated assessment ready")).toBeVisible();
  for (const [title, route] of [
    ["Inspect M1 pose and kinematics", "/movement"],
    ["Explore M2 visual analytics", "/dashboard"],
    ["Inspect M3 video methods", "/video-results"],
    ["Explore M4 risk-factor research", "/risk-analysis"],
    ["Complete independent doctor review", "/screening"],
    ["View the demonstration report", "/report"],
  ]) {
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${route.replace("/", "\\/")}$`));
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
  }
  await page.getByRole("button", { name: "Reset demonstration" }).click();
  await expect(page).toHaveURL(/\/patient$/);
  await expect(page.getByLabel("Active fictional patient")).toHaveValue(
    "NC-001",
  );
  await expect(
    page.getByRole("heading", { name: "Select a fictional neonate" }),
  ).toBeVisible();
});

test("fictional profile validates ages and saves session-only edits", async ({
  page,
}) => {
  await page.goto("/patient");
  await page.getByLabel("Postnatal age (days)").fill("29");
  await expect(page.locator(".form-error[role=alert]")).toContainText(
    "0–28 days",
  );
  await expect(page.getByText("Not calculated", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Continue to assessment" }),
  ).toHaveAttribute("aria-disabled", "true");
  await page.getByLabel("Postnatal age (days)").fill("15");
  await page
    .getByLabel("Family history of autism")
    .selectOption("Unknown / not documented");
  await page.getByRole("button", { name: "Confirm fictional profile" }).click();
  await expect(page.getByRole("status")).toContainText(
    "updated for this session",
  );
  await expect(page.getByLabel("Family history of autism")).toHaveValue(
    "Unknown / not documented",
  );
  await page.reload();
  await expect(page.getByLabel("Postnatal age (days)")).toHaveValue("12");
});

test("simulation cancellation and switching assessments reset progress safely", async ({
  page,
}) => {
  await page.goto("/assessment");
  await page.getByRole("checkbox", { name: /sample recording state/ }).check();
  await page
    .getByRole("button", { name: "Run simulated analysis", exact: true })
    .click();
  await page.getByRole("button", { name: "Cancel simulation" }).click();
  await expect(page.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "0",
  );
  await page
    .getByRole("button", { name: "Run simulated analysis", exact: true })
    .click();
  await page.getByLabel("Sample assessment").selectOption("NC-001-B");
  await expect(page.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "0",
  );
  await expect(
    page.getByRole("checkbox", { name: /sample recording state/ }),
  ).not.toBeChecked();
  await page
    .getByRole("button", { name: "Show illustrative attention map" })
    .click();
  await expect(
    page.getByText(/Illustrative overlay.*Not a model output/),
  ).toBeVisible();
});

test("local video validates files, plays locally, and revokes object URLs without uploading", async ({
  page,
}) => {
  const outbound: string[] = [];
  page.on("request", (request) => {
    if (
      request.method() !== "GET" ||
      (!request.url().startsWith("http://127.0.0.1:3100") &&
        !request.url().startsWith("blob:"))
    )
      outbound.push(request.url());
  });
  await page.goto("/assessment");
  await page.getByRole("button", { name: "Local video", exact: true }).click();
  await page.getByLabel("Choose local video").setInputFiles({
    name: "wrong.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("not a video"),
  });
  await expect(page.locator(".form-error[role=alert]")).toContainText(
    "Choose a video file",
  );
  // A checked-in synthetic moving square avoids live-encoder timing variability.
  await page.evaluate(() => {
    const original = URL.revokeObjectURL.bind(URL);
    Object.assign(window, { revokedUrls: [] as string[] });
    URL.revokeObjectURL = (url) => {
      (window as unknown as { revokedUrls: string[] }).revokedUrls.push(url);
      original(url);
    };
  });
  await page.getByLabel("Choose local video").setInputFiles({
    name: "synthetic-demo.webm",
    mimeType: "video/webm",
    buffer: readFileSync("tests/fixtures/synthetic-motion.webm"),
  });
  await expect(page.getByLabel("Local video preview")).toHaveAttribute(
    "src",
    /^blob:/,
  );
  await expect
    .poll(() =>
      page
        .locator("video")
        .evaluate((video: HTMLVideoElement) => video.readyState),
    )
    .toBeGreaterThanOrEqual(2);
  await page.getByRole("checkbox", { name: /demonstration footage/ }).check();
  await page
    .getByRole("button", { name: "Run simulated analysis", exact: true })
    .click();
  await expect(page.getByText("Simulated assessment ready")).toBeVisible();
  await page.getByRole("link", { name: "Explore movement findings" }).click();
  expect(
    await page.evaluate(
      () => (window as unknown as { revokedUrls: string[] }).revokedUrls.length,
    ),
  ).toBeGreaterThan(0);
  expect(outbound).toEqual([]);
});

test("risk explanation and methodology remain explicitly non-diagnostic", async ({
  page,
}) => {
  await page.goto("/screening");
  await expect(
    page.getByRole("heading", {
      name: "Risk & doctor review",
    }),
  ).toBeVisible();
  await expect(page.getByText(/Risk score unavailable/)).toBeVisible();
  await expect(page.getByText(/Feature contributions/)).toHaveCount(0);
  await page
    .getByRole("link", { name: "Explore the separate M4 workspace" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Clinical risk-factor analysis" }),
  ).toBeVisible();
  await expect(
    page.getByText(/No individual feature attribution is displayed/),
  ).toBeVisible();
  await expect(page.getByText(/causes of autism/)).toBeVisible();
  await page
    .getByRole("link", { name: "Research methodology", exact: true })
    .click();
  for (const id of ["M1", "M2", "M3", "M4"]) {
    await page.getByRole("tab", { name: new RegExp(id) }).click();
    await expect(page.getByRole("tabpanel")).toBeVisible();
    await expect(
      page.getByRole("tab", { name: new RegExp(id) }),
    ).toHaveAttribute("aria-selected", "true");
  }
  await page.getByText("Which clinical outcome can we reliably label?").click();
  await expect(
    page.getByText(/Agree whether each component targets/),
  ).toBeVisible();
});

test("mobile navigation, responsive pages, and print layout work", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.screenshot({
    path: "test-results/mobile-overview.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(
    page.getByRole("link", { name: "Patient profile", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Patient profile", exact: true })
    .click();
  await expect(page.locator(".sidebar")).not.toHaveClass(/mobile-open/);
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeFocused();
  await expect(page.locator(".sidebar")).toBeHidden();
  for (const route of [
    "/overview",
    "/patient",
    "/assessment",
    "/movement",
    "/dashboard",
    "/screening",
    "/video-results",
    "/risk-analysis",
    "/report",
    "/methodology",
    "/collaboration",
  ]) {
    await page.goto(route);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      route,
    ).toBe(true);
  }
  await page.goto("/report");
  await page.evaluate(() => {
    window.print = () => {
      Object.assign(window, { printInvoked: true });
    };
  });
  await page.getByRole("button", { name: "Print / save PDF" }).click();
  expect(
    await page.evaluate(
      () => (window as unknown as { printInvoked: boolean }).printInvoked,
    ),
  ).toBe(true);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".sidebar")).toBeHidden();
  await expect(page.locator(".topbar")).toBeHidden();
  await expect(page.locator(".report-paper")).toBeVisible();
  await expect(page.locator(".report-paper")).toContainText(
    "not a clinically validated diagnostic tool",
  );
  await page.pdf({
    path: "test-results/demo-report.pdf",
    format: "A4",
    printBackground: true,
  });
});

test("desktop collapse, accessible controls, and screenshots", async ({
  page,
}) => {
  await page.goto("/");
  await page.screenshot({
    path: "test-results/desktop-overview.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Collapse sidebar" }).click();
  await expect(page.locator(".app-shell")).toHaveClass(/sidebar-collapsed/);
  await page.getByRole("button", { name: "Expand sidebar" }).click();
  await page
    .getByRole("link", { name: "Movement analysis", exact: true })
    .click();
  await page.getByRole("button", { name: "Play illustration" }).click();
  await page.getByRole("button", { name: "Pause illustration" }).click();
  await page.getByRole("slider", { name: "Illustration time" }).fill("25");
  await expect(
    page.getByRole("slider", { name: "Illustration time" }),
  ).toHaveValue("25");
  await page.getByRole("checkbox", { name: "Trails", exact: true }).uncheck();
  await page.getByRole("button", { name: "Reset illustration" }).click();
  await expect(
    page.getByRole("slider", { name: "Illustration time" }),
  ).toHaveValue("0");
  await page
    .getByRole("link", { name: "Visual dashboard", exact: true })
    .click();
  await page.screenshot({
    path: "test-results/desktop-dashboard.png",
    fullPage: true,
  });
});

test("doctor decisions require explicit approval and edited drafts remove approval", async ({
  page,
}) => {
  await page.goto("/screening");
  const approve = page.getByRole("button", {
    name: "Approve doctor’s decision (demo)",
  });
  await expect(approve).toBeDisabled();
  await expect(page.locator('input[name="doctor-risk"]:checked')).toHaveCount(
    0,
  );
  await page.getByRole("link", { name: "Enter assessment" }).click();
  await page
    .getByRole("checkbox", { name: "Family history", exact: true })
    .check();
  await page
    .getByLabel("Doctor’s observations *", { exact: true })
    .fill("Fictional history reviewed by the doctor.");
  await page
    .getByRole("radio", { name: /^No concern identified at this review/ })
    .check();
  await page.getByRole("button", { name: "Save draft review" }).click();
  await expect(page.locator(".doctor-decision-summary")).toContainText(
    "Awaiting doctor approval",
  );
  await page
    .getByRole("link", { name: "Clinical report", exact: true })
    .click();
  await expect(page.locator(".report-paper")).toContainText(
    "Provisional risk selection (not approved)",
  );
  await expect(page.locator(".report-paper")).toContainText(
    "Draft — awaiting doctor approval",
  );
  await page.getByRole("link", { name: "Edit clinical review" }).click();
  await page
    .getByLabel("Reasoning for the doctor’s decision *")
    .fill(
      "No current concern from the available fictional history; reassess if new information becomes available.",
    );
  await page
    .getByLabel("Doctor’s follow-up plan *")
    .fill("Document the doctor’s chosen follow-up discussion.");
  await page.getByLabel("Clinician initials *").fill("PD");
  await expect(approve).toBeDisabled();
  await page
    .getByRole("checkbox", { name: /I confirm this decision reflects/ })
    .check();
  await approve.click();
  await page.getByRole("link", { name: "View report", exact: true }).click();
  await expect(page.locator(".report-paper")).toContainText(
    "Doctor-approved · demonstration only",
  );
  await expect(page.locator(".report-paper")).toContainText(
    "No concern identified at this review",
  );
  await expect(page.locator(".report-paper")).toContainText(
    "does not rule out future concerns",
  );
  await page.getByRole("link", { name: "Edit clinical review" }).click();
  await page.getByRole("radio", { name: /^Unable to determine/ }).check();
  await expect(
    page.getByRole("checkbox", { name: /I confirm this decision reflects/ }),
  ).not.toBeChecked();
  await expect(approve).toBeDisabled();
  await page.getByRole("button", { name: "Save draft review" }).click();
  await page.getByRole("link", { name: "View report", exact: true }).click();
  await expect(page.locator(".report-paper")).not.toContainText(
    "Doctor-approved · demonstration only",
  );
  await expect(page.locator(".report-paper")).toContainText(
    "Unable to determine",
  );
  await page.getByRole("link", { name: "Edit clinical review" }).click();
  await page
    .getByRole("checkbox", { name: /I confirm this decision reflects/ })
    .check();
  await approve.click();
  await page
    .getByRole("link", { name: "Risk & doctor review", exact: true })
    .click();
  await expect(page.locator(".doctor-decision-summary")).toContainText(
    "Unable to determine",
  );
  await expect(page.locator(".doctor-decision-summary")).toContainText(
    "Approved by PD",
  );
  await page
    .locator("#doctor-assessment")
    .screenshot({ path: "test-results/doctor-review.png" });
});

test("tablet layouts remain usable in both orientations", async ({ page }) => {
  for (const viewport of [
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
  ]) {
    await page.setViewportSize(viewport);
    for (const route of [
      "/",
      "/overview",
      "/patient",
      "/assessment",
      "/dashboard",
      "/screening",
      "/video-results",
      "/risk-analysis",
      "/report",
      "/methodology",
      "/collaboration",
    ]) {
      await page.goto(route);
      await expect(page.locator("h1")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${viewport.width}: ${route}`,
      ).toBe(true);
    }
  }
});
