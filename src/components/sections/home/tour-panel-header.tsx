import { Icon } from "@/components/ui/icon";

/** Title row at the top of every screen in the product tour, with the static date, alerts and export controls. */
export function TourPanelHeader({
  title,
  subtitle,
  titleClassName = "type-heading-m",
}: {
  title: string;
  subtitle: string;
  titleClassName?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-0.5 whitespace-nowrap">
        <h3 className={titleClassName}>{title}</h3>
        <p className="type-body-s text-ink-soft">{subtitle}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2 type-label-s whitespace-nowrap">
        <span className="relative hairline flex items-center gap-2 rounded-full bg-surface px-3 py-2">
          <Icon name="calendar" size={14} className="text-ink-soft" />
          Oct 1 – Oct 31, 2026
          <Icon name="chevron-down" size={14} className="text-ink-faint" />
        </span>
        <span className="relative hairline rounded-full bg-surface p-2">
          <Icon name="bell" size={14} />
        </span>
        <span className="rounded-full bg-ink px-4 py-[9px] text-white">Export</span>
      </div>
    </div>
  );
}
