import { CountUp } from "@/components/motion/count-up";
import { Dot } from "@/components/ui/tag";
import { Module } from "./module";

const reasons = [
  { text: "Raised a $40M Series B", points: "+12" },
  { text: "Visited pricing 3× this week", points: "+8" },
  { text: "New VP Sales started 21 days ago", points: "+6" },
  { text: "No reply to last sequence", points: "−4" },
];

export function Score() {
  return (
    <Module
      name="Score"
      heading={
        <>
          Know who’s ready to buy — and <em>exactly why</em>.
        </>
      }
      body="Every account and contact gets a live 0–100 score built from your closed-won history. No black box: each score comes with the reasons behind it."
      points={[
        "Trained on your own wins and losses",
        "Fit, intent, engagement and timing in one number",
        "Score changes pushed to CRM and Slack-style alerts",
      ]}
      visualFirst
      visualClassName="bg-surface"
      canvas="center"
      className="pt-[34px] pb-16"
    >
      <ScorePanel />
    </Module>
  );
}

function ScorePanel() {
  return (
    <div className="absolute inset-0 m-auto flex h-fit w-[440px] flex-col gap-[18px] rounded-[22px] bg-subtle p-[22px] shadow-float">
      <div className="flex items-center gap-5">
        <div className="relative flex size-[120px] items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/art/score-ring-120.svg"
            alt=""
            width={120}
            height={120}
            loading="lazy"
            className="absolute inset-0 size-full"
          />
          <p className="relative text-[48px]/[52px] font-medium tracking-[-0.03em] tab:text-[44px]/[48px] desk:text-[48px]/[52px]">
            <CountUp value="94" />
          </p>
        </div>
        <div className="flex flex-col items-start gap-1.5">
          <h3 className="text-[20px]/[26px] font-medium tracking-[-0.01em]">Northwind Capital</h3>
          <p className="type-body-s text-ink-soft">Hot · moved up 18 pts this week</p>
          <p className="flex items-center gap-1.5 rounded-full bg-coral-soft py-1 pr-2.5 pl-2 type-label-s">
            <Dot color="#FF7A45" />
            Call today
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 rounded-2xl bg-surface p-4">
        <h4 className="type-mono-s text-ink-faint uppercase">Why it’s hot</h4>
        <ul className="flex flex-col gap-2.5">
          {reasons.map(({ text, points }) => (
            <li key={text} className="flex items-center justify-between type-body-s">
              {text}
              <span
                className={`rounded-full py-1 pr-2.5 pl-2 type-label-s ${points.startsWith("+") ? "bg-emerald-soft" : "bg-coral-soft"}`}
              >
                {points}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
