"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Icon, type IconName } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";
import { Tag } from "@/components/ui/tag";
import { site } from "@/lib/site";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "leads", label: "Lead Explorer" },
  { id: "pipeline", label: "Pipeline" },
  { id: "reports", label: "Reports" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const menu: { label: string; icon: IconName; tab?: TabId; badge?: string }[] = [
  { label: "Overview", icon: "home", tab: "overview" },
  { label: "Lead Explorer", icon: "search", tab: "leads", badge: "128" },
  { label: "Companies", icon: "building" },
  { label: "Campaigns", icon: "mail" },
  { label: "Pipeline", icon: "layers", tab: "pipeline" },
  { label: "Reports", icon: "bar-chart", tab: "reports" },
  { label: "Settings", icon: "sliders" },
];

const fade = "transition-colors duration-250 ease-[ease]";

/** Section heading with the tab bar, and the app window whose screen, sidebar and address follow the open tab. */
export function TourStage({ heading, panels }: { heading: ReactNode; panels: Record<TabId, ReactNode> }) {
  const [active, setActive] = useState<TabId>("overview");
  const id = useId();

  return (
    <>
      <div className="flex flex-col items-start gap-6 tab:gap-7 desk:flex-row desk:items-end desk:justify-between">
        {heading}
        <TabBar id={id} active={active} onSelect={setActive} />
      </div>
      <Reveal delay={0.24}>
        <div className="relative hairline flex h-[720px] flex-col gap-2 overflow-clip rounded-3xl bg-inverse-raised p-2 zoom-[var(--zoom)] [--zoom:0.29167] after:border-line-inverse min-[560px]:[--zoom:0.45] tab:[--zoom:0.58667] desk:[--zoom:1]">
          <AddressBar path={active} />
          <div className="flex min-h-0 flex-1 overflow-clip rounded-[18px] bg-canvas">
            <Sidebar active={active} onSelect={setActive} />
            <div className="min-w-0 flex-1 p-6">
              {tabs.map((tab) => (
                <div
                  key={tab.id}
                  role="tabpanel"
                  id={`${id}-panel-${tab.id}`}
                  aria-labelledby={`${id}-tab-${tab.id}`}
                  hidden={tab.id !== active}
                  className="flex h-full panel-in flex-col"
                >
                  {panels[tab.id]}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </>
  );
}

type Selection = { active: TabId; onSelect: (tab: TabId) => void };

function TabBar({ id, active, onSelect }: Selection & { id: string }) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const current = tabs.findIndex((tab) => tab.id === active);
    const target = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    onSelect(tabs[target].id);
    buttons.current[target]?.focus();
  };

  return (
    <Reveal
      y={0}
      delay={0.16}
      role="tablist"
      aria-label="Product tour"
      onKeyDown={onKeyDown}
      className="flex max-w-full shrink-0 gap-0.5 overflow-x-auto rounded-full bg-inverse-raised p-1 [scrollbar-width:none] tab:gap-1"
    >
      {tabs.map((tab, i) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`${id}-panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onSelect(tab.id)}
            className={`cursor-pointer rounded-full px-3 py-2 type-label-s whitespace-nowrap tab:px-4 ${fade} ${selected ? "bg-surface text-ink" : "text-ink-inverse-muted"}`}
          >
            <Reveal as="span" y={0} delay={i && 0.16 + i * 0.08} className="block">
              {tab.label}
            </Reveal>
          </button>
        );
      })}
    </Reveal>
  );
}

function AddressBar({ path }: { path: string }) {
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-2.5 shrink-0 rounded-full bg-line-inverse" />
      ))}
      <p className="flex-1 rounded-lg bg-inverse py-[5px] text-center type-caption text-ink-inverse-muted">
        {site.appHost}/{path}
      </p>
      <span className="w-[46px] shrink-0" />
    </div>
  );
}

function Sidebar({ active, onSelect }: Selection) {
  return (
    <div className="relative hairline flex w-[212px] shrink-0 flex-col gap-1 bg-surface px-3.5 py-5 after:border-0 after:border-r">
      <p className="flex items-center gap-2 px-1.5 pb-4 type-heading-s">
        <LogoMark size={22} />
        {site.name}
      </p>
      {menu.map(({ label, icon, tab, badge }) => {
        const selected = tab === active;
        const look = `flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-left type-label-s ${fade} ${selected ? "bg-subtle text-ink" : "text-ink-soft"}`;
        const content = (
          <>
            <Icon name={icon} size={16} className={tab === "overview" ? "text-ink" : "text-ink-soft"} />
            <span className="flex-1">{label}</span>
            {badge && (
              <Tag tone="lime" dot={null}>
                {badge}
              </Tag>
            )}
          </>
        );
        return tab ? (
          <button
            key={label}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(tab)}
            className={`cursor-pointer ${look}`}
          >
            {content}
          </button>
        ) : (
          <div key={label} className={look}>
            {content}
          </div>
        );
      })}
    </div>
  );
}
