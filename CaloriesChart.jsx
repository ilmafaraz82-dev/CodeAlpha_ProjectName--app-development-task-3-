/**
 * CaloriesChart.jsx
 * ─────────────────
 * Bar chart showing calories burned over the last 7 days.
 * Uses Chart.js directly via a canvas ref for full control over styling.
 * Active days get an orange gradient; inactive days are a neutral grey.
 */

import React, { useRef, useEffect } from "react";
import { Chart, registerables } from "chart.js";

// Register all Chart.js components globally (safe to call multiple times)
Chart.register(...registerables);

/**
 * @param {Array} weekData - [{ label: "Mon", calories: 320, hasActivity: true }, ...]
 */
function CaloriesChart({ weekData }) {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);

  /* Build / rebuild chart whenever weekData changes */
  useEffect(() => {
    if (!canvasRef.current) return;

    // Destroy previous instance to avoid "canvas already in use" errors
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext("2d");

    // Gradient for active-day bars
    const activeGradient = ctx.createLinearGradient(0, 0, 0, 200);
    activeGradient.addColorStop(0,   "rgba(255, 92, 53, 0.90)");
    activeGradient.addColorStop(1,   "rgba(255, 92, 53, 0.25)");

    chartRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: weekData.map((d) => d.label),
        datasets: [
          {
            data: weekData.map((d) => d.calories),
            backgroundColor: weekData.map((d) =>
              d.hasActivity ? activeGradient : "rgba(232, 230, 222, 0.7)"
            ),
            borderRadius: 8,
            borderSkipped: false,
            maxBarThickness: 44,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 800,
          easing: "easeOutQuart",
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#1A1A18",
            titleColor: "#fff",
            bodyColor: "#A8A89A",
            padding: 10,
            cornerRadius: 10,
            displayColors: false,
            callbacks: {
              title: ([item]) => item.label,
              label: (item) =>
                item.parsed.y > 0
                  ? `${item.parsed.y.toLocaleString()} kcal`
                  : "No activity",
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              font: {
                family: "'Plus Jakarta Sans'",
                size: 11,
                weight: "600",
              },
              color: "#A8A89A",
            },
          },
          y: {
            grid: {
              color: "rgba(232, 230, 222, 0.5)",
              drawBorder: false,
            },
            ticks: {
              font: { family: "'DM Mono'", size: 10 },
              color: "#A8A89A",
              maxTicksLimit: 4,
              callback: (val) => (val > 0 ? `${val}` : "0"),
            },
            beginAtZero: true,
          },
        },
      },
    });

    // Cleanup on unmount
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [weekData]);

  /* Total calories across all 7 days */
  const weekTotal = weekData.reduce((sum, d) => sum + d.calories, 0);

  return (
    <div
      className="card"
      style={{ padding: "24px", display: "flex", flexDirection: "column" }}
    >
      {/* Header row */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <div>
          <div
            style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)" }}
          >
            Calories Burned
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
            Last 7 days
          </div>
        </div>

        {/* Week total callout */}
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "-0.5px",
              color: "var(--accent)",
              fontFamily: "'DM Mono', monospace",
            }}
          >
            {weekTotal.toLocaleString()}
          </div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600 }}>
            kcal this week
          </div>
        </div>
      </div>

      {/* Chart canvas */}
      <div style={{ position: "relative", height: 180, flex: 1 }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}

export default CaloriesChart;
