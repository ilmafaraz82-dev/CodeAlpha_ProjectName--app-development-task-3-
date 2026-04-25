/**
 * calculations.js
 * ───────────────
 * Pure utility functions — no side effects, no storage calls.
 * All functions receive data as arguments and return computed values.
 */

/**
 * Converts a Date object to a "YYYY-MM-DD" string (local time).
 * @param {Date} date
 * @returns {string}
 */
export const toDateStr = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

/**
 * Returns today's date string "YYYY-MM-DD".
 * @returns {string}
 */
export const todayStr = () => toDateStr(new Date());

/**
 * Finds the log entry for today, or returns a default empty entry.
 * @param {Array} logs
 * @returns {Object}
 */
export const getTodayEntry = (logs) => {
  const today = todayStr();
  return (
    logs.find((l) => l.date === today) || {
      date: today,
      steps: 0,
      workouts: [],
      totalCalories: 0,
    }
  );
};

/**
 * Returns an array of 7 entries (today + 6 days back).
 * Each entry: { label: "Mon", date: "YYYY-MM-DD", calories, hasActivity }
 * @param {Array} logs
 * @returns {Array}
 */
export const getLast7Days = (logs) => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = toDateStr(d);
    const entry = logs.find((l) => l.date === dateStr);
    days.push({
      label: d.toLocaleDateString("en", { weekday: "short" }),
      date: dateStr,
      calories: entry ? entry.totalCalories : 0,
      hasActivity: !!entry && entry.workouts.length > 0,
    });
  }
  return days;
};

/**
 * Calculates the current active streak (consecutive days with ≥1 workout).
 * Allows today to have 0 workouts and still preserve yesterday's streak.
 * @param {Array} logs
 * @returns {number}
 */
export const calcStreak = (logs) => {
  if (!logs.length) return 0;

  const activeDates = new Set(
    logs.filter((l) => l.workouts.length > 0).map((l) => l.date)
  );

  let streak = 0;
  const today = new Date();

  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = toDateStr(d);

    if (activeDates.has(dateStr)) {
      streak++;
    } else if (i > 0) {
      // Gap found — stop counting (allow today to be empty)
      break;
    }
  }

  return streak;
};

/**
 * Returns step progress as a 0–100 percentage (capped).
 * @param {number} steps
 * @param {number} [goal=10000]
 * @returns {number}
 */
export const stepGoalPct = (steps, goal = 10000) => {
  return Math.min((steps / goal) * 100, 100);
};

/**
 * Sums up total duration across an array of workout objects.
 * @param {Array} workouts
 * @returns {number}
 */
export const totalDuration = (workouts) => {
  return workouts.reduce((sum, w) => sum + (w.duration || 0), 0);
};

/**
 * Groups raw logs by date and returns a map: { "YYYY-MM-DD": logEntry }.
 * Useful for fast date-based lookups.
 * @param {Array} logs
 * @returns {Object}
 */
export const groupByDate = (logs) => {
  return logs.reduce((acc, log) => {
    acc[log.date] = log;
    return acc;
  }, {});
};

const calculations = {
  toDateStr,
  todayStr,
  getTodayEntry,
  getLast7Days,
  calcStreak,
  stepGoalPct,
  totalDuration,
  groupByDate,
};

export default calculations;
