/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#2563EB",   // blue
          secondary: "#10B981", // green
          accent: "#F59E0B",    // amber
          ink: "#111827",
          muted: "#6B7280",
          // Surfaces
          card: "#111418",     // dark card
          soft: "#0B0E12",     // dark background
          line: "#1F2430",
          // light mode surfaces
          lcard: "#FFFFFF",
          lsoft: "#F3F4F6",
          lline: "#E5E7EB",
        },
      },
      boxShadow: {
        soft: "0 8px 28px rgba(0,0,0,0.22)",
        softLight: "0 8px 24px rgba(17,24,39,0.08)",
      },
      borderRadius: {
        xl2: "1rem",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
