import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const tokens = require("./design-tokens.js");

/** Flattens tokens → { "--maroon": "#6B1D2A", "--maroon-dark": "#4E1420", … } */
function cssVars(colors: Record<string, string | Record<string, string>>) {
  const out: Record<string, string> = {};
  for (const [name, v] of Object.entries(colors)) {
    if (typeof v === "string") out[`--${name}`] = v;
    else for (const [shade, hex] of Object.entries(v)) out[shade === "DEFAULT" ? `--${name}` : `--${name}-${shade}`] = hex;
  }
  return out;
}

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: tokens.colors,
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        hindi: ["var(--font-hindi)", "var(--font-body)", "sans-serif"],
      },
      borderRadius: { card: "8px" },
      boxShadow: {
        soft: "0 2px 12px rgba(35, 26, 26, 0.08)",
        lift: "0 8px 28px rgba(107, 29, 42, 0.14)",
      },
      screens: { xs: "360px" },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({ ":root": { ...cssVars(tokens.colors), "--radius": "8px" } });
    }),
  ],
};
export default config;
