/**
 * App.jsx
 * ───────
 * Root component. Owns all state and orchestrates:
 *   - Reading / writing via storageService
 *   - Computing derived values via calculations
 *   - Rendering Dashboard, ActivityForm modal, and Toast
 */

import React, { useState, useCallback } from "react";
import Dashboard    from "./components/Dashboard";
import ActivityForm from "./components/ActivityForm";
import storageService from "./services/storageService";
import {
  getTodayEntry,
  getLast7Days,
  calcStreak,
  stepGoalPct,
  totalDuration,
  todayStr,
} from "./utils/calculations";

/* ════════════════════════════════════════
   Toast component
   ════════════════════════════════════════ */
function Toast({ message, onDone }) {
  const [exiting, setExiting] = useState(false);

  React.useEffect(() => {
    const fadeTimer  = setTimeout(() => setExiting(true), 2_200);
    const doneTimer  = setTimeout(onDone, 2_600);
    return () => { clearTimeout(fadeTimer); clearTimeout(doneTimer); };
  }, [onDone]);

  return (
    <div className={`toast${exiting ? " out" : ""}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}

/* ════════════════════════════════════════
   App
   ════════════════════════════════════════ */
function App() {
  // ── State ──────────────────────────────────────────────────
  const [logs,     setLogs]     = useState(() => storageService.getLogs());
  const [showForm, setShowForm] = useState(false);
  const [toast,    setToast]    = useState(null);

  // ── Derived data (recomputed on each render — fast for this scale) ──
  const todayEntry   = getTodayEntry(logs);
  const weekData     = getLast7Days(logs);
  const streak       = calcStreak(logs);
  const pct          = stepGoalPct(todayEntry.steps);
  const activeMins   = totalDuration(todayEntry.workouts);

  const dateLabel = new Date().toLocaleDateString("en", {
    weekday: "long",
    month:   "long",
    day:     "numeric",
  });

  // ── Handlers ───────────────────────────────────────────────
  const handleSave = useCallback(({ type, duration, steps, calories }) => {
    const updatedLogs = storageService.updateDailyEntry(
      todayStr(),
      { type, duration, calories },
      steps
    );
    setLogs([...updatedLogs]);
    setToast(`✅ ${type} logged — ${calories} kcal burned!`);
  }, []);

  const handleCloseForm  = useCallback(() => setShowForm(false), []);
  const handleClearToast = useCallback(() => setToast(null),     []);

  // ── Render ─────────────────────────────────────────────────
  return (
    <>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 20px 80px",
        }}
      >
        {/* ── Header ── */}
        <header
          style={{
            display:        "flex",
            alignItems:     "center",
            justifyContent: "space-between",
            padding:        "28px 0 24px",
            flexWrap:       "wrap",
            gap:            12,
            animation:      "fadeUp 0.4s ease both",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 38, height: 38,
                background:    "var(--accent)",
                borderRadius:  10,
                display:       "flex",
                alignItems:    "center",
                justifyContent:"center",
                fontSize:      18,
              }}
            >
              ⚡
            </div>
            <span
              style={{
                fontSize:      22,
                fontWeight:    800,
                letterSpacing: "-0.5px",
                color:         "var(--text-primary)",
              }}
            >
              Fit<span style={{ color: "var(--accent)" }}>Track</span>
            </span>
          </div>

          {/* Right controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Streak badge — only shown when streak > 0 */}
            {streak > 0 && (
              <div
                style={{
                  display:     "flex",
                  alignItems:  "center",
                  gap:         6,
                  background:  "#FFF7ED",
                  border:      "1px solid #FED7AA",
                  padding:     "7px 13px",
                  borderRadius: 50,
                  fontSize:    13,
                  fontWeight:  600,
                  color:       "#C2410C",
                }}
                title={`${streak}-day active streak`}
              >
                🔥 {streak} day{streak !== 1 ? "s" : ""}
              </div>
            )}

            {/* Log Activity button */}
            <button
              onClick={() => setShowForm(true)}
              style={{
                background:    "var(--accent)",
                color:         "#fff",
                border:        "none",
                padding:       "11px 22px",
                borderRadius:  50,
                fontSize:      14,
                fontWeight:    700,
                fontFamily:    "inherit",
                cursor:        "pointer",
                display:       "flex",
                alignItems:    "center",
                gap:           7,
                boxShadow:     "0 4px 16px rgba(255,92,53,0.35)",
                transition:    "transform 0.15s, box-shadow 0.15s, background 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background  = "#E84A26";
                e.currentTarget.style.transform   = "translateY(-1px)";
                e.currentTarget.style.boxShadow   = "0 6px 20px rgba(255,92,53,0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background  = "var(--accent)";
                e.currentTarget.style.transform   = "translateY(0)";
                e.currentTarget.style.boxShadow   = "0 4px 16px rgba(255,92,53,0.35)";
              }}
            >
              <span style={{ fontSize: 16, lineHeight: 1 }}>+</span>
              Log Activity
            </button>
          </div>
        </header>

        {/* ── Date line ── */}
        <div
          style={{
            fontSize:      13,
            fontWeight:    500,
            color:         "var(--text-muted)",
            marginBottom:  24,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            animation:     "fadeUp 0.4s 0.05s ease both",
          }}
        >
          {dateLabel}
        </div>

        {/* ── Main Dashboard ── */}
        <Dashboard
          todayEntry={todayEntry}
          stepPct={pct}
          weekData={weekData}
          streak={streak}
          totalDuration={activeMins}
        />
      </div>

      {/* ── Activity Modal ── */}
      {showForm && (
        <ActivityForm onClose={handleCloseForm} onSave={handleSave} />
      )}

      {/* ── Toast Notification ── */}
      {toast && <Toast message={toast} onDone={handleClearToast} />}
    </>
  );
}

export default App;
