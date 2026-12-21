"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpDown,
  Copy,
  Eye,
  Keyboard,
  Loader2,
  Search,
  SlidersHorizontal,
  Table2,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useToast } from "./ToastProvider";
import styles from "./CraftLab.module.css";

type LabTab = "tokens" | "table" | "a11y";

const ACCENT_PRESETS = [
  { name: "Cobalt", hex: "#1b4fd8" },
  { name: "Forest", hex: "#047857" },
  { name: "Terracotta", hex: "#c2410c" },
  { name: "Graphite", hex: "#18181b" },
];

const RADIUS_PRESETS = [
  { label: "Sharp", value: "2px" },
  { label: "Soft", value: "6px" },
  { label: "Round", value: "9999px" },
];

const DENSITY_PRESETS = [
  { label: "Compact", py: "0.45rem", px: "0.85rem" },
  { label: "Default", py: "0.62rem", px: "1.1rem" },
  { label: "Spacious", py: "0.78rem", px: "1.35rem" },
];

interface PerfRow {
  id: string;
  route: string;
  lcp: number;
  inp: number;
  cls: number;
  bundleKb: number;
  status: "Passing" | "Needs Audit";
}

const PERF_ROWS: PerfRow[] = [
  { id: "1", route: "/ (Portfolio Home)", lcp: 0.8, inp: 32, cls: 0.0, bundleKb: 78, status: "Passing" },
  { id: "2", route: "/projects/digital-ticketing-platform", lcp: 0.9, inp: 28, cls: 0.0, bundleKb: 64, status: "Passing" },
  { id: "3", route: "/projects/uniform-junction", lcp: 1.1, inp: 78, cls: 0.0, bundleKb: 92, status: "Passing" },
  { id: "4", route: "/projects/bookstore-web-app", lcp: 0.9, inp: 44, cls: 0.0, bundleKb: 71, status: "Passing" },
  { id: "5", route: "/projects/algoview", lcp: 0.8, inp: 34, cls: 0.0, bundleKb: 68, status: "Passing" },
  { id: "6", route: "/legacy-reports-archive", lcp: 2.7, inp: 215, cls: 0.14, bundleKb: 248, status: "Needs Audit" },
];

type SortKey = "route" | "lcp" | "inp" | "bundleKb";

function hexToLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = hexToLuminance(hexA);
  const lumB = hexToLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

export function CraftLab() {
  const { theme, a11yAudit, toggleA11yAudit, setPaletteOpen } = useTheme();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<LabTab>("tokens");

  // Token Specimen state
  const [accent, setAccent] = useState(ACCENT_PRESETS[0]);
  const [radius, setRadius] = useState(RADIUS_PRESETS[1]);
  const [density, setDensity] = useState(DENSITY_PRESETS[1]);
  const [emailInput, setEmailInput] = useState("hiring@company.com");
  const [alertsOn, setAlertsOn] = useState(true);

  // Table state
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Passing" | "Needs Audit">("All");
  const [sortKey, setSortKey] = useState<SortKey>("lcp");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [loadingSim, setLoadingSim] = useState(false);

  const emailInvalid =
    emailInput.trim().length > 0 &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.trim());

  const tokenCssSnippet = `:root {\n  --accent-primary: ${accent.hex};\n  --control-radius: ${radius.value};\n  --control-padding-y: ${density.py};\n  --control-padding-x: ${density.px};\n}`;

  const handleSort = (nextKey: SortKey) => {
    if (sortKey === nextKey) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(nextKey);
      setSortDir("asc");
    }
  };

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = PERF_ROWS.filter((row) => {
      const matchesQuery = !query || row.route.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "All" || row.status === statusFilter;
      return matchesQuery && matchesStatus;
    });

    return list.sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (typeof valA === "string" && typeof valB === "string") {
        return sortDir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortDir === "asc"
        ? Number(valA) - Number(valB)
        : Number(valB) - Number(valA);
    });
  }, [search, sortDir, sortKey, statusFilter]);

  const simulateReload = () => {
    setLoadingSim(true);
    window.setTimeout(() => setLoadingSim(false), 700);
  };

  const contrastPairs = useMemo(() => {
    const bg = theme === "light" ? "#faf9f6" : "#0e0e0f";
    const surface = theme === "light" ? "#ffffff" : "#18181b";
    const ink = theme === "light" ? "#111110" : "#f4f4f2";
    const secondary = theme === "light" ? "#4f4e4a" : "#b4b4bc";
    const activeAccent = theme === "light" ? "#1b4fd8" : "#60a5fa";

    return [
      { label: "Primary Text / Canvas", fg: ink, bg },
      { label: "Secondary Text / Canvas", fg: secondary, bg },
      { label: "Accent Link / Surface", fg: activeAccent, bg: surface },
      { label: "Button Text / Accent", fg: theme === "light" ? "#ffffff" : "#0b1220", bg: activeAccent },
    ].map((pair) => {
      const ratio = contrastRatio(pair.fg, pair.bg);
      const grade = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "AA Large";
      return { ...pair, ratio: ratio.toFixed(2), grade };
    });
  }, [theme]);

  return (
    <section id="craft-lab" className="section" aria-labelledby="lab-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Interactive UI Craft Lab</p>
          <h2 id="lab-heading" className="section-title">
            Don’t take my resume for it—test the UI live.
          </h2>
          <p className="section-description">
            Three interactive React demos showcasing everyday UI engineering
            craft: token-driven styling, sortable data tables, and live WCAG
            contrast checks.
          </p>
        </div>

        <div className={styles.labFrame}>
          <div className={styles.tabBar} role="tablist" aria-label="UI Engineering demos">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "tokens"}
              aria-controls="panel-tokens"
              id="tab-tokens"
              className={styles.tab}
              onClick={() => setActiveTab("tokens")}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
              <span>Design Tokens</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "table"}
              aria-controls="panel-table"
              id="tab-table"
              className={styles.tab}
              onClick={() => setActiveTab("table")}
            >
              <Table2 size={15} aria-hidden="true" />
              <span>Sortable Data Table</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "a11y"}
              aria-controls="panel-a11y"
              id="tab-a11y"
              className={styles.tab}
              onClick={() => setActiveTab("a11y")}
            >
              <Eye size={15} aria-hidden="true" />
              <span>WCAG &amp; A11y Audit</span>
            </button>
          </div>

          {/* PANEL 1: DESIGN TOKEN STUDIO */}
          {activeTab === "tokens" && (
            <div
              id="panel-tokens"
              role="tabpanel"
              aria-labelledby="tab-tokens"
              className={styles.panel}
            >
              <div className={styles.tokenGrid}>
                <div className={styles.controls}>
                  <div className={styles.controlGroup}>
                    <span className={styles.controlLabel}>Brand Accent</span>
                    <div className={styles.swatchRow}>
                      {ACCENT_PRESETS.map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          className={styles.swatchBtn}
                          style={{ backgroundColor: preset.hex }}
                          aria-label={`Set accent color to ${preset.name}`}
                          aria-pressed={accent.name === preset.name}
                          onClick={() => setAccent(preset)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className={styles.controlGroup}>
                    <span className={styles.controlLabel}>Radius Scale</span>
                    <div className={styles.segmented}>
                      {RADIUS_PRESETS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          className={styles.segBtn}
                          aria-pressed={radius.label === preset.label}
                          onClick={() => setRadius(preset)}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={styles.controlGroup}>
                    <span className={styles.controlLabel}>Control Density</span>
                    <div className={styles.segmented}>
                      {DENSITY_PRESETS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          className={styles.segBtn}
                          aria-pressed={density.label === preset.label}
                          onClick={() => setDensity(preset)}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={styles.specimen}
                  style={
                    {
                      "--demo-accent": accent.hex,
                      "--demo-radius": radius.value,
                      "--demo-py": density.py,
                      "--demo-px": density.px,
                    } as React.CSSProperties
                  }
                >
                  <div className={styles.specimenHeader}>
                    <h3 className={styles.specimenTitle}>Live Primitive Specimen</h3>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => {
                        navigator.clipboard?.writeText(tokenCssSnippet);
                        showToast("CSS tokens copied to clipboard");
                      }}
                    >
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy CSS</span>
                    </button>
                  </div>

                  <div className={styles.specimenRow}>
                    <button
                      type="button"
                      className={styles.demoBtnPrimary}
                      onClick={() => showToast(`Saved with ${accent.name} token theme`)}
                    >
                      Primary Action
                    </button>
                    <button
                      type="button"
                      className={styles.demoBtnSecondary}
                      onClick={() => showToast("Secondary action triggered")}
                    >
                      Secondary
                    </button>
                  </div>

                  <div className={styles.demoFormRow}>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="demo-email" className={styles.fieldLabel}>
                        Validated Email Input
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        className={styles.demoInput}
                        value={emailInput}
                        aria-invalid={emailInvalid}
                        aria-describedby={emailInvalid ? "demo-email-err" : "demo-email-hint"}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="name@company.com"
                      />
                      {emailInvalid ? (
                        <span id="demo-email-err" className={styles.fieldError}>
                          Enter a valid email address (aria-invalid=&quot;true&quot;).
                        </span>
                      ) : (
                        <span id="demo-email-hint" className={styles.fieldHint}>
                          Try typing an invalid email to test inline accessible error state.
                        </span>
                      )}
                    </div>

                    <div className={styles.switchLabel}>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={alertsOn}
                        aria-label="Toggle performance CI alerts"
                        className={styles.switchTrack}
                        onClick={() => setAlertsOn((prev) => !prev)}
                      >
                        <span className={styles.switchThumb} />
                      </button>
                      <span>{alertsOn ? "CI Alerts On" : "CI Alerts Off"}</span>
                    </div>
                  </div>

                  <pre className={styles.tokenOutput}>
                    <code>{tokenCssSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* PANEL 2: SORTABLE & SEARCHABLE DATA TABLE */}
          {activeTab === "table" && (
            <div
              id="panel-table"
              role="tabpanel"
              aria-labelledby="tab-table"
              className={styles.panel}
            >
              <div className={styles.tableToolbar}>
                <div className={styles.searchWrap}>
                  <Search size={14} className={styles.searchIcon} aria-hidden="true" />
                  <input
                    type="search"
                    className={styles.searchInput}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter routes…"
                    aria-label="Filter route benchmarks"
                  />
                </div>

                <div className={styles.toolbarRight}>
                  {(["All", "Passing", "Needs Audit"] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      className={styles.segBtn}
                      aria-pressed={statusFilter === status}
                      onClick={() => setStatusFilter(status)}
                    >
                      {status}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={simulateReload}
                    disabled={loadingSim}
                    style={{ padding: "0.42rem 0.75rem", fontSize: "0.8rem" }}
                  >
                    {loadingSim && <Loader2 size={13} aria-hidden="true" />}
                    <span>Simulate Load</span>
                  </button>
                </div>
              </div>

              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th aria-sort={sortKey === "route" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}>
                        <button type="button" className={styles.sortBtn} onClick={() => handleSort("route")}>
                          Route <ArrowUpDown size={12} aria-hidden="true" />
                        </button>
                      </th>
                      <th aria-sort={sortKey === "lcp" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}>
                        <button type="button" className={styles.sortBtn} onClick={() => handleSort("lcp")}>
                          LCP (s) <ArrowUpDown size={12} aria-hidden="true" />
                        </button>
                      </th>
                      <th aria-sort={sortKey === "inp" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}>
                        <button type="button" className={styles.sortBtn} onClick={() => handleSort("inp")}>
                          INP (ms) <ArrowUpDown size={12} aria-hidden="true" />
                        </button>
                      </th>
                      <th>CLS</th>
                      <th aria-sort={sortKey === "bundleKb" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}>
                        <button type="button" className={styles.sortBtn} onClick={() => handleSort("bundleKb")}>
                          JS (KB) <ArrowUpDown size={12} aria-hidden="true" />
                        </button>
                      </th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loadingSim ? (
                      Array.from({ length: 4 }).map((_, i) => (
                        <tr key={i}>
                          <td colSpan={6}>
                            <div className={styles.skeletonBar} style={{ width: `${65 + (i % 3) * 12}%` }} />
                          </td>
                        </tr>
                      ))
                    ) : filteredRows.length === 0 ? (
                      <tr>
                        <td colSpan={6} className={styles.emptyState}>
                          No routes match “{search}”.{" "}
                          <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={() => {
                              setSearch("");
                              setStatusFilter("All");
                            }}
                          >
                            Reset filters
                          </button>
                        </td>
                      </tr>
                    ) : (
                      filteredRows.map((row) => (
                        <tr key={row.id}>
                          <td style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}>
                            {row.route}
                          </td>
                          <td>{row.lcp.toFixed(1)}s</td>
                          <td>{row.inp} ms</td>
                          <td>{row.cls.toFixed(2)}</td>
                          <td>{row.bundleKb} KB</td>
                          <td>
                            <span
                              className={`${styles.statusBadge} ${
                                row.status === "Passing" ? styles.statusPass : styles.statusWarn
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              <p className={styles.fieldHint} style={{ marginTop: "0.75rem" }}>
                * Sample illustrative benchmark matrix demonstrating accessible <code>aria-sort</code>, search, status filtering, loading skeletons, and zero-match recovery.
              </p>
            </div>
          )}

          {/* PANEL 3: WCAG & ACCESSIBILITY INSPECTOR */}
          {activeTab === "a11y" && (
            <div
              id="panel-a11y"
              role="tabpanel"
              aria-labelledby="tab-a11y"
              className={styles.panel}
            >
              <div className={styles.a11yGrid}>
                <div className={styles.contrastList}>
                  {contrastPairs.map((pair) => (
                    <div key={pair.label} className={styles.contrastRow}>
                      <div className={styles.pairPreview}>
                        <span
                          className={styles.pairSwatch}
                          style={{ backgroundColor: pair.bg, color: pair.fg }}
                        >
                          Aa
                        </span>
                        <div>
                          <p className={styles.pairName}>{pair.label}</p>
                          <p className={styles.pairHex}>
                            {pair.fg} on {pair.bg}
                          </p>
                        </div>
                      </div>
                      <div className={styles.ratioGroup}>
                        <span>{pair.ratio}:1</span>
                        <span className={`${styles.statusBadge} ${styles.statusPass}`}>
                          {pair.grade}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.a11yActions}>
                  <h3 className={styles.specimenTitle}>
                    Inspect live semantics ({theme} theme)
                  </h3>
                  <p className={styles.a11yNote}>
                    Toggle landmark outlines to inspect semantic HTML5 regions
                    (<code>header</code>, <code>nav</code>, <code>main</code>,{" "}
                    <code>section</code>, <code>footer</code>) and interactive
                    focusable elements across this entire site. Switch between
                    Light and Dark mode in the header to recalculate WCAG ratios
                    live.
                  </p>
                  <div className={styles.actionStack}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={toggleA11yAudit}
                      aria-pressed={a11yAudit}
                    >
                      <Eye size={15} aria-hidden="true" />
                      <span>
                        {a11yAudit ? "Hide Outlines" : "Show Landmark Outlines"}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setPaletteOpen(true)}
                    >
                      <Keyboard size={15} aria-hidden="true" />
                      <span>Open ⌘K Palette</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
