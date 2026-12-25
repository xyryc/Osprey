import localFont from "next/font/local";

/* Typeset customer wordmarks. Each fictional company has its own typeface. */
const fraunces = localFont({ src: "../../app/fonts/Fraunces-600.woff2", weight: "600", preload: false });
const manrope = localFont({ src: "../../app/fonts/Manrope-800.woff2", weight: "800", preload: false });
const dmSans = localFont({ src: "../../app/fonts/DMSans-700.woff2", weight: "700", preload: false });
const newsreader = localFont({
  src: "../../app/fonts/Newsreader-400-italic.woff2",
  weight: "400",
  style: "italic",
  preload: false,
});
const jetbrains = localFont({ src: "../../app/fonts/JetBrainsMono-700.woff2", weight: "700", preload: false });
const jakarta = localFont({ src: "../../app/fonts/PlusJakartaSans-800.woff2", weight: "800", preload: false });
const instrumentSans = localFont({
  src: "../../app/fonts/InstrumentSans-700.woff2",
  weight: "700",
  preload: false,
});
const plexMono = localFont({ src: "../../app/fonts/IBMPlexMono-600.woff2", weight: "600", preload: false });

/** Font class for each wordmark typeface; size, tracking and colour are set where it is used. */
export const wordmarkFonts = {
  fraunces: fraunces.className,
  manrope: manrope.className,
  dmSans: dmSans.className,
  newsreader: newsreader.className,
  jetbrains: jetbrains.className,
  jakarta: jakarta.className,
  instrumentSans: instrumentSans.className,
  plexMono: plexMono.className,
} as const;
