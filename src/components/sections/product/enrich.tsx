import { Icon, type IconName } from "@/components/ui/icon";
import { Module } from "./module";
import { StatusPill } from "./status-pill";

const fields: { icon: IconName; label: string; value: string; verified?: boolean }[] = [
  { icon: "mail", label: "Work email", value: "lina@lumen.studio", verified: true },
  { icon: "phone", label: "Direct dial", value: "+49 30 •••• 2210", verified: true },
  { icon: "map-pin", label: "Location", value: "Berlin, Germany" },
  { icon: "building-plain", label: "Previous", value: "Halcyon Labs (3 yrs)" },
];

export function Enrich() {
  return (
    <Module
      name="Enrich"
      visualFirst
      visualRise
      canvas="wide"
      visualClassName="bg-amber-soft"
      heading={
        <>
          Records you can <em>actually trust</em>.
        </>
      }
      body="Waterfall enrichment checks 30+ providers in sequence and verifies every email and phone before it reaches your CRM."
      points={[
        "98% email accuracy, verified in real time",
        "Direct dials and mobile numbers",
        "Job-change alerts on every contact",
      ]}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/photos/person-portrait-2.webp"
        alt="Lina Chen, Head of Growth at Lumen Studio"
        width={300}
        height={380}
        loading="lazy"
        className="absolute top-20 left-[70px] h-[380px] w-[300px] rounded-3xl object-cover"
      />
      <ContactRecord />
    </Module>
  );
}

function ContactRecord() {
  return (
    <div className="absolute top-[84px] left-[248px] flex w-[340px] flex-col gap-3.5 rounded-[22px] bg-surface p-5 shadow-float tab:left-[300px]">
      <div>
        <h3 className="text-[20px] leading-[26px] font-medium tracking-[-0.01em]">Lina Chen</h3>
        <p className="mt-0.5 type-body-s text-ink-soft">Head of Growth · Lumen Studio</p>
      </div>
      <ul className="flex flex-col gap-3.5">
        {fields.map(({ icon, label, value, verified }) => (
          <li key={label} className="flex items-center gap-2.5 rounded-xl bg-subtle px-3 py-2.5">
            <Icon name={icon} size={14} className="text-ink-soft" />
            <div className="flex-1">
              <p className="type-caption text-ink-soft">{label}</p>
              <p className="type-label-s">{value}</p>
            </div>
            {verified && <StatusPill>Verified</StatusPill>}
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-2 type-caption text-ink-soft">
        <Icon name="sparkle" size={12} className="text-violet" />
        Matched across 4 of 30 providers
      </p>
    </div>
  );
}
