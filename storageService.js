/**
 * storageService.js
 * ─────────────────
 * All persistence logic lives here. To swap to Firebase:
 *   1. Replace _read() / _write() with Firestore get/set calls.
 *   2. Make the public methods async and await them in components.
 *   3. No other file needs to change.
 *
 * Data shape stored in localStorage:
 * {
 *   userId: "user_123",
 *   logs: [
 *     {
 *       date: "YYYY-MM-DD",
 *       steps: number,
 *       workouts: [{ type, duration, calories }],
 *       totalCalories: number
 *     }
 *   ]
 * }
 */

const STORAGE_KEY = "fittrack_data";

/** Returns a blank data skeleton (first-time user). */
const _defaultData = () => ({
  userId: "user_123",
  logs: [],
});

/** Safely reads the JSON blob from localStorage. */
const _read = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : _defaultData();
  } catch {
    return _defaultData();
  }
};

/** Safely writes the JSON blob to localStorage. */
const _write = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error("[FitTrack] Failed to write to localStorage:", err);
  }
};

/* ── Public API ── */

/**
 * getLogs()
 * Returns the full array of daily log entries.
 * @returns {Array}
 */
export const getLogs = () => {
  return _read().logs;
};

/**
 * saveLog(entry)
 * Appends a raw log entry object to the logs array.
 * Prefer updateDailyEntry() for normal use.
 * @param {Object} entry
 */
export const saveLog = (entry) => {
  const data = _read();
  data.logs.push(entry);
  _write(data);
};

/**
 * updateDailyEntry(dateStr, workout, steps)
 * Finds the log for `dateStr` and merges the new workout + steps into it.
 * Creates the entry if it doesn't exist yet.
 *
 * @param {string} dateStr   - "YYYY-MM-DD"
 * @param {Object} workout   - { type, duration, calories }
 * @param {number} steps     - steps from this workout session
 * @returns {Array}          - updated logs array (for immediate state sync)
 */
export const updateDailyEntry = (dateStr, workout, steps) => {
  const data = _read();
  const existingIndex = data.logs.findIndex((log) => log.date === dateStr);

  if (existingIndex >= 0) {
    // Merge into existing daily entry
    data.logs[existingIndex].workouts.push(workout);
    data.logs[existingIndex].steps += steps;
    data.logs[existingIndex].totalCalories += workout.calories;
  } else {
    // Create a fresh daily entry
    data.logs.push({
      date: dateStr,
      steps,
      workouts: [workout],
      totalCalories: workout.calories,
    });
  }

  _write(data);
  return data.logs;
};

/**
 * clearAll()
 * Resets all data back to the default skeleton.
 * Useful for testing or a "reset progress" button.
 */
export const clearAll = () => {
  _write(_defaultData());
};

const storageService = { getLogs, saveLog, updateDailyEntry, clearAll };
export default storageService;
