/**
 * ProgressCircle.jsx
 * ──────────────────
 * Animated SVG circular progress ring showing daily step goal progress.
 * Turns green when the 10K step goal is reached.
 */

import React from "react";

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const STEP_GOAL = 10_000;

/**
 * @param {number}  pct    - 0 to 100, how far along the ring to fill
 * @param {number}  steps  - raw step count for display
 * @param {number}  [goal] - step goal (default 10,000)
 */
function ProgressCircle({ pct, steps, goal = STEP_GOAL }) {
  const offset = CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;
  const goalReached = steps >= goal;
  const gradientId = "stepGradient";

  /** Format large numbers: 12345 → "12.3K" */
  const formatSteps = (n) => {
    if (n >= 10_000) return "10K+";
    if (n >= 1_000)  return `${(n / 1_000).toFixed(1)}K`;
    return n.toLocaleString();
  };

  return (
    <div
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "28px",
      }}
    >
      {/* Label */}
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: "var(--text-muted)",
          marginBottom: 8,
        }}
      >
        Daily Steps
      </div>

      {/* SVG Ring */}
      <svg width="148" height="148" viewBox="0 0 148 148">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#FF8C6B" />
            <stop offset="100%" stopColor="#FF5C35" />
          </linearGradient>
        </defs>

        {/* Background track */}
        <circle
          className="progress-ring-track"
          cx="74"
          cy="74"
          r={RADIUS}
        />

        {/* Animated fill arc */}
        <circle
          className="progress-ring-fill progress-ring"
          cx="74"
          cy="74"
          r={RADIUS}
          stroke={goalReached ? "#22C55E" : `url(#${gradientId})`}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
        />

        {/* Center step count */}
        <text
          x="74"
          y="69"
          textAnchor="middle"
          fontSize="24"
          fontWeight="800"
          fill="var(--text-primary)"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          {formatSteps(steps)}
        </text>

        {/* Center goal label */}
        <text
          x="74"
          y="88"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="var(--text-muted)"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          / {(goal / 1_000).toFixed(0)}K goal
        </text>
      </svg>

      {/* Goal status chip */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          padding: "5px 12px",
          borderRadius: 50,
          fontSize: 12,
          fontWeight: 600,
          marginTop: 8,
          background: goalReached ? "var(--green-soft)" : "var(--accent-soft)",
          color: goalReached ? "#15803D" : "var(--accent)",
        }}
      >
        <span>{goalReached ? "✓" : "◎"}</span>
        {goalReached
          ? "Goal Reached!"
          : `${(goal - steps).toLocaleString()} steps to go`}
      </div>
    </div>
  );
}

export default ProgressCircle;
