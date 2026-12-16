import CharacterNotesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterNotesText";
import clsx from "clsx";
import { CharacterNotes } from "~dtos/dto/character-dto";

interface Props {
  readonly tabs: string[];
  readonly tabsText: CharacterNotesText;
  readonly selectedTab: string;
  readonly setSelectedTab: (tab: string) => void;
}

export default function CharacterNotesTabs({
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
            {tabsText.noteSections[tab as keyof CharacterNotes]}
          </button>
        );
      })}
    </div>
  );
}
