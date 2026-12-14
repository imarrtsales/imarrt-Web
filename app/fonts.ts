import localFont from "next/font/local";

// Fonts are self-hosted from app/fonts (latin subset from Google Fonts),
// so builds never depend on reaching fonts.googleapis.com.
// Shared by the root layout and app/global-error.tsx.

export const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const dancingScript = localFont({
  src: "./fonts/DancingScript-Variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-dancing",
  display: "swap",
  fallback: ["cursive"],
});

export const playfair = localFont({
  src: "./fonts/PlayfairDisplay-Variable.woff2",
  weight: "400 900",
  style: "normal",
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const fontVariables = `${poppins.variable} ${dancingScript.variable} ${playfair.variable}`;
