/**
 * DESIGN TOKENS – single source of truth for brand colours.
 * Tailwind uses these for classes (bg-maroon, text-gold/50 …) and also
 * emits them as CSS variables (--maroon, --gold, --cream, --peacock, --ink …)
 * on :root, so plain CSS can use var(--maroon).
 */
module.exports = {
  colors: {
    maroon: { DEFAULT: "#6B1D2A", dark: "#4E1420", light: "#8A2C3C" },
    gold: { DEFAULT: "#C9A04A", dark: "#8A6A24" /* AA-safe gold for text on cream */, light: "#EAD9B0" },
    cream: { DEFAULT: "#FBF5EA", dark: "#F3E8D4" },
    peacock: { DEFAULT: "#0F6E6B", light: "#E3F1EF" },
    ink: { DEFAULT: "#231A1A", soft: "#5B4B4B" /* 7:1 on cream */ },
    whatsapp: "#1F8A4C",
  },
};
