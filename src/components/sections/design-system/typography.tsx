import { site } from "@/lib/site";
import { SectionIntro } from "./section-intro";

const families = [
  {
    name: "Instrument Serif",
    use: "DISPLAY, QUOTES",
    text: "Headlines and pull quotes. Pair roman with italic for emphasis.",
    className: "font-serif",
  },
  {
    name: "Geist",
    use: "INTERFACE, BODY",
    text: "Headings, labels, body copy and numbers.",
    className: "font-sans font-medium",
  },
  {
    name: "Geist Mono",
    use: "DATA, CODE",
    text: "Eyebrows, IDs, tags and anything tabular.",
    className: "font-mono font-medium",
  },
];

type Style = {
  name: string;
  font: string;
  /** Desktop size / line height and tracking. */
  size: string;
  tracking: string;
  sample: string;
  className: string;
};

const serif = "INSTRUMENT SERIF 400";
const displayXl = { font: serif, size: "88 / 92", tracking: "-2%", className: "type-display-xl" };
const displayL = { font: serif, size: "64 / 68", tracking: "-1.5%", className: "type-display-l" };
const displayM = { font: serif, size: "48 / 52", tracking: "-1%", className: "type-display-m" };
const quoteL = { font: serif, size: "36 / 42", tracking: "-1%", className: "type-quote-l" };

const italic = <T extends { font: string; className: string }>(style: T) => ({
  ...style,
  font: `${style.font} ITALIC`,
  className: `${style.className} italic`,
});

const styles: Style[] = [
  { name: "Display / XL", ...displayXl, sample: "Pipeline" },
  { name: "Display / XL Italic", ...italic(displayXl), sample: "scored." },
  { name: "Display / L", ...displayL, sample: "Find buyers first" },
  { name: "Display / L Italic", ...italic(displayL), sample: "before they look." },
  { name: "Display / M", ...displayM, sample: "Signals, not noise" },
  { name: "Display / M Italic", ...italic(displayM), sample: "every single day." },
  { name: "Quote / L", ...quoteL, sample: "“We cut research time in half.”" },
  { name: "Quote / L Italic", ...italic(quoteL), sample: "— Head of Growth, Northwind" },
  {
    name: "Heading / L",
    font: "GEIST 500",
    size: "28 / 34",
    tracking: "-2%",
    className: "type-heading-l",
    sample: "Accounts ready to buy",
  },
  {
    name: "Heading / M",
    font: "GEIST 500",
    size: "20 / 26",
    tracking: "-1%",
    className: "type-heading-m",
    sample: "Intent score explained",
  },
  {
    name: "Heading / S",
    font: "GEIST 500",
    size: "16 / 22",
    tracking: "-0.5%",
    className: "type-heading-s",
    sample: "Sync with your CRM",
  },
  {
    name: "Metric / XL",
    font: "GEIST 500",
    size: "96 / 96",
    tracking: "-5%",
    className: "type-metric-xl",
    sample: "4.8×",
  },
  {
    name: "Metric / L",
    font: "GEIST 500",
    size: "48 / 52",
    tracking: "-3%",
    className: "type-metric-l",
    sample: "128k",
  },
  {
    name: "Metric / M",
    font: "GEIST 600",
    size: "28 / 32",
    tracking: "-2%",
    className: "type-metric-m",
    sample: "92%",
  },
  {
    name: "Body / L",
    font: "GEIST 400",
    size: "18 / 28",
    tracking: "-0.5%",
    className: "type-body-l",
    sample: `${site.wordmark} watches thousands of buying signals and ranks the accounts most likely to convert this quarter.`,
  },
  {
    name: "Body / M",
    font: "GEIST 400",
    size: "15 / 24",
    tracking: "0%",
    className: "type-body-m",
    sample:
      "Connect your CRM in minutes. Scores refresh every hour and push straight to the reps who own each account.",
  },
  {
    name: "Body / S",
    font: "GEIST 400",
    size: "13 / 20",
    tracking: "0%",
    className: "type-body-s",
    sample: "Scores are recalculated hourly from first- and third-party intent data.",
  },
  {
    name: "Label / M",
    font: "GEIST 500",
    size: "14 / 20",
    tracking: "0%",
    className: "type-label-m",
    sample: "Book a demo",
  },
  {
    name: "Label / S",
    font: "GEIST 500",
    size: "12 / 16",
    tracking: "0%",
    className: "type-label-s",
    sample: "Most popular",
  },
  {
    name: "Caption",
    font: "GEIST 400",
    size: "11 / 14",
    tracking: "0%",
    className: "type-caption",
    sample: "Updated 2 minutes ago",
  },
  {
    name: "Mono / S",
    font: "GEIST MONO 500",
    size: "11 / 14",
    tracking: "6%",
    className: "type-mono-s",
    sample: "ACCT_0X4F2A · SCORE 87",
  },
  {
    name: "Article / H2",
    font: "GEIST 500",
    size: "28 / 34",
    tracking: "-2%",
    className: "type-heading-l",
    sample: "How we score intent",
  },
  {
    name: "Article / Byline",
    font: "GEIST 400",
    size: "13 / 20",
    tracking: "0%",
    className: "text-[13px]/[20.02px]",
    sample: `By the ${site.wordmark} team · 6 min read`,
  },
  {
    name: "Article / Body",
    font: "GEIST 400",
    size: "18 / 28",
    tracking: "-0.5%",
    className: "type-body-l leading-[25.6px] tab:leading-[26.996px] desk:leading-[28.008px]",
    sample:
      "Most sales teams still guess which accounts to call. Here is how a scoring model replaces the guesswork.",
  },
];

export function Typography() {
  return (
    <section data-section="Typography" className="bg-surface px-5 py-24 tab:px-10">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-12">
        <SectionIntro
          eyebrow="02 — TYPOGRAPHY"
          title="Type scale"
          text="Instrument Serif sets the editorial tone, Geist carries the interface, and Geist Mono handles data and code."
        />
        <ul className="grid auto-rows-fr items-start gap-3 tab:grid-cols-3">
          {families.map(({ name, use, text, className }) => (
            <li key={name} className="flex flex-col gap-7 rounded-2xl bg-canvas p-6">
              <p aria-hidden className={`text-[72px]/[72px] tracking-[-0.02em] ${className}`}>
                Aa
              </p>
              <div className="flex flex-col gap-1">
                <h3 className="type-heading-s">{name}</h3>
                <p className="type-mono-s text-ink-faint">{use}</p>
                <p className="type-body-s text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <ul>
          {styles.map(({ name, font, size, tracking, sample, className }) => (
            <li
              key={name}
              className="relative hairline flex flex-col gap-3 py-6 after:border-0 after:border-t tab:flex-row tab:items-center tab:gap-8 tab:py-7"
            >
              <div className="flex shrink-0 flex-col gap-1 tab:w-60">
                <p className="type-label-m">{name}</p>
                <p className="type-mono-s text-ink-faint">{font}</p>
                <p className="type-mono-s whitespace-pre text-ink-faint">{`${size}  ·  ${tracking}`}</p>
              </div>
              <p className={`min-w-0 flex-1 ${className}`}>{sample}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
