/** Self-hosted Google Fonts via next/font (no layout shift, no external requests at runtime). */
import { Playfair_Display, Poppins, Noto_Sans_Devanagari } from "next/font/google";

export const heading = Playfair_Display({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-heading", display: "swap" });
export const body = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });
export const hindi = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600"], variable: "--font-hindi", display: "swap", preload: false });
