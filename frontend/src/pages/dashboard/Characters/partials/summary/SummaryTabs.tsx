import clsx from "clsx";
import type { ReactNode } from "react";

export interface SummaryTab<Tab extends string> {
  readonly key: Tab;
  readonly label: ReactNode;
}

interface Props<Tab extends string> {
  readonly tabs: readonly SummaryTab<Tab>[];
  readonly allLabel: string;
  readonly selectedTab: Tab | "all";
  readonly onTabSelected: (tab: Tab | "all") => void;
}

export default function SummaryTabs<Tab extends string>({
  tabs,
  allLabel,
  selectedTab,
  onTabSelected,
}: Props<Tab>) {
  const allTabs: SummaryTab<Tab | "all">[] = [
    { key: "all", label: allLabel },
    ...tabs,
  ];

  return (
    <div className="mb-4 flex flex-wrap justify-center gap-1 lg:justify-start">
      {allTabs.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          className={clsx(
            "my-0.75 px-1.25 relative cursor-pointer rounded-sm border-2 border-[#ecedee] bg-[#ecedee] py-0.5 font-roboto-condensed text-xs font-bold uppercase text-[#75838b]",
            key === selectedTab && "border-theme-1! bg-theme-1! text-[#f9fafa]",
          )}
          onClick={() => onTabSelected(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
