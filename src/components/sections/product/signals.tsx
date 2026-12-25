import { Dot } from "@/components/ui/tag";
import { Icon, type IconName } from "@/components/ui/icon";
import { site } from "@/lib/site";
import { Module } from "./module";

type Signal = { time: string; icon: IconName; tone: string; kind: string; text: string };

const signals: Signal[] = [
  {
    time: "09:42",
    icon: "dollar",
    tone: "bg-coral-soft text-coral",
    kind: "Funding",
    text: "Northwind raised $40M Series B",
  },
  { time: "10:15", icon: "users", tone: "bg-blue-soft text-blue", kind: "Hiring", text: "Halcyon opened 6 SDR roles" },
  {
    time: "11:03",
    icon: "user-plus",
    tone: "bg-violet-soft text-violet",
    kind: "Leadership",
    text: "Meridian hired a new CRO",
  },
  {
    time: "11:48",
    icon: "layers",
    tone: "bg-amber-soft text-amber",
    kind: "Tech",
    text: "Oakridge installed a new sequencer",
  },
  {
    time: "12:20",
    icon: "globe",
    tone: "bg-emerald-soft text-emerald",
    kind: "Web visit",
    text: "Lumen viewed pricing 4×",
  },
];

export function Signals() {
  return (
    <Module
      name="Signals"
      heading={
        <>
          Catch buying moments while they’re <em>still warm</em>.
        </>
      }
      body={`${site.name} watches funding rounds, hiring sprees, leadership changes, tech installs and website visits — then routes the right signal to the right rep.`}
      points={[
        "12 signal types across 60M companies",
        "First-party website visitor identification",
        "Route by territory, owner or score",
      ]}
      visualClassName="bg-violet-soft"
    >
      <SignalTimeline />
    </Module>
  );
}

function SignalTimeline() {
  return (
    <div className="absolute top-28 left-[120px] w-[440px] rounded-[22px] bg-surface px-[22px] py-5 shadow-float">
      <div className="flex items-center justify-between pb-3.5">
        <h3 className="type-heading-s">Today</h3>
        <p className="flex items-center gap-1.5 type-label-s text-ink-soft">
          <Dot size={8} color="#1F9D68" />
          Live
        </p>
      </div>
      <ol>
        {signals.map(({ time, icon, tone, kind, text }) => (
          <li key={time} className="group flex gap-3.5">
            <time className="w-[34px] type-caption text-ink-faint">{time}</time>
            <div className="flex flex-col items-center">
              <span className={`rounded-full p-1.5 ${tone}`}>
                <Icon name={icon} size={14} />
              </span>
              <span aria-hidden className="h-[26px] w-px bg-line group-last:hidden" />
            </div>
            <div className="pt-0.5">
              <p className="type-caption text-ink-soft">{kind}</p>
              <p className="type-label-s">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
