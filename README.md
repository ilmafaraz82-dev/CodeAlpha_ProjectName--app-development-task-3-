# ⚡ FitTrack — Minimalist Daily Fitness Tracker

A production-quality React fitness tracker with Chart.js visualizations, LocalStorage persistence, and a clean Apple Health-inspired UI.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## 📁 Project Structure

```
fittrack/
├── public/
│   └── index.html              # HTML shell
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx       # Main layout + stat cards + sessions list
│   │   ├── ActivityForm.jsx    # Modal form with validation
│   │   ├── ProgressCircle.jsx  # SVG ring for step goal
│   │   └── CaloriesChart.jsx   # Chart.js 7-day bar chart
│   ├── services/
│   │   └── storageService.js   # All localStorage logic (Firebase-ready)
│   ├── utils/
│   │   └── calculations.js     # Pure utility functions (totals, streak, etc.)
│   ├── App.jsx                 # Root component — state + orchestration
│   ├── index.js                # React entry point
│   └── index.css               # Global styles, CSS tokens, animations
├── tailwind.config.js
├── package.json
└── README.md
```

---

## 🏗 Architecture

### Storage Layer (`services/storageService.js`)

All persistence is isolated here. To migrate to Firebase later:
1. Replace `_read()` and `_write()` with Firestore calls
2. Make public functions `async`
3. No other file changes needed

**Public API:**
| Function | Description |
|---|---|
| `getLogs()` | Returns full logs array |
| `saveLog(entry)` | Appends a raw entry |
| `updateDailyEntry(date, workout, steps)` | Merges workout into the correct day |
| `clearAll()` | Resets all data |

### Utility Layer (`utils/calculations.js`)

Pure functions — no side effects, easy to unit-test.

| Function | Description |
|---|---|
| `getTodayEntry(logs)` | Today's log or empty default |
| `getLast7Days(logs)` | 7-day array for chart |
| `calcStreak(logs)` | Consecutive active-day streak |
| `stepGoalPct(steps)` | 0–100% for progress ring |
| `totalDuration(workouts)` | Sum of minutes |
| `groupByDate(logs)` | Date-keyed map for lookups |

---

## 🗄 Data Shape

```json
{
  "userId": "user_123",
  "logs": [
    {
      "date": "2024-01-15",
      "steps": 8200,
      "workouts": [
        { "type": "Running", "duration": 30, "calories": 320 },
        { "type": "Yoga",    "duration": 20, "calories": 90  }
      ],
      "totalCalories": 410
    }
  ]
}
```

---

## ✨ Features

- **Activity Logging** — Running, Walking, Cycling, Yoga, Gym with full validation
- **Circular Step Progress** — Animated SVG ring, turns green at 10K goal
- **7-Day Calorie Chart** — Chart.js bar chart with gradient fill
- **Streak Tracking** — Consecutive active days shown in header
- **Goal Completion** — Visual chip shows steps remaining or "Goal Reached!"
- **Real-time UI** — UI updates instantly on every log entry
- **Responsive** — Mobile bottom-sheet modal, desktop centered modal
- **Toast Notifications** — Confirms each logged workout
- **Persistent Data** — Survives page refresh via localStorage

---

## 🔧 Extending

### Add Firebase
Replace the body of `storageService.js` with Firestore equivalents. The component layer is untouched.

### Add New Exercise Types
Edit the `EXERCISE_TYPES` array in `ActivityForm.jsx`.

### Change Step Goal
Pass a `goal` prop to `<ProgressCircle>` or update the default in `calculations.js`.
