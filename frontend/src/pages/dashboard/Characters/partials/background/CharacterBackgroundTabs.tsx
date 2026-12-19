import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import clsx from "clsx";

interface Props {
  readonly tabs: string[];
  readonly tabsText: CharacterBackgroundText;
  readonly selectedTab: string;
  readonly setSelectedTab: (tab: string) => void;
}

export default function CharacterBackgroundTabs({
  tabs,
  tabsText,
  selectedTab,
  setSelectedTab,
}: Props) {
  const className = (buttonKey: string) =>
    clsx(
      "my-0.75 px-1.25 relative cursor-pointer rounded-sm border-2 border-[#ecedee] bg-[#ecedee] py-0.5 font-roboto-condensed text-xs font-bold uppercase text-[#75838b]",
      buttonKey === selectedTab && "border-theme-1! bg-theme-1! text-[#f9fafa]",
    );

  return (
    <div className="mb-4 flex flex-wrap justify-center gap-1 lg:justify-start">
      <button
        type="button"
        className={className("all")}
        onClick={() => setSelectedTab("all")}
      >
        {tabsText.all}
      </button>
      {tabs.map((tab) => {
        return (
          <button
            key={`notesFilters-${tab}`}
            type="button"
            className={className(tab)}
            onClick={() => setSelectedTab(tab)}
          >
            {
              tabsText.sections[
                tab as keyof CharacterBackgroundText["sections"]
              ]
            }
          </button>
        );
      })}
    </div>
  );
}
