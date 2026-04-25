/**
 * Dashboard.jsx
 * ─────────────
 * Main dashboard layout. Composes all child components and stat cards.
 * Receives processed data as props; no direct storage calls here.
 */

import React from "react";
import ProgressCircle from "./ProgressCircle";
import CaloriesChart  from "./CaloriesChart";
import { EXERCISE_TYPES } from "./ActivityForm";

/* ── Helper: emoji for an exercise type ── */
const emojiFor = (type) =>
  EXERCISE_TYPES.find((e) => e.value === type)?.emoji || "🏃";

/* ════════════════════════════════════════
   StatCard — small metric tile
   ════════════════════════════════════════ */
function StatCard({ icon, label, value, unit, accentColor }) {
  return (
    <div
      className="card"
      style={{ position: "relative", overflow: "hidden" }}
    >
      {/* Decorative background circle */}
      <div
        style={{
          position: "absolute",
          right: -22,
          bottom: -22,
          width: 90,
          height: 90,
          borderRadius: "50%",
          background: accentColor,
          opacity: 0.06,
        }}
      />

      {/* Icon badge */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 17,
          background: `${accentColor}18`,
          marginBottom: 10,
        }}
      >
        {icon}
      </div>

      {/* Label */}
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: "var(--text-muted)",
          marginBottom: 4,
        }}
      >
        {label}
      </div>

      {/* Value */}
      <div
        style={{
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: "-1px",
          color: "var(--text-primary)",
          lineHeight: 1,
        }}
      >
        {value}
      </div>

      {/* Sub-label */}
      <div
        style={{
          fontSize: 13,
          color: "var(--text-secondary)",
          marginTop: 4,
        }}
      >
        {unit}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   WorkoutsCard — today's session list
   ════════════════════════════════════════ */
function WorkoutsCard({ workouts }) {
  return (
    <div className="card">
      <div
        style={{
          fontSize: 16,
          fontWeight: 700,
          color: "var(--text-primary)",
          marginBottom: 16,
        }}
      >
        Today's Sessions
      </div>

      {workouts.length === 0 ? (
        /* Empty state */
        <div
          style={{
            textAlign: "center",
            padding: "24px 0",
            color: "var(--text-muted)",
            fontSize: 13,
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>🎯</div>
          <div style={{ fontWeight: 600 }}>No workouts yet today</div>
          <div style={{ marginTop: 4, fontSize: 12 }}>Log your first activity!</div>
        </div>
      ) : (
        workouts.map((w, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 0",
              borderBottom:
                i < workouts.length - 1 ? "1px solid var(--border)" : "none",
            }}
          >
            {/* Emoji badge */}
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                background: "var(--surface-2)",
                flexShrink: 0,
              }}
            >
              {emojiFor(w.type)}
            </div>

            {/* Info */}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
                {w.type}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 1 }}>
                {w.duration} min
              </div>
            </div>

            {/* Calories */}
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "var(--accent)",
                fontFamily: "'DM Mono', monospace",
              }}
            >
              {w.calories} kcal
            </div>
          </div>
        ))
      )}
    </div>
  );
}

/* ════════════════════════════════════════
   Dashboard (main export)
   ════════════════════════════════════════ */
/**
 * @param {Object}   todayEntry    - { steps, workouts, totalCalories, ... }
 * @param {number}   stepPct       - 0-100 percentage for the progress ring
 * @param {Array}    weekData      - 7-day calorie data for the chart
 * @param {number}   streak        - consecutive active days
 * @param {number}   totalDuration - total minutes active today
 */
function Dashboard({ todayEntry, stepPct, weekData, streak, totalDuration }) {
  return (
    <>
      {/* ── Row 1: Steps ring + Calories chart ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.6fr",
          gap: 16,
          marginBottom: 16,
          animation: "fadeUp 0.45s 0.1s ease both",
        }}
        className="responsive-grid-top"
      >
        <ProgressCircle pct={stepPct} steps={todayEntry.steps} />
        <CaloriesChart weekData={weekData} />
      </div>

      {/* ── Row 2: Stat cards ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginBottom: 16,
          animation: "fadeUp 0.45s 0.15s ease both",
        }}
      >
        <StatCard
          icon="🔥"
          label="Calories Today"
          value={todayEntry.totalCalories.toLocaleString()}
          unit="kcal burned"
          accentColor="#FF5C35"
        />
        <StatCard
          icon="⏱"
          label="Active Time"
          value={totalDuration}
          unit="minutes today"
          accentColor="#3B82F6"
        />
      </div>

      {/* ── Row 3: Today's sessions + Streak card ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr",
          gap: 16,
          animation: "fadeUp 0.45s 0.2s ease both",
        }}
        className="responsive-grid-bottom"
      >
        <WorkoutsCard workouts={todayEntry.workouts} />
        <StatCard
          icon="🏅"
          label="Active Streak"
          value={streak}
          unit={streak === 1 ? "day active" : "days active"}
          accentColor="#22C55E"
        />
      </div>

      {/* ── Responsive overrides (inline media query via a style tag) ── */}
      <style>{`
        @media (max-width: 768px) {
          .responsive-grid-top,
          .responsive-grid-bottom {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}

export default Dashboard;
