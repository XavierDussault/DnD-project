import { useState } from "react";

export default function useSummaryTabs<Tab extends string>() {
  const [selectedTab, setSelectedTab] = useState<Tab | "all">("all");

  const isTabVisible = (tab: Tab) =>
    selectedTab === "all" || selectedTab === tab;

  return { selectedTab, setSelectedTab, isTabVisible };
}
