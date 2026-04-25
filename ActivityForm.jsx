/**
 * ActivityForm.jsx
 * ────────────────
 * Modal form for logging a new workout activity.
 * Validates all fields before calling onSave().
 * Closes when the backdrop is clicked or Cancel is pressed.
 */

import React, { useState } from "react";

/** Supported exercise types with display emoji */
export const EXERCISE_TYPES = [
  { value: "Running",  emoji: "🏃" },
  { value: "Walking",  emoji: "🚶" },
  { value: "Cycling",  emoji: "🚴" },
  { value: "Yoga",     emoji: "🧘" },
  { value: "Gym",      emoji: "🏋️" },
];

/**
 * @param {Function} onClose  - called when modal should close (no save)
 * @param {Function} onSave   - called with { type, duration, steps, calories }
 */
function ActivityForm({ onClose, onSave }) {
  const [form, setForm] = useState({
    type:     "Running",
    duration: "",
    steps:    "",
    calories: "",
  });

  const [errors,  setErrors]  = useState({});
  const [saving,  setSaving]  = useState(false);

  /* ── Validation ── */
  const validate = () => {
    const e = {};
    if (!form.type)
      e.type = "Please select an exercise type.";
    if (!form.duration || isNaN(form.duration) || +form.duration <= 0)
      e.duration = "Enter a valid duration (e.g. 30).";
    if (form.steps === "" || isNaN(form.steps) || +form.steps < 0)
      e.steps = "Enter steps (0 or more).";
    if (!form.calories || isNaN(form.calories) || +form.calories <= 0)
      e.calories = "Enter calories burned (e.g. 250).";
    return e;
  };

  /* ── Field change helper ── */
  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  /* ── Submit ── */
  const handleSubmit = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    setSaving(true);

    // Small artificial delay so the button state is visible
    setTimeout(() => {
      onSave({
        type:     form.type,
        duration: +form.duration,
        steps:    +form.steps,
        calories: +form.calories,
      });
      onClose();
    }, 350);
  };

  /* ── Close when clicking outside the modal box ── */
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  /* ── Key: submit on Enter ── */
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
    if (e.key === "Escape") onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick} onKeyDown={handleKeyDown}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Log Activity"
      >
        {/* Drag handle — visible on mobile */}
        <div
          style={{
            width: 40, height: 4,
            background: "var(--border)",
            borderRadius: 2,
            margin: "0 auto 20px",
          }}
        />

        <div
          style={{
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "-0.4px",
            color: "var(--text-primary)",
            marginBottom: 20,
          }}
        >
          Log Activity 💪
        </div>

        {/* ── Exercise Type ── */}
        <div style={{ marginBottom: 16 }}>
          <label className="form-label" style={labelStyle}>Exercise Type</label>
          <select
            className="form-select"
            value={form.type}
            onChange={(e) => setField("type", e.target.value)}
          >
            {EXERCISE_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.emoji} {t.value}
              </option>
            ))}
          </select>
          {errors.type && <ErrorMsg>{errors.type}</ErrorMsg>}
        </div>

        {/* ── Duration + Steps (side by side) ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
          <div>
            <label className="form-label" style={labelStyle}>Duration (min)</label>
            <input
              className={`form-input${errors.duration ? " error" : ""}`}
              type="number"
              min="1"
              placeholder="e.g. 30"
              value={form.duration}
              onChange={(e) => setField("duration", e.target.value)}
            />
            {errors.duration && <ErrorMsg>{errors.duration}</ErrorMsg>}
          </div>

          <div>
            <label className="form-label" style={labelStyle}>Steps</label>
            <input
              className={`form-input${errors.steps ? " error" : ""}`}
              type="number"
              min="0"
              placeholder="e.g. 4500"
              value={form.steps}
              onChange={(e) => setField("steps", e.target.value)}
            />
            {errors.steps && <ErrorMsg>{errors.steps}</ErrorMsg>}
          </div>
        </div>

        {/* ── Calories ── */}
        <div style={{ marginBottom: 8 }}>
          <label className="form-label" style={labelStyle}>Calories Burned (kcal)</label>
          <input
            className={`form-input${errors.calories ? " error" : ""}`}
            type="number"
            min="1"
            placeholder="e.g. 280"
            value={form.calories}
            onChange={(e) => setField("calories", e.target.value)}
          />
          {errors.calories && <ErrorMsg>{errors.calories}</ErrorMsg>}
        </div>

        {/* ── Actions ── */}
        <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: "13px",
              border: "1.5px solid var(--border)",
              borderRadius: 50,
              background: "transparent",
              fontFamily: "inherit",
              fontSize: 14,
              fontWeight: 700,
              color: "var(--text-secondary)",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={saving}
            style={{
              flex: 2,
              padding: "13px",
              border: "none",
              borderRadius: 50,
              background: saving ? "var(--text-muted)" : "var(--accent)",
              fontFamily: "inherit",
              fontSize: 14,
              fontWeight: 700,
              color: "#fff",
              cursor: saving ? "not-allowed" : "pointer",
              boxShadow: saving ? "none" : "0 4px 16px rgba(255,92,53,0.3)",
              transition: "background 0.15s, transform 0.15s",
            }}
          >
            {saving ? "Saving…" : "Save Activity"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Shared label style ── */
const labelStyle = {
  display: "block",
  fontSize: 11,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: "var(--text-secondary)",
  marginBottom: 7,
};

/* ── Inline error message ── */
function ErrorMsg({ children }) {
  return (
    <div
      style={{
        fontSize: 12,
        color: "#EF4444",
        fontWeight: 500,
        marginTop: 5,
      }}
    >
      {children}
    </div>
  );
}

export default ActivityForm;
