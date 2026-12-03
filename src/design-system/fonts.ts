import { Caveat, Inter, JetBrains_Mono } from "next/font/google";

// Version B (UI UX Pro Max: Minimalism & Swiss Style, Inter for headings and text).
export const display = Inter({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--jv-font-display",
  display: "swap",
});

export const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--jv-font-body",
  display: "swap",
});

export const script = Caveat({
  subsets: ["latin"],
  weight: "600",
  variable: "--jv-font-script",
  display: "swap",
});

export const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "500",
  variable: "--jv-font-mono",
  display: "swap",
});

/** Class list that exposes every font variable to a subtree. */
export const fontVariables = [display, body, script, mono].map((f) => f.variable).join(" ");
