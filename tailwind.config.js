/** @type {import('tailwindcss').Config} */
// Colours come from CSS variables (see src/styles/globals.css) so any section
// can switch between the light, gray and dark tones without touching its markup.
const channel = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: channel("bg"),
        surface: channel("surface"),
        ink: channel("ink"),
        muted: channel("muted"),
        line: channel("line"),
        ok: channel("ok"),
        bad: channel("bad"),
        warn: channel("warn"),
      },
      fontFamily: {
        sans: [
          '"SF Pro Display"', '"SF Pro Text"', "-apple-system", "BlinkMacSystemFont",
          "Geist", '"Segoe UI Variable Display"', '"Segoe UI"', "system-ui", "sans-serif",
        ],
        mono: ['"SF Mono"', '"Geist Mono"', "ui-monospace", "Consolas", "monospace"],
      },
      transitionTimingFunction: {
        apple: "cubic-bezier(0.28, 0.11, 0.32, 1)",
      },
    },
  },
  plugins: [],
};
