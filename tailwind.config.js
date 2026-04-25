/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        jakarta: ["'Plus Jakarta Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        bg: "#F5F5F0",
        surface: "#FFFFFF",
        "surface-2": "#F0EFE8",
        border: "#E8E6DE",
        accent: "#FF5C35",
        "accent-soft": "#FFF0EC",
        "accent-2": "#3B82F6",
        "accent-2-soft": "#EFF6FF",
        green: "#22C55E",
        "green-soft": "#F0FDF4",
        "text-primary": "#1A1A18",
        "text-secondary": "#6B6B60",
        "text-muted": "#A8A89A",
      },
      borderRadius: {
        card: "20px",
        sm: "12px",
      },
      boxShadow: {
        sm: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        md: "0 4px 16px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)",
        lg: "0 20px 60px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
};
