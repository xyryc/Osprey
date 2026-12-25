import { Icon, type IconName } from "@/components/ui/icon";
import { Dot } from "@/components/ui/tag";
import { Module } from "./module";
import { StatusPill } from "./status-pill";

const steps: { icon: IconName; tone: string; day: string; title: string; result: string }[] = [
  {
    icon: "mail",
    tone: "bg-blue-soft text-blue",
    day: "Day 1",
    title: "Personalised email",
    result: "62% open",
  },
  {
    icon: "message",
    tone: "bg-violet-soft text-violet",
    day: "Day 3",
    title: "Social touch",
    result: "Connected",
  },
  { icon: "phone", tone: "bg-coral-soft text-coral", day: "Day 5", title: "Call", result: "3 booked" },
  {
    icon: "mail",
    tone: "bg-blue-soft text-blue",
    day: "Day 8",
    title: "Follow-up email",
    result: "11% reply",
  },
];

export function Engage() {
  return (
    <Module
      name="Engage"
      visualRise
      visualClassName="bg-lime-soft"
      heading={
        <>
          Outreach that starts with <em>context</em>, not a template.
        </>
      }
      body="Turn any list into a multichannel sequence. Copilot drafts the first line from live signals, and your rep approves it in one click."
      points={[
        "Email, phone and social steps in one flow",
        "AI first lines grounded in real signals",
        "Auto-pause when a prospect replies or books",
      ]}
    >
      <SequenceBuilder />
      <CopilotSuggestion />
    </Module>
  );
}

function SequenceBuilder() {
  return (
    <div className="absolute top-[94px] left-[91.6px] w-[420px] rounded-[22px] bg-surface p-5 shadow-float tab:left-[60px]">
      <div className="flex items-center justify-between pb-4">
        <h3 className="type-heading-s">Series B fintech · Q4</h3>
        <StatusPill>
          <Dot color="#1F9D68" />
          Active
        </StatusPill>
      </div>
      <ol>
        {steps.map(({ icon, tone, day, title, result }) => (
          <li key={day} className="group flex gap-3">
            <div className="flex flex-col items-center">
              <span className={`rounded-xl p-[9.3px] tab:p-[9px] ${tone}`}>
                <Icon name={icon} />
              </span>
              <span className="h-[18px] w-px bg-line-strong group-last:hidden" />
            </div>
            <div className="flex h-9 flex-1 items-center justify-between pt-1.5">
              <div>
                <p className="type-caption text-ink-soft">{day}</p>
                <p className="type-label-s">{title}</p>
              </div>
              <p className="type-caption text-ink-soft">{result}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function CopilotSuggestion() {
  return (
    <div className="absolute top-[310px] left-[308px] flex w-[280px] flex-col gap-2 rounded-[18px] bg-inverse p-4 text-white shadow-float tab:left-[380px] desk:left-[360px]">
      <p className="flex items-center gap-1.5 type-caption text-ink-inverse-muted">
        <Icon name="sparkle" size={12} className="text-lime" />
        Copilot suggestion
      </p>
      <p className="type-body-s">
        “Congrats on the Series B, Ava — six new SDRs is a big ramp. Here’s how Halcyon got theirs to quota
        in 45 days…”
      </p>
      <div className="flex gap-1.5 type-label-s">
        <span className="rounded-full bg-lime px-3 py-1.5 text-ink">Use this</span>
        <span className="relative rounded-full px-3 py-1.5 hairline after:border-line-inverse">Rewrite</span>
      </div>
    </div>
  );
}
