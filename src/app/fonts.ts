import localFont from "next/font/local";

export const geist = localFont({
  variable: "--font-geist",
  src: [
    { path: "./fonts/Geist-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Geist-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/Geist-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Geist-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Geist-700.woff2", weight: "700", style: "normal" },
  ],
});

export const geistMono = localFont({
  variable: "--font-geist-mono",
  src: [
    { path: "./fonts/GeistMono-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeistMono-700.woff2", weight: "700", style: "normal" },
  ],
});

export const instrumentSerif = localFont({
  variable: "--font-instrument-serif",
  src: [
    { path: "./fonts/InstrumentSerif-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-400-italic.woff2", weight: "400", style: "italic" },
  ],
});
