import localFont from "next/font/local";

/**
 * Fuentes servidas desde nuestro propio dominio (sin peticiones a Google).
 * Sora: títulos. Outfit: texto. Ambas variables y con licencia SIL OFL 1.1.
 */
export const sora = localFont({
  src: "./sora-latin-variable.woff2",
  variable: "--font-sora",
  weight: "100 800",
  display: "swap",
  fallback: ["Trebuchet MS", "Verdana", "sans-serif"],
});

export const outfit = localFont({
  src: "./outfit-latin-variable.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
  fallback: ["Verdana", "Arial", "sans-serif"],
});
